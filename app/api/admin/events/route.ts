import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { getDbPool } from "@/lib/db";
export const runtime = "nodejs";
type EventInput = { id?: unknown; title?: unknown; gameCategory?: unknown; description?: unknown; eventDate?: unknown; registrationUrl?: unknown; imageUrl?: unknown; status?: unknown };
const text = (v: unknown, max: number) => typeof v === "string" ? v.trim().slice(0,max) : "";
function parse(body: EventInput) {
  const title=text(body.title,120), game=text(body.gameCategory,80), description=text(body.description,2000);
  const date=text(body.eventDate,60), registration=text(body.registrationUrl,500), image=text(body.imageUrl,1000);
  const status=body.status === "DRAFT" || body.status === "CANCELLED" ? body.status : "PUBLISHED";
  if(title.length<3 || !game || description.length<5) throw new Error("Add an event title, game/category and description.");
  for(const value of [registration,image]) if(value && !/^https:\/\//i.test(value)) throw new Error("Links must start with https://.");
  const parsedDate=date ? new Date(date) : null;
  if(date && (!parsedDate || Number.isNaN(parsedDate.getTime()))) throw new Error("Enter a valid event date and time.");
  return {title,game,description,date:parsedDate,registration:registration||null,image:image||null,status};
}
export async function GET(request: Request) {
  if(!(await isAdminRequest(request))) return NextResponse.json({error:"Unauthorized."},{status:401});
  try {
    const result=await getDbPool().query("SELECT id,title,game_category,description,event_date,registration_url,image_url,status,created_at,updated_at FROM events ORDER BY created_at DESC");
    return NextResponse.json({events:result.rows});
  } catch(error) { console.error("MNZ admin events list failed:",error); return NextResponse.json({error:"Could not load events."},{status:500}); }
}
export async function POST(request: Request) {
  if(!(await isAdminRequest(request))) return NextResponse.json({error:"Unauthorized."},{status:401});
  try {
    const input=parse(await request.json() as EventInput);
    const result=await getDbPool().query("INSERT INTO events(title,game_category,description,event_date,registration_url,image_url,status) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING *",[input.title,input.game,input.description,input.date,input.registration,input.image,input.status]);
    return NextResponse.json({event:result.rows[0]},{status:201});
  } catch(error) { const message=error instanceof Error?error.message:"Could not create event."; return NextResponse.json({error:message},{status:400}); }
}
export async function PUT(request: Request) {
  if(!(await isAdminRequest(request))) return NextResponse.json({error:"Unauthorized."},{status:401});
  try {
    const body=await request.json() as EventInput; const id=Number(body.id);
    if(!Number.isSafeInteger(id)||id<1) return NextResponse.json({error:"Invalid event."},{status:400});
    const input=parse(body);
    const result=await getDbPool().query("UPDATE events SET title=$1,game_category=$2,description=$3,event_date=$4,registration_url=$5,image_url=$6,status=$7,updated_at=NOW() WHERE id=$8 RETURNING *",[input.title,input.game,input.description,input.date,input.registration,input.image,input.status,id]);
    if(!result.rowCount) return NextResponse.json({error:"Event not found."},{status:404});
    return NextResponse.json({event:result.rows[0]});
  } catch(error) { const message=error instanceof Error?error.message:"Could not update event."; return NextResponse.json({error:message},{status:400}); }
}
export async function DELETE(request: Request) {
  if(!(await isAdminRequest(request))) return NextResponse.json({error:"Unauthorized."},{status:401});
  try {
    const body=await request.json() as {id?:unknown}; const id=Number(body.id);
    if(!Number.isSafeInteger(id)||id<1) return NextResponse.json({error:"Invalid event."},{status:400});
    const result=await getDbPool().query("DELETE FROM events WHERE id=$1 RETURNING id",[id]);
    if(!result.rowCount) return NextResponse.json({error:"Event not found."},{status:404});
    return NextResponse.json({ok:true});
  } catch(error) { console.error("MNZ event delete failed:",error); return NextResponse.json({error:"Could not delete event."},{status:500}); }
}
