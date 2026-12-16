import React, { useState, useEffect } from "react";

const API = "http://localhost:8080/api";

const CATEGORIES = [
  "All", "Umbrella", "Bottle", "Earpods", "Keys",
  "Bag", "Calculator", "Mobile", "ID card", "Other"
];

const PLACES = [
  "Main Canteen", "Central Library", "OAT Steps",
  "Block 4", "Dental Block", "Architecture Studio", "Other"
];

const PHOTOS = {
  Umbrella: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=700",
  Bottle: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700",
  Earpods: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=700",
  Keys: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=700",
  Bag: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
  Calculator: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=700",
  Mobile: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
  "ID card": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=700",
  Other: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700"
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap');

:root {
 --green:#293F2D;
 --dark:#1C3021;
 --cream:#FAF7F0;
 --paper:#FFFDF9;
 --sage:#E8EBDD;
 --line:#E9E2D6;
 --muted:#858477;
 --ink:#30382F;
}

* { box-sizing:border-box; }

body {
 margin:0;
 background:var(--cream);
 color:var(--ink);
 font-family:'DM Sans',sans-serif;
}

button,input,select { font-family:inherit; }
button { cursor:pointer; }
h1,h2,h3,p { margin:0; }

/* NAVIGATION */

nav {
 position:sticky;
 top:0;
 z-index:20;
 display:flex;
 align-items:center;
 gap:25px;
 padding:13px 5%;
 background:rgba(250,247,240,.96);
 backdrop-filter:blur(15px);
 border-bottom:1px solid var(--line);
}

.brand {
 display:flex;
 align-items:center;
 gap:11px;
 color:var(--green);
 font-size:17px;
 font-weight:800;
 cursor:pointer;
 margin-right:auto;
 white-space:nowrap;
}

.logo {
 width:39px;
 height:39px;
 display:grid;
 place-items:center;
 background:var(--green);
 color:white;
 border-radius:12px;
 font-size:21px;
}

.links {
 display:flex;
 gap:5px;
}

.link {
 border:0;
 background:none;
 padding:10px 14px;
 border-radius:30px;
 color:var(--muted);
 font-size:14px;
 font-weight:700;
}

.link:hover,.link.on {
 background:var(--sage);
 color:var(--green);
}

.userchip {
 display:flex;
 align-items:center;
 gap:9px;
 font-size:13px;
 font-weight:700;
}

.avatar {
 width:34px;
 height:34px;
 display:grid;
 place-items:center;
 border-radius:50%;
 background:var(--green);
 color:white;
}

/* BUTTONS */

.btn {
 border:1px solid var(--line);
 border-radius:30px;
 padding:12px 21px;
 background:white;
 color:var(--green);
 font-weight:700;
 font-size:14px;
 transition:.2s;
}

.btn:hover {
 transform:translateY(-2px);
}

.btn.primary {
 background:var(--green);
 border-color:var(--green);
 color:white;
}

.btn.primary:hover {
 background:var(--dark);
}

.btn.light {
 background:white;
 color:var(--green);
}

.btn.ghost {
 background:transparent;
 border-color:rgba(255,255,255,.7);
 color:white;
}

.btn.small {
 padding:8px 15px;
 font-size:12px;
}

.btn:disabled {
 opacity:.5;
 cursor:not-allowed;
}

/* MAIN */

main {
 max-width:1450px;
 margin:auto;
 padding:30px 4.5% 65px;
}

.page-title {
 font-family:'Playfair Display',serif;
 font-size:38px;
 color:var(--green);
 margin-bottom:8px;
}

.sub {
 color:var(--muted);
 font-size:14px;
 line-height:1.7;
 margin-bottom:24px;
}

/* HERO */

.hero {
 position:relative;
 min-height:365px;
 overflow:hidden;
 border-radius:27px;
 margin-bottom:20px;
 background:
 linear-gradient(90deg,rgba(28,48,33,.94),rgba(28,48,33,.76) 49%,rgba(28,48,33,.08)),
 url('https://images.unsplash.com/photo-1562774053-701939374585?w=1800') center/cover;
 display:flex;
 align-items:center;
 padding:55px 6%;
 color:white;
}

.hero-content {
 position:relative;
 z-index:2;
 max-width:610px;
}

.eyebrow {
 display:inline-block;
 padding:8px 14px;
 border-radius:30px;
 background:rgba(255,255,255,.14);
 color:#E6EBD9;
 font-size:11px;
 font-weight:800;
 letter-spacing:1.5px;
 margin-bottom:18px;
}

.hero h1 {
 font-family:'Playfair Display',serif;
 font-size:clamp(39px,5vw,65px);
 line-height:1.08;
 letter-spacing:-1px;
}

.hero p {
 margin:18px 0 26px;
 max-width:480px;
 color:#E6E7DE;
 line-height:1.7;
 font-size:15px;
}

.hero-actions {
 display:flex;
 gap:12px;
 flex-wrap:wrap;
}

/* STATS */

.stats {
 display:grid;
 grid-template-columns:repeat(3,1fr);
 gap:14px;
 margin-bottom:43px;
}

.stat {
 display:flex;
 align-items:center;
 gap:17px;
 padding:19px 23px;
 background:var(--paper);
 border:1px solid var(--line);
 border-radius:18px;
}

.stat-icon {
 width:47px;
 height:47px;
 display:grid;
 place-items:center;
 border-radius:14px;
 background:var(--sage);
 color:var(--green);
 font-size:22px;
}

.stat b {
 display:block;
 font-family:'Playfair Display',serif;
 font-size:29px;
 color:var(--green);
}

.stat span {
 display:block;
 font-size:12px;
 color:var(--muted);
 margin-top:4px;
}

/* SECTION HEADINGS */

.section-head {
 display:flex;
 justify-content:space-between;
 align-items:center;
 margin:0 0 18px;
}

.section-head h2 {
 font-family:'Playfair Display',serif;
 color:var(--green);
 font-size:27px;
}

.linkbtn {
 border:0;
 background:none;
 color:var(--green);
 font-size:13px;
 font-weight:800;
}

/* HOME LAYOUT */

.home-layout {
 display:grid;
 grid-template-columns:225px minmax(0,1fr);
 gap:25px;
 align-items:start;
}

.sidebar {
 background:var(--paper);
 border:1px solid var(--line);
 border-radius:20px;
 padding:21px 18px;
}

.sidebar h3 {
 font-family:'Playfair Display',serif;
 color:var(--green);
 font-size:19px;
 margin-bottom:17px;
}

.side-label {
 font-size:10px;
 letter-spacing:1px;
 font-weight:800;
 color:var(--muted);
 margin:20px 0 10px;
}

.side-option {
 display:flex;
 align-items:center;
 justify-content:space-between;
 width:100%;
 padding:10px 11px;
 border:0;
 border-radius:10px;
 background:none;
 text-align:left;
 color:#64695E;
 font-size:13px;
 font-weight:600;
}

.side-option:hover,.side-option.on {
 background:var(--sage);
 color:var(--green);
}

.side-option span:last-child {
 font-size:11px;
 color:var(--muted);
}

.side-note {
 background:#F0F0E5;
 padding:14px;
 border-radius:13px;
 margin-top:22px;
 font-size:12px;
 line-height:1.6;
 color:#606A57;
}

/* ITEM CARDS */

.grid {
 display:grid;
 grid-template-columns:repeat(2,minmax(0,1fr));
 gap:16px;
}

.card {
 overflow:hidden;
 background:var(--paper);
 border:1px solid var(--line);
 border-radius:19px;
 cursor:pointer;
 transition:.22s;
}

.card:hover {
 transform:translateY(-4px);
 box-shadow:0 12px 25px rgba(38,54,39,.1);
}

.thumbwrap {
 position:relative;
 padding:7px 7px 0;
}

.thumb {
 width:100%;
 height:175px;
 display:block;
 object-fit:cover;
 border-radius:14px;
 background:#EEEBDD;
}

.thumb.big {
 height:350px;
 border-radius:20px;
}

.badge {
 position:absolute;
 top:16px;
 left:16px;
 padding:6px 11px;
 border-radius:30px;
 background:white;
 font-size:10px;
 font-weight:800;
}

.badge.found {
 color:#347345;
}

.badge.lost {
 color:#A44D39;
}

.mine {
 position:absolute;
 top:16px;
 right:16px;
 background:var(--green);
 color:white;
 padding:6px 11px;
 border-radius:30px;
 font-size:10px;
}

.cardbody {
 padding:14px 15px 17px;
}

.cardbody h3 {
 color:var(--green);
 font-size:15px;
 font-weight:800;
 margin-bottom:9px;
}

.meta {
 display:flex;
 align-items:center;
 gap:7px;
 color:var(--muted);
 font-size:12px;
 margin-top:6px;
}

.empty {
 padding:35px;
 text-align:center;
 background:var(--paper);
 border:1px dashed var(--line);
 border-radius:17px;
 color:var(--muted);
}

/* BROWSE */

.searchbox {
 position:relative;
}

.searchbox input {
 padding-left:43px;
}

.searchbox span {
 position:absolute;
 left:15px;
 top:14px;
}

input,select {
 width:100%;
 padding:13px;
 border:1px solid var(--line);
 border-radius:11px;
 background:white;
 color:var(--ink);
 font-size:14px;
 margin:7px 0 17px;
}

input:focus,select:focus {
 outline:1px solid var(--green);
}

.filters {
 display:flex;
 gap:9px;
 flex-wrap:wrap;
 margin-bottom:22px;
}

.chip {
 padding:9px 16px;
 border:1px solid var(--line);
 background:white;
 border-radius:30px;
 color:var(--muted);
 font-weight:700;
 font-size:12px;
}

.chip.on {
 background:var(--green);
 border-color:var(--green);
 color:white;
}

/* FORMS */

.panel {
 padding:28px;
 background:var(--paper);
 border:1px solid var(--line);
 border-radius:22px;
}

label {
 display:block;
 font-size:13px;
 font-weight:700;
 color:var(--green);
}

.segment {
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:10px;
 margin:9px 0 22px;
}

.segment button {
 padding:13px;
 border:1px solid var(--line);
 border-radius:11px;
 background:white;
 font-weight:700;
}

.segment button.on.found {
 background:#E5EBDD;
 border-color:#6C946F;
 color:#347345;
}

.segment button.on.lost {
 background:#F6E6DE;
 border-color:#C38B77;
 color:#A44D39;
}

.drop {
 display:flex;
 flex-direction:column;
 align-items:center;
 gap:9px;
 padding:25px;
 border:2px dashed var(--line);
 border-radius:15px;
 cursor:pointer;
 color:var(--muted);
 margin:8px 0 18px;
}

.hidden { display:none; }

.preview {
 width:100%;
 height:190px;
 object-fit:cover;
 border-radius:13px;
 margin-bottom:15px;
}

.error {
 padding:12px;
 background:#F6E4DD;
 color:#9C4534;
 border-radius:10px;
 margin-bottom:15px;
}

.center {
 max-width:420px;
 margin:35px auto;
}

.center h1 {
 font-family:'Playfair Display',serif;
 text-align:center;
 color:var(--green);
 margin-bottom:22px;
}

.switch {
 text-align:center;
 margin-top:18px;
 font-size:13px;
 color:var(--muted);
}

.two {
 display:grid;
 grid-template-columns:1fr 1fr;
 gap:30px;
 align-items:start;
}

.pill {
 display:inline-block;
 padding:7px 12px;
 border-radius:30px;
 font-size:11px;
 font-weight:800;
 margin-right:7px;
}

.pill.found {
 background:#E5EBDD;
 color:#347345;
}

.pill.lost {
 background:#F6E6DE;
 color:#A44D39;
}

.pill.cat {
 background:#EFEBDD;
 color:#555C4D;
}

.facts {
 display:grid;
 gap:13px;
 margin:22px 0;
 color:var(--muted);
 font-size:14px;
}

.facts div {
 display:flex;
 align-items:center;
 gap:10px;
}

footer {
 border-top:1px solid var(--line);
 padding:27px;
 text-align:center;
 color:var(--muted);
 font-size:12px;
}

/* MOBILE */

@media(max-width:850px) {
 nav { flex-wrap:wrap; padding:12px 4%; }
 .links { order:3; width:100%; overflow-x:auto; }
 .home-layout { grid-template-columns:1fr; }
 .sidebar { display:none; }
}

@media(max-width:600px) {
 main { padding:20px 14px 40px; }
 .hero { min-height:360px; padding:30px 23px; }
 .hero h1 { font-size:39px; }
 .stats { grid-template-columns:1fr; }
 .grid { grid-template-columns:1fr 1fr; gap:10px; }
 .thumb { height:130px; }
 .two { grid-template-columns:1fr; }
 .thumb.big { height:250px; }
 .page-title { font-size:30px; }
 .cardbody { padding:11px; }
 .cardbody h3 { font-size:13px; }
 .meta { font-size:10px; }
}
`;

/* ICONS */

function Icon({ name, size=20 }) {
 const paths = {
  search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  pin:<><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  calendar:<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
  bag:<><path d="M4 9h16l-1 12H5z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></>,
  found:<><path d="m5 12 4 4L19 6"/></>,
  camera:<><rect x="3" y="6" width="18" height="15" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m8 6 2-3h4l2 3"/></>
 };

 return (
  <svg width={size} height={size} viewBox="0 0 24 24"
   fill="none" stroke="currentColor" strokeWidth="1.7"
   strokeLinecap="round" strokeLinejoin="round">
   {paths[name] || paths.bag}
  </svg>
 );
}

function formatDate(d) {
 const date = new Date(d);
 if (isNaN(date)) return d;
 return date.toLocaleDateString("en-IN",{day:"numeric",month:"short"});
}

function Thumb({item,big=false}) {
 const cls="thumb"+(big?" big":"");
 return (
  <img
   className={cls}
   src={item.photo || PHOTOS[item.category] || PHOTOS.Other}
   alt={item.name}
   onError={(e)=>{
    e.currentTarget.onerror=null;
    e.currentTarget.src=PHOTOS.Other;
   }}
  />
 );
}

function Card({item,open}) {
 return (
  <div className="card" onClick={()=>open(item)}>
   <div className="thumbwrap">
    <Thumb item={item}/>
    <span className={"badge "+(item.type==="Found"?"found":"lost")}>
     {item.type}
    </span>
    {item.mine && <span className="mine">Yours</span>}
   </div>
   <div className="cardbody">
    <h3>{item.name}</h3>
    <p className="meta"><Icon name="pin" size={14}/>{item.place}</p>
    <p className="meta"><Icon name="calendar" size={14}/>{formatDate(item.date)} · {item.category}</p>
   </div>
  </div>
 );
}

function Grid({list,open,empty="Nothing here yet."}) {
 if(!list.length) return <div className="empty">{empty}</div>;

 return (
  <div className="grid">
   {list.map(i=><Card key={i.id} item={i} open={open}/>)}
  </div>
 );
}

/* HOME */

function Home({items,go,open,startReport}) {
 const [category,setCategory]=useState("All");

 const active=items.filter(i=>!i.returned);
 const returned=items.filter(i=>i.returned).length;
 const lost=active.filter(i=>i.type==="Lost").length;

 const found=active.filter(i=>
  i.type==="Found" &&
  (category==="All" || i.category===category)
 );

 return (
  <>
   <section className="hero">
    <div className="hero-content">
     <div className="eyebrow">CAMPUS COMMUNITY · LOST & FOUND</div>

     <h1>Lost something?<br/>Let's bring it back.</h1>

     <p>
      Sometimes the smallest things matter the most.
      Find your belongings with a little help from your campus community.
     </p>

     <div className="hero-actions">
      <button className="btn light" onClick={()=>startReport("Lost")}>
       I lost something
      </button>

      <button className="btn ghost" onClick={()=>startReport("Found")}>
       I found something
      </button>
     </div>
    </div>
   </section>

   <div className="stats">
    <div className="stat">
     <div className="stat-icon"><Icon name="bag"/></div>
     <div><b>{items.length}</b><span>Items reported</span></div>
    </div>

    <div className="stat">
     <div className="stat-icon"><Icon name="found"/></div>
     <div><b>{returned}</b><span>Returned to owners</span></div>
    </div>

    <div className="stat">
     <div className="stat-icon"><Icon name="search"/></div>
     <div><b>{lost}</b><span>Still looking</span></div>
    </div>
   </div>

   <div className="section-head">
    <h2>Recently found</h2>
    <button className="linkbtn" onClick={()=>go("Browse")}>View all →</button>
   </div>

   <div className="home-layout">
    <aside className="sidebar">
     <h3>Explore items</h3>

     <div className="side-label">CATEGORIES</div>

     {CATEGORIES.map(c=>(
      <button
       key={c}
       className={"side-option "+(category===c?"on":"")}
       onClick={()=>setCategory(c)}
      >
       <span>{c}</span>
       <span>
        {c==="All"
         ? active.filter(i=>i.type==="Found").length
         : active.filter(i=>i.type==="Found"&&i.category===c).length}
       </span>
      </button>
     ))}

     <div className="side-note">
      <b>A little reminder</b>
      <br/>
      Always verify ownership before handing over an item.
     </div>
    </aside>

    <div>
     <Grid list={found.slice(0,4)} open={open}
      empty="No found items in this category yet."/>

     <div style={{marginTop:35}}>
      <div className="section-head">
       <h2>Still lost</h2>
       <button className="linkbtn" onClick={()=>go("Browse")}>View all →</button>
      </div>

      <Grid list={active.filter(i=>i.type==="Lost").slice(0,4)}
       open={open} empty="No lost items right now."/>
     </div>
    </div>
   </div>
  </>
 );
}

/* BROWSE */

function Browse({items,open}) {
 const [search,setSearch]=useState("");
 const [type,setType]=useState("All");
 const [category,setCategory]=useState("All");

 const list=items.filter(i=>
  !i.returned &&
  (type==="All"||i.type===type) &&
  (category==="All"||i.category===category) &&
  (i.name+i.category+i.place).toLowerCase().includes(search.toLowerCase())
 );

 return (
  <>
   <h1 className="page-title">Browse items</h1>
   <p className="sub">Find what you're looking for around campus.</p>

   <div className="searchbox">
    <input placeholder="Search items, categories or locations..."
     value={search} onChange={e=>setSearch(e.target.value)}/>
   </div>

   <div className="filters">
    {["All","Found","Lost"].map(t=>(
     <button key={t} className={"chip "+(type===t?"on":"")}
      onClick={()=>setType(t)}>{t}</button>
    ))}

    <select style={{width:"auto",margin:0}}
     value={category} onChange={e=>setCategory(e.target.value)}>
     {CATEGORIES.map(c=><option key={c}>{c}</option>)}
    </select>
   </div>

   <Grid list={list} open={open} empty="No matching items found."/>
  </>
 );
}

/* LOGIN REQUIRED */

function LoginNeeded({go}) {
 return (
  <div className="panel center">
   <h1>Please log in</h1>
   <p className="sub">You need an account to continue.</p>
   <button className="btn primary" style={{width:"100%"}}
    onClick={()=>go("Login")}>Go to login</button>
  </div>
 );
}

/* IMAGE RESIZER */

function resizeImage(file) {
 return new Promise(resolve=>{
  const reader=new FileReader();
  reader.onload=()=>{
   const img=new Image();
   img.onload=()=>{
    const scale=Math.min(1,600/Math.max(img.width,img.height));
    const canvas=document.createElement("canvas");
    canvas.width=img.width*scale;
    canvas.height=img.height*scale;
    canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
    resolve(canvas.toDataURL("image/jpeg",.7));
   };
   img.src=reader.result;
  };
  reader.readAsDataURL(file);
 });
}

/* REPORT */

function Report({addItem,user,go,presetType}) {
 const [form,setForm]=useState({
  name:"",type:presetType,category:"Umbrella",
  place:"Main Canteen",
  date:new Date().toISOString().slice(0,10),photo:""
 });

 const [msg,setMsg]=useState("");
 const [saving,setSaving]=useState(false);

 if(!user) return <LoginNeeded go={go}/>;

 const change=(k,v)=>setForm(f=>({...f,[k]:v}));

 const post=async()=>{
  if(!form.name.trim()) {
   setMsg("Please enter an item name.");
   return;
  }
  setSaving(true);
  try {
   await addItem(form);
  } catch {
   setMsg("Unable to post item. Please try again.");
  }
  setSaving(false);
 };

 return (
  <div style={{maxWidth:650,margin:"auto"}}>
   <h1 className="page-title">Report an item</h1>
   <p className="sub">Help someone find what they've lost.</p>

   <div className="panel">
    {msg&&<div className="error">{msg}</div>}

    <label>What happened?</label>
    <div className="segment">
     <button className={form.type==="Found"?"on found":""}
      onClick={()=>change("type","Found")}>I found something</button>

     <button className={form.type==="Lost"?"on lost":""}
      onClick={()=>change("type","Lost")}>I lost something</button>
    </div>

    <label>Item name</label>
    <input value={form.name}
     placeholder="e.g. Black water bottle"
     onChange={e=>change("name",e.target.value)}/>

    <label>Category</label>
    <select value={form.category}
     onChange={e=>change("category",e.target.value)}>
     {CATEGORIES.filter(c=>c!=="All").map(c=><option key={c}>{c}</option>)}
    </select>

    <label>Location</label>
    <select value={form.place}
     onChange={e=>change("place",e.target.value)}>
     {PLACES.map(p=><option key={p}>{p}</option>)}
    </select>

    <label>Date</label>
    <input type="date" value={form.date}
     onChange={e=>change("date",e.target.value)}/>

    <label>Upload a photograph (optional)</label>

    {form.photo
     ? <img className="preview" src={form.photo} alt="Preview"/>
     : <label className="drop">
        <Icon name="camera" size={30}/>
        Click to upload a photograph
        <input className="hidden" type="file" accept="image/*"
         onChange={e=>e.target.files[0]&&resizeImage(e.target.files[0]).then(v=>change("photo",v))}/>
       </label>
    }

    <button className="btn primary" style={{width:"100%"}}
     disabled={saving} onClick={post}>
     {saving?"Posting...":"Submit report"}
    </button>
   </div>
  </div>
 );
}

/* DETAILS */

function Details({item}) {
 const [sent,setSent]=useState(false);

 return (
  <div className="two">
   <Thumb item={item} big/>

   <div className="panel">
    <span className={"pill "+(item.type==="Found"?"found":"lost")}>{item.type}</span>
    <span className="pill cat">{item.category}</span>

    <h1 className="page-title" style={{marginTop:18}}>{item.name}</h1>

    <div className="facts">
     <div><Icon name="pin"/> {item.place}</div>
     <div><Icon name="calendar"/> {formatDate(item.date)}</div>
    </div>

    {item.type==="Found"?
     <>
      <label>Describe a hidden identifying feature</label>
      <input placeholder="Sticker, initials, scratch..."/>
      <button className="btn primary" style={{width:"100%"}}
       onClick={()=>setSent(true)}>
       {sent?"Claim submitted (demo)":"Claim this item"}
      </button>
     </>
     : <p className="sub">If you find this item, please report it as found.</p>
    }
   </div>
  </div>
 );
}

/* MATCHES */

function Matches({items,open,user,go}) {
 if(!user) return <LoginNeeded go={go}/>;

 const mine=items.filter(i=>i.mine&&!i.returned);

 const matches=items.filter(other=>
  !other.mine&&!other.returned&&
  mine.some(m=>m.type!==other.type&&m.category===other.category&&m.place===other.place)
 );

 return (
  <>
   <h1 className="page-title">Your matches</h1>
   <p className="sub">Potential matches based on category and location.</p>
   <Grid list={matches} open={open} empty="No potential matches yet."/>
  </>
 );
}

/* MY POSTS */

function MyPosts({items,markReturned,open,user,go}) {
 if(!user) return <LoginNeeded go={go}/>;

 const mine=items.filter(i=>i.mine);

 return (
  <>
   <h1 className="page-title">My posts</h1>
   <p className="sub">Manage your reported belongings.</p>

   {mine.length===0
    ? <div className="empty">You haven't reported anything yet.</div>
    : <div className="grid">
      {mine.map(i=>(
       <div className="card" key={i.id}>
        <div className="thumbwrap">
         <Thumb item={i}/>
         <span className={"badge "+(i.type==="Found"?"found":"lost")}>{i.type}</span>
        </div>
        <div className="cardbody">
         <h3>{i.name}</h3>
         <p className="meta">{i.place} · {i.category}</p>
         <button className="btn small" style={{marginTop:13}}
          onClick={()=>open(i)}>View</button>
         <button className="btn primary small" style={{marginTop:13,marginLeft:5}}
          disabled={i.returned} onClick={()=>markReturned(i.id)}>
          {i.returned?"Returned":"Mark returned"}
         </button>
        </div>
       </div>
      ))}
     </div>
   }
  </>
 );
}

/* LOGIN */

function Login({onLogin}) {
 const [mode,setMode]=useState("login");
 const [form,setForm]=useState({name:"",email:"",password:""});
 const [message,setMessage]=useState("");

 const change=(k,v)=>setForm(f=>({...f,[k]:v}));

 const submit=async()=>{
  setMessage("");
  try {
   const res=await fetch(`${API}/auth/${mode}`,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(form)
   });

   const data=await res.json();

   if(res.ok) onLogin(data);
   else setMessage(data.message||"Something went wrong.");
  } catch {
   setMessage("Cannot connect to the backend.");
  }
 };

 return (
  <div className="panel center">
   <div className="logo" style={{margin:"auto auto 18px"}}>⌕</div>
   <h1>{mode==="login"?"Welcome back":"Create your account"}</h1>

   {message&&<div className="error">{message}</div>}

   {mode==="register"&&<>
    <label>Name</label>
    <input value={form.name} onChange={e=>change("name",e.target.value)}/>
   </>}

   <label>Email</label>
   <input type="email" value={form.email}
    onChange={e=>change("email",e.target.value)}/>

   <label>Password</label>
   <input type="password" value={form.password}
    onChange={e=>change("password",e.target.value)}/>

   <button className="btn primary" style={{width:"100%"}}
    onClick={submit}>
    {mode==="login"?"Log in":"Create account"}
   </button>

   <p className="switch">
    {mode==="login"?"New here? ":"Already registered? "}
    <button className="linkbtn"
     onClick={()=>setMode(mode==="login"?"register":"login")}>
     {mode==="login"?"Sign up":"Log in"}
    </button>
   </p>
  </div>
 );
}

/* MAIN APP */

export default function App() {
 const [items,setItems]=useState([]);
 const [page,setPage]=useState("Home");
 const [selected,setSelected]=useState(null);
 const [error,setError]=useState("");
 const [reportType,setReportType]=useState("Found");

 const [user,setUser]=useState(()=>
  JSON.parse(localStorage.getItem("clfmsUser")||"null")
 );

 const loadItems=()=>{
  return fetch(`${API}/items`)
   .then(r=>{
    if(!r.ok) throw new Error("Backend error");
    return r.json();
   })
   .then(data=>{
    setItems(data);
    setError("");
   })
   .catch(()=>{
    setError("Cannot connect to the backend. Please start your Spring Boot application.");
   });
 };

 useEffect(()=>{loadItems();},[]);

 const allItems=items.map(i=>({
  ...i,
  mine:!!user&&i.reportedBy===user.email
 }));

 const navigate=p=>{
  setPage(p);
  window.scrollTo(0,0);
 };

 const open=item=>{
  setSelected(item);
  navigate("Details");
 };

 const startReport=type=>{
  setReportType(type);
  navigate("Report");
 };

 const addItem=async(form)=>{
  const res=await fetch(`${API}/items`,{
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({...form,reportedBy:user.email})
  });

  if(!res.ok) throw new Error("Could not save item");

  await loadItems();
  navigate("My Posts");
 };

 const markReturned=async(id)=>{
  const res=await fetch(`${API}/items/${id}/return`,{
   method:"PUT"
  });

  if(!res.ok) {
   alert("Could not update item status.");
   return;
  }

  await loadItems();
 };

 const onLogin=data=>{
  setUser(data);
  localStorage.setItem("clfmsUser",JSON.stringify(data));
  navigate("Home");
 };

 const logout=()=>{
  setUser(null);
  localStorage.removeItem("clfmsUser");
  navigate("Home");
 };

 const tabs=["Home","Browse","Matches","My Posts","Report"];

 return (
  <>
   <style>{CSS}</style>

   <nav>
    <div className="brand" onClick={()=>navigate("Home")}>
     <div className="logo">⌕</div>
     Campus Lost &amp; Found
    </div>

    <div className="links">
     {tabs.map(t=>(
      <button key={t}
       className={"link "+(page===t?"on":"")}
       onClick={()=>t==="Report"?startReport("Found"):navigate(t)}>
       {t}
      </button>
     ))}
    </div>

    {user?
     <div className="userchip">
      <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
      <button className="btn small" onClick={logout}>Log out</button>
     </div>
     :
     <button className="btn primary small"
      onClick={()=>navigate("Login")}>Log in</button>
    }
   </nav>

   <main>
    {error&&<div className="error">{error}</div>}

    {page==="Home"&&
     <Home items={allItems} go={navigate}
      open={open} startReport={startReport}/>}

    {page==="Browse"&&
     <Browse items={allItems} open={open}/>}

    {page==="Report"&&
     <Report key={reportType} addItem={addItem}
      user={user} go={navigate} presetType={reportType}/>}

    {page==="Details"&&selected&&
     <Details item={selected}/>}

    {page==="Matches"&&
     <Matches items={allItems} open={open} user={user} go={navigate}/>}

    {page==="My Posts"&&
     <MyPosts items={allItems} markReturned={markReturned}
      open={open} user={user} go={navigate}/>}

    {page==="Login"&&
     <Login onLogin={onLogin}/>}
   </main>

   <footer> 
    Campus Lost &amp; Found · Sathyabama Institute of Science and Technology
   </footer>
  </>
 );
}