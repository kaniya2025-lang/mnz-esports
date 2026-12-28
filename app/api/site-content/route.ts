import {NextResponse} from "next/server";
import {getDbPool} from "@/lib/db";
export const runtime="nodejs";
export async function GET(){try{const r=await getDbPool().query("SELECT id,kind,name,role,game_category,description,image_url,logo_url,website_url FROM site_content WHERE status='PUBLISHED' ORDER BY kind,display_order,created_at DESC");return NextResponse.json({items:r.rows});}catch(e){console.error("Public site content error",e);return NextResponse.json({items:[]});}}
