"use client";
import { useEffect, useState } from "react";
const WA="https://wa.me/2347084757225";
const fmt = (kobo:number) => "₦" + Math.round(kobo/100).toLocaleString("en-NG");
export default function Home(){
  const [apt,setApt]=useState("one"),[ci,setCi]=useState(""),[co,setCo]=useState(""),[q,setQ]=useState<any>(null),[guests,setGuests]=useState("2 guests");
  useEffect(()=>{const f=(d:number)=>new Date(Date.now()+d*864e5).toISOString().slice(0,10);setCi(f(7));setCo(f(10));},[]);
  useEffect(()=>{ if(!ci||!co) return;
    fetch("/api/quote",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({apt,checkIn:ci,checkOut:co})})
      .then(r=>r.json()).then(setQ).catch(()=>setQ(null));
  },[apt,ci,co]);
  return (<>
  <nav><div className="wrap"><div className="mono">H&amp;H</div>
    <div className="brand"><b>HAVEN &amp; HUE</b><span>Apartments</span></div><span className="sp"/>
    <a className="hide" href="#residences">Residences</a><a className="hide" href="#inside">Inside</a><a className="hide" href="#visit">Visit</a>
    <a className="btn btn-gold" href="#book">Reserve</a></div></nav>

  <header className="hero"><div className="wrap">
    <div className="kicker">Barnawa · Kaduna</div>
    <h1>Stay somewhere<br/><em>beautiful.</em></h1>
    <p>One and two-bedroom apartments behind Bridge Park — quiet rooms, reliable power, fast internet, and evenings in front of the television. Your space. Your comfort. Your stay.</p>
    <div>{["24/7 power","FibreX internet","Smart TV · Netflix","Air conditioning","Spacious compound"].map(b=><span key={b} className="badge">{b}</span>)}</div>
    <div className="prices">
      <div><span>One bedroom · December</span><b><span className="strike">₦58,000</span> ₦50,000</b><span>per night</span></div>
      <div><span>Two bedroom · December</span><b>₦70,000</b><span>per night</span></div>
    </div></div></header>

  <div className="wrap" id="book"><form className="widget" onSubmit={e=>{e.preventDefault();
      const nights=Math.round((Date.parse(co)-Date.parse(ci))/864e5);
      if(!ci||!co||nights<1){alert("Please pick a check-out date after check-in.");return;}
      const rate=apt==="one"?50000:70000, name=apt==="one"?"One Bedroom":"Two Bedroom";
      const total=(q&&!q.error)?Math.round(q.totalKobo/100):rate*nights;
      const pretty=(d:string)=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
      const msg="Hello Haven & Hue, I would like to book the "+name+" apartment.\n\nCheck-in: "+pretty(ci)+" (from 12:00 noon)\nCheck-out: "+pretty(co)+"\nNights: "+nights+"\nGuests: "+guests+"\nTotal: \u20A6"+total.toLocaleString("en-NG")+" (\u20A6"+rate.toLocaleString("en-NG")+" per night)\n\nPlease confirm availability. Thank you!";
      window.open(WA+"?text="+encodeURIComponent(msg),"_blank");}}>
    <div className="grid wgrid">
      <div><label>Check-in<input type="date" value={ci} onChange={e=>setCi(e.target.value)} required/></label></div>
      <div><label>Check-out<input type="date" value={co} onChange={e=>setCo(e.target.value)} required/></label></div>
      <div><label>Guests<select value={guests} onChange={e=>setGuests(e.target.value)}><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label></div>
      <div><label>Residence<select value={apt} onChange={e=>setApt(e.target.value)}>
        <option value="one">One Bedroom — ₦50,000</option><option value="two">Two Bedroom — ₦70,000</option></select></label></div>
      <button className="btn btn-deep" style={{alignSelf:"end",padding:16}}>Check availability on WhatsApp</button>
    </div>
    {q && !q.error && <div className="quote">
      <div className="row"><span>{q.name} · {fmt(q.nightlyKobo)} × {q.nights} night{q.nights>1?"s":""}</span><b>{fmt(q.totalKobo)}</b></div>
      {q.savingsKobo>0 && <div className="row"><span>December saving</span><b>− {fmt(q.savingsKobo)}</b></div>}
      <div className="row" style={{border:0}}><span>Check-in from 12:00 noon · Free cancellation to 72h before</span><b>{fmt(q.totalKobo)}</b></div>
      <p style={{opacity:.88,margin:"10px 0 0"}}>Confirm these dates on <a href={WA} style={{color:"var(--gold2)"}}>WhatsApp</a> — secure online payment opens shortly.</p>
    </div>}
    {q?.error && <div className="quote">{q.error}</div>}
  </form></div>

  <section className="wrap" id="residences"><div className="sec"><h2>The residences</h2><div className="line"/></div>
    <div className="grid cards">
      <article className="card"><img className="ph" src="/media/bedroom-daylight.jpg" alt="Bedroom with double bed and blinds"/><div className="pad">
        <span className="pill">December rate · save ~13.8%</span><h3>One Bedroom</h3>
        <p>A private, comfortable base for one or two — air conditioning, Netflix evenings, fast internet and power that stays on.</p>
        <p className="rate"><span className="strike">₦58,000</span> ₦50,000 <small>/ night</small></p>
        <a className="btn btn-deep" href="#book" onClick={()=>setApt("one")}>Reserve</a></div></article>
      <article className="card"><img className="ph" src="/media/living-room.jpg" alt="Living room with Smart TV and sofa"/><div className="pad">
        <span className="pill">December rate</span><h3>Two Bedroom</h3>
        <p>Room to spread out for families and small groups, with the living room, the compound and a quiet Barnawa address.</p>
        <p className="rate">₦70,000 <small>/ night</small></p>
        <a className="btn btn-deep" href="#book" onClick={()=>setApt("two")}>Reserve</a></div></article>
    </div></section>

  <section className="wrap"><div className="sec"><h2>At Haven &amp; Hue</h2><div className="line"/></div>
    <div className="grid feats">
      {[["01","Power, always","24/7 electricity, backed by solar and generator when the grid drops."],
        ["02","Fast internet","FibreX connection throughout your stay — work, calls, streaming."],
        ["03","Air conditioning","Cool rooms for Kaduna afternoons and proper sleep at night."],
        ["04","Smart TV & Netflix","Settle into the living room with your favourite shows."],
        ["05","The compound","A spacious yard — ask us about private gatherings and events."],
        ["06","Pickup & drop-off","Train station or airport transfers arranged through the admin."]]
        .map(([n,t,d])=><div key={n} className="feat"><span className="n">{n}</span><h3>{t}</h3><p>{d}</p></div>)}
    </div></section>

  <section className="wrap" id="inside"><div className="sec"><h2>Look inside</h2><div className="line"/></div>
    <div className="grid mosaic">
      <video controls playsInline preload="metadata" poster="/media/living-room.jpg"><source src="/media/apartment-tour.mp4" type="video/mp4"/></video>
      <div className="stack"><img src="/media/bedroom-evening.jpg" alt="Bedroom in evening light"/><img src="/media/tour-bathroom.jpg" alt="Blue-tiled bathroom"/></div>
    </div></section>

  <section className="wrap" id="visit"><div className="dark"><div className="grid cols"><div>
    <div className="kicker">Finding us</div><h2>Egypt Road,<br/>behind Bridge Park.</h2>
    <p>Barnawa, Kaduna — minutes from Bridge Park and Space 2000. Check-in from 12:00 noon, earlier by arrangement. Cancellation is free up to 72 hours before check-in.</p>
    <p><a className="btn btn-gold" href="https://maps.app.goo.gl/MCZLvyzWiUzEVe4d6" target="_blank" rel="noopener noreferrer">Open in Google Maps</a></p></div>
    <div><h2 style={{fontSize:40}}>Good to know</h2>
      <details><summary>Check-in &amp; early arrival</summary><p>Check-in is from 12:00 noon. Message the admin on WhatsApp for earlier arrival.</p></details>
      <details><summary>Cancellation</summary><p>Free cancellation up to 72 hours before check-in.</p></details>
      <details><summary>Train &amp; airport transfers</summary><p>Pickup and drop-off can be arranged — contact the admin with your arrival details.</p></details>
      <details><summary>Events in the compound</summary><p>Tell us the date and headcount on WhatsApp and we will confirm capacity and price.</p></details>
    </div></div></div></section>

  <footer><div className="wrap grid cols"><div><h3>Haven &amp; Hue Apartments</h3>
    <p>Egypt Road, behind Bridge Park, Barnawa, Kaduna, Nigeria</p>
    <p><a href="tel:+2347084757225">0708 475 7225</a> · <a href="https://www.tiktok.com/@hh.shortlet.apart1">TikTok @hh.shortlet.apart1</a></p></div>
    <div><p>Your space. Your comfort. Your stay.</p>
    <p style={{opacity:.8}}>Online reservation and payment open shortly. Until then, bookings are confirmed personally on WhatsApp.</p></div></div></footer>
  <a className="btn btn-gold sticky" href={WA+"?text="+encodeURIComponent("Hello Haven & Hue, I would like to book an apartment. Please share availability and prices.")} target="_blank" rel="noreferrer">Book your stay</a>
  <a className="wa" href={WA+"?text="+encodeURIComponent("Hello Haven & Hue, I would like to book an apartment.")} target="_blank" rel="noreferrer">WhatsApp</a>
  </>);
}
