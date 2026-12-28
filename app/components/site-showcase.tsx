"use client";
import {useEffect,useState} from "react";
type Item={id:number;kind:"PLAYER"|"CREW"|"COLLABORATION";name:string;role:string|null;game_category:string|null;description:string;image_url:string|null;logo_url:string|null;website_url:string|null};
export default function SiteShowcase(){
 const [items,setItems]=useState<Item[]>([]);
 useEffect(()=>{fetch("/api/site-content").then(r=>r.json()).then(d=>setItems(Array.isArray(d.items)?d.items:[])).catch(()=>setItems([]));},[]);
 const players=items.filter(x=>x.kind==="PLAYER"),crew=items.filter(x=>x.kind==="CREW"),collabs=items.filter(x=>x.kind==="COLLABORATION");
 const featuredPlayers:Item[]=[
  {id:-1,kind:"PLAYER",name:"PLAYER 01",role:"PROFILE COMING SOON",game_category:"FREE FIRE",description:"Official MNZ player profile will be announced soon.",image_url:null,logo_url:null,website_url:null},
  {id:-2,kind:"PLAYER",name:"PLAYER 02",role:"PROFILE COMING SOON",game_category:"CALL OF DUTY",description:"Official MNZ player profile will be announced soon.",image_url:null,logo_url:null,website_url:null},
  {id:-3,kind:"PLAYER",name:"PLAYER 03",role:"PROFILE COMING SOON",game_category:"MOBILE LEGENDS",description:"Official MNZ player profile will be announced soon.",image_url:null,logo_url:null,website_url:null},
  {id:-4,kind:"PLAYER",name:"PLAYER 04",role:"PROFILE COMING SOON",game_category:"VALORANT",description:"Official MNZ player profile will be announced soon.",image_url:null,logo_url:null,website_url:null},
 ];
 const cards=(rows:Item[],type:string)=><div className="managed-content-grid">{rows.map(item=><article className="managed-content-card" key={item.id}>{item.image_url?<div className="managed-content-image" style={{backgroundImage:"url("+item.image_url+")"}}/>:<div className="managed-content-image managed-content-placeholder">{item.logo_url?<img src={item.logo_url} alt={item.name+" logo"}/>:<span>MNZ</span>}</div>}<div className="managed-content-copy"><span className="red-label">{item.game_category||type}</span><h3>{item.name}</h3>{item.role&&<span className="managed-role">{item.role}</span>}<p>{item.description}</p>{item.website_url&&<a href={item.website_url} target="_blank" rel="noreferrer">VISIT / FOLLOW ↗</a>}</div></article>)}</div>;
 return <><section className="content-section roster-section" id="players"><div className="section-heading"><div><div className="eyebrow"><i/> THE ONES TO WATCH</div><h2>TOP <span>PLAYERS.</span></h2></div><p>Meet the players representing the MNZ spirit.</p></div>{cards(players.length?players:featuredPlayers,"PLAYER")}</section>
 <section className="content-section crew-section" id="crew"><div className="section-heading"><div><div className="eyebrow"><i/> BEHIND THE PLAYERS</div><h2>OUR <span>CREW.</span></h2></div><p>Meet the people building the MNZ ESPORTS community.</p></div>{crew.length?cards(crew,"CREW"):<div className="events-empty"><h3>MEET THE CREW SOON.</h3><p>Team introductions will appear here when published.</p></div>}</section>
 <section className="content-section collab-section" id="collabs"><div className="section-heading"><div><div className="eyebrow"><i/> STRONGER TOGETHER</div><h2>OUR <span>COLLABORATIONS.</span></h2></div><p>Discover the teams, brands and communities working with MNZ ESPORTS.</p></div>{collabs.length?cards(collabs,"PARTNER"):<div className="events-empty"><h3>PARTNERSHIPS COMING SOON.</h3><p>Confirmed collaborations and partner introductions will appear here.</p></div>}</section></>;
}
