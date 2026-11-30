/* timeline.js - Work tiles + Canvas timeline (merged from canvas-timeline.html).
   Wrapped in an IIFE so none of these names collide with main.js or p5/sketch.js.

   ==================== EDITING GUIDE ====================
   Everything you normally edit lives in four lists in this file. Search for these headings:
     1. CASE STUDY LINKS (P)     2. TIMELINE CARDS (W)
     3. WHAT I LEARNT PILLS (LEARN)     4. WORK TILES (T)

   A. IMAGES
      Timeline card thumbnail -> W list,  img:"assets/img/timeline/<name>.jpg"   (about 500 x 192 px)
      Work tile picture       -> T list,  img:"assets/img/tiles/<name>.jpg"      (about 600 x 320 px)
      OZCHI polaroids         -> pz:[...] on the OzCHI entry in W                (square, about 300 x 300 px)
      Paths are relative to index.html and are case-sensitive on GitHub Pages.
      If a file is missing, the solid blue placeholder shows and nothing breaks.
      Images are cropped to fill. On tiles, use a transparent PNG if you want the light blue hover to show through.

   B. CASE STUDY LINKS (one page, linked from both the tile and the timeline card)
      Step 1. Add the page to P (section 1):      mykey:"ux-projects/my_page.html"
      Step 2. Timeline: on its entry in W add     h:"mykey"
              -> the card and the click popup get a "Read case study" button.
              (keys listed in RS say "Read the research" instead)
      Step 3. Tile: a tile links automatically when its k:"mykey" matches a key in P.
              A project with no tile yet needs a new entry in T (copy an existing one).
      No page yet?   soon:1 on the W entry     -> grey "Case study coming soon" button.
      Work in progress?   lock:"In progress" on the W entry -> lock + title over the card.

   C. TEXT
      Timeline card (W):  when = small label above the card, t = title, d = short line on the card,
                          m = longer text in the popup when a card is clicked (if no m, d is used),
                          th = placeholder words on the thumbnail,
                          s:["note text", 1, "#colour"] = sticky note (1 = top right corner, 0 = bottom left),
                          pos = "t" top row or "b" bottom row.
      "What I learnt" pills (LEARN): same ORDER as W, one row of pills per card.
      Work tile (T):      tag = coral pill, t = title, d = description, yr = small text top right (optional),
                          g = "r" Research row or "p" Projects row.
      Headings ("Selected work", "Research & projects", "Research", "Projects") and the About text: index.html.
   =======================================================
*/
(function () {

// ===== 1. CASE STUDY LINKS (P) =====
// key:"path/to/page.html". A tile uses it through k:"key", a timeline card through h:"key" (see guide B above).
// RS = keys whose button says "Read the research" instead of "Read case study".
const RS=['trust','agents','reviewer'];
const P={
  inji:"ux-projects/inji.html",
  beach:"ux-projects/beachcamp_project.html",
  tin:"ux-projects/studio_project.html",
  trust:"ux-projects/RAG_trust.html",
  agents:"ux-projects/Agentic_AI.html",
  reviewer:"ux-projects/ai_ux_reviewer.html"   // TODO: no page for this one yet in your site, set the real URL
};
// ===== 2. TIMELINE CARDS (W) =====  left to right, in this order. Field guide C at the top explains each one.
// img = thumbnail image | h = case study key from P | soon:1 = grey "coming soon" button | lock:"In progress" = lock over the card
// d = short text on the card | m = longer text in the popup when clicked | pos = "t" top row, "b" bottom row
// v:"videos/name.mp4" plays a muted looping video in the thumbnail.
const W=[
{when:"Studies",t:"Tin Sheds Gallery Quest",img:"assets/img/timeline/tin-sheds.jpeg",h:"tin",m:"An interactive experience to explore local art and history.",d:"Project that helps celebrate archival material of the gallery.",pos:"b",c:["#b9a6f5","#8fd3e8"],th:"project image"},
{when:"Studies",t:"Beach Camp",img:"assets/img/timeline/beach-camp.png",h:"beach",m:"An AR beach safety experience made for Surf Life Saving Australia, prevent rising deaths on the beaches of Australia.",d:"AR beach safety, made for Surf Life Saving Australia.",pos:"t",c:["#8fd3e8","#f7d98b"],th:"project image",s:["Nominated for the ADP exhibition",1,"#8fd3e8"]},
{when:"Studies",t:"Master of Interaction Design",img:"assets/img/timeline/sydney.jpeg",m:"Studied at the University of Sydney and finished with Distinction.",d:"University of Sydney. Graduated with Distinction.",pos:"b",c:["#f5b7c8","#b9a6f5"],th:"Sydney",cap:1,s:["Distinction",0,"#f7d98b"]},
{when:"Research",t:"ACM CHI 2025",img:"assets/img/timeline/chi-2025.jpeg",h:"trust",m:"Published paper on transparency in RAG and GenAI systems, with research into the financial domain and experiments in adapting AI for it.",d:"Published work on transparency in RAG and GenAI, largely for the financial domain.",pos:"t",c:["#f5b7c8","#f7d98b"],th:"paper",s:["Published",0,"#f5b7c8"]},
{when:"Infosys STG",t:"National Pension Platform",img:"assets/img/timeline/pension-platform.png",m:"A national pension platform where I owned the whole design process.",d:"Platform designed largely for a pension plan passed in India.",pos:"b",c:["#f7d98b","#f5b7c8"],th:"screens"},
{when:"Infosys STG",t:"DIGIT 3.0",img:"assets/img/timeline/digit.png",m:"A civic platform designed mainly for specialist users, with one portion for citizens.",d:"Civic platform built mostly for specialist users, with a citizen-facing part.",pos:"t",c:["#8fd3e8","#b9a6f5"],th:"screens",s:["Specialists + citizens",0,"#b9a6f5"]},
{when:"Infosys STG",t:"MOSIP Inji Wallet",img:"assets/img/timeline/inji.png",h:"inji",m:"A digital credential wallet on the MOSIP platform. desiging multiple features for credentail sharing as well as use cases and other adgecent platforms under MOSIP.",d:"Digital credentials on a platform used across countries.",pos:"b",c:["#b9a6f5","#f5b7c8"],th:"wallet screens",s:["Multi-country",1,"#8fd3e8"]},
{when:"Research",t:"OzCHI paper",img:"assets/img/timeline/ozchi.png",h:"agents",m:"How do users react when presented with every level of transparency in AI agent reasoning.",d:"Research on transparency in Human-AI agent interactions.",pos:"t",c:["#f5b7c8","#8fd3e8"],th:"paper",pz:[{src:"assets/img/ozchi-1.jpeg",alt:"OZCHI 2026",cap:"OZCHI 2026"},{src:"assets/img/ozchi-2.jpeg",alt:"OZCHI 2026"}]},
{when:"Research",t:"AI UX reviewer",soon:1,img:"assets/img/timeline/ux-reviewer.png",m:"Grounding LLM-based UX critique in research-derived design guidelines, co-authored and submitted to ACM. I also built a proof of concept of the reviewer.",d:"Created a research-grounded LLM UX critique by built the proof of concept.",pos:"b",c:["#8fd3e8","#f5b7c8"],th:"AI UX reviewer",s:["Prototype built",0,"#f7d98b"]},
{when:"Latest",t:"Simulation design for Load",lock:"In progress",img:"assets/img/timeline/simulation-load.jpg",m:"Add a short description here.",d:"Add one line about this project here.",pos:"t",c:["#f7d98b","#b9a6f5"],th:"simulation"}];
// AI UX reviewer: shown on the timeline with a grey "coming soon" button (soon:1). Its work TILE in T stays commented out until the page exists.
// When the page is ready: in W swap soon:1 for h:"reviewer", and uncomment the tile in T.
// ===== 3. WHAT I LEARNT PILLS (LEARN) =====
// One row per timeline card, in the SAME ORDER as W. If you add, remove or comment out a card in W, do the same here.
const LEARN=[
["Game-like interaction","End-to-end design","Prototyping"],
["AR interaction","Safety messaging","Client collaboration"],
["Research methods","Design critique"],
["AI transparency","RAG interfaces","Academic writing"],
["End-to-end ownership","Complex flows"],
["Specialist workflows","Citizen-facing design","Platform scale"],
["Digital credentials","Privacy and trust","Dev handoff"],
["Agent transparency","Research writing"],
["LLM-based UX critique","Vibe coding","Rapid prototyping"],
["Simulation design"]];
const PC=["#b9a6f5","#8fd3e8","#f5b7c8","#f7d98b"];
const SP=330,L0=300;
const board=document.getElementById('board'),svg=document.getElementById('svg'),path=document.getElementById('path'),cur=document.getElementById('cur'),sc=document.getElementById('scroll');
const pg=document.getElementById('pg'),prog=document.getElementById('prog');
const els=W.map((w,i)=>{
 const f=document.createElement('div');f.className='fr';
 f.style.left=(L0+i*SP)+'px';f.style.top=w.pos==='t'?'max(15%,200px)':'40%';
 f.style.setProperty('--c1',w.c[0]);f.style.setProperty('--c2',w.c[1]);
 const lab=document.createElement('div');lab.className='lab';lab.textContent=w.when;
 const bx=document.createElement('div');bx.className='box';
 const th=document.createElement('div');th.className='th';th.textContent=w.th;
 if(w.img){const im=document.createElement('img');im.src=w.img;im.alt='';im.loading='lazy';im.onerror=()=>im.remove();th.append(im)}
 const tx=document.createElement('div');tx.className='txt';
 const h=document.createElement('h3');h.textContent=w.t;
 const p=document.createElement('p');p.textContent=w.d;
 tx.append(h,p);bx.append(th,tx);
 const lp=document.createElement('div');lp.className='lp';
 const sm=document.createElement('small');sm.textContent='What I learnt';lp.append(sm);
 LEARN[i].forEach((k,j)=>{const e=document.createElement('span');e.className='pl';e.textContent=k;e.style.setProperty('--pc',PC[(i+j)%4]);e.style.transitionDelay=(.35+j*.18)+'s';lp.append(e)});
 bx.append(lp);
 if(w.lock){const o=document.createElement('div');o.className='lockov';o.innerHTML='<span class="lockic"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span><span class="locklb"></span><span class="locktt"></span>';o.querySelector('.locklb').textContent=w.lock;o.querySelector('.locktt').textContent=w.t;bx.append(o)}
 if(w.h){const a=document.createElement('a');a.className='lk';a.href=P[w.h];a.textContent=(RS.includes(w.h)?'Read the research':'Read case study')+' \u2197';bx.append(a)}
 else if(w.soon){const s=document.createElement('span');s.className='soon';s.textContent='Case study coming soon';bx.append(s)}
 f.append(lab,bx);
 [[-5.25,-5.25,0,0],[-5.25,0,0,-5.25],[0,-5.25,-5.25,0],[0,0,-5.25,-5.25]].forEach(c=>{const hd=document.createElement('i');hd.className='hd';hd.style.cssText='top:'+(c[0]||'auto')+(c[0]?'px':'')+';right:'+(c[1]||'auto')+(c[1]?'px':'')+';bottom:'+(c[2]||'auto')+(c[2]?'px':'')+';left:'+(c[3]||'auto')+(c[3]?'px':'');bx.append(hd)});
 bx.tabIndex=0;bx.setAttribute('role','button');
 bx.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();togglePop(i)}});
 f.addEventListener('click',e=>{if(e.target.closest('a,.pop'))return;togglePop(i)});
 if(w.s){const st=document.createElement('div');st.className='st'+(w.s[1]?'':' l');st.style.setProperty('--sc',w.s[2]);const nt=document.createElement('span');nt.className='nt';nt.textContent=w.s[0];st.append(nt);f.append(st)}
 if(w.cap){const c=document.createElement('div');c.className='cap';c.innerHTML='<svg viewBox="0 0 100 74" aria-hidden="true"><path class="f" d="M50 8L96 28L50 48L4 28Z"/><path pathLength="1" d="M50 8L96 28L50 48L4 28Z"/><path pathLength="1" d="M26 40V55Q50 69 74 55V40"/><path pathLength="1" d="M88 31V54"/><path pathLength="1" d="M88 54L85 64M88 54L88 65M88 54L91 64"/></svg>';f.append(c)}
 if(w.pz){const z=document.createElement('div');z.className='pz';
  const pos=[['0px','0px','-6deg','.5s'],['22px','66px','6deg','.35s']];
  w.pz.map((o,k)=>[o,pos[k]]).reverse().forEach(([o,q])=>{
   const p=document.createElement('div');p.className='pol';p.style.cssText='--x:'+q[0]+';--y:'+q[1]+';--r:'+q[2]+';--d:'+q[3];
   const pi=document.createElement('div');pi.className='pi';
   const im=document.createElement('img');im.src=o.src;im.alt=o.alt||'';im.loading='lazy';im.onerror=()=>im.remove();
   pi.append(im);p.append(pi);
   if(o.cap){const s=document.createElement('span');s.textContent=o.cap;p.append(s)}
   z.append(p)});
  f.append(z)}
 if(w.v){const v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';v.dataset.src=w.v;th.textContent='';th.append(v)}
 board.append(f);return f});
// Project markers on the progress bar (hover to see the name)
const mks=W.map((w,i)=>{const m=document.createElement('span');m.className='mk';m.dataset.t=w.t;m.setAttribute('role','img');m.setAttribute('aria-label',w.t);prog.append(m);return m});
function posDots(){
 const pw=prog.clientWidth||1;let last=-8;
 els.forEach((f,i)=>{
  const fr=maxX>0?Math.min(1,Math.max(0,(f.offsetLeft-innerWidth*.5)/maxX)):0;
  let px=Math.max(fr*pw,last+16);px=Math.min(px,pw-8);last=px;
  mks[i].style.left=(px/pw*100)+'%'})}
let sel=-1;
function closePop(){if(sel<0)return;const f=els[sel];f.classList.remove('sel');const o=f.querySelector('.pop');if(o)o.remove();sel=-1}
function togglePop(i){
 if(sel===i){closePop();return}
 closePop();const w=W[i],f=els[i];
 const d=document.createElement('div');d.className='pop '+(w.pos==='b'?'up':'down');
 const hd=document.createElement('div');hd.className='ph';
 const dt=document.createElement('span');dt.className='pd';
 const tt=document.createElement('span');tt.textContent='Frame \u00b7 '+w.when;
 const x=document.createElement('button');x.className='px';x.textContent='\u00d7';x.setAttribute('aria-label','Close');x.addEventListener('click',closePop);
 hd.append(dt,tt,x);
 const m=document.createElement('p');m.className='pm';m.textContent=w.m||w.d;
 d.append(hd,m);
 if(w.h){const a=document.createElement('a');a.className='lk';a.href=P[w.h];a.textContent=(RS.includes(w.h)?'Read the research':'Read case study')+' \u2197';d.append(a)}
 else if(w.soon){const s=document.createElement('div');s.className='soon';s.textContent='Case study coming soon';d.append(s)}
 f.append(d);f.classList.add('sel');sel=i;
 requestAnimationFrame(()=>d.classList.add('o'))}
document.addEventListener('click',e=>{if(sel>=0&&!e.target.closest('.fr.sel'))closePop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});

// ── Tiles ──
const SP2='<path d="M0-8L2-2L8 0L2 2L0 8L-2 2L-8 0L-2-2Z" fill="#fff"/>';
const HILL='<path d="M0 96Q50 66 110 90T260 82V132H0Z" fill="#fff" opacity=".4"/>';
const IK='stroke="#2c2745" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const ART={
inji:HILL+'<g transform="rotate(-8 120 62)"><rect x="70" y="28" width="92" height="66" rx="8" fill="#fff" '+IK+'/><circle cx="94" cy="54" r="9" fill="#8fa6e8"/><path d="M80 80q14-18 28 0z" fill="#8fa6e8"/><rect x="116" y="46" width="36" height="5" rx="2.5" fill="#d8d3ee"/><rect x="116" y="58" width="30" height="5" rx="2.5" fill="#d8d3ee"/></g><path d="M178 38l28 9v22c0 17-12 27-28 33-16-6-28-16-28-33V47z" fill="#b6def2" '+IK+'/><path d="M166 70l9 9 17-18" fill="none" '+IK+' stroke-width="3.5"/><g transform="translate(44 34)">'+SP2+'</g><g transform="translate(224 30)">'+SP2+'</g>',
ai:HILL+'<rect x="88" y="20" width="70" height="92" rx="6" fill="#fff" '+IK+'/><rect x="98" y="36" width="42" height="5" rx="2.5" fill="#f7d98b"/><rect x="98" y="50" width="48" height="5" rx="2.5" fill="#f7d98b"/><rect x="98" y="64" width="36" height="5" rx="2.5" fill="#d8d3ee"/><circle cx="160" cy="62" r="23" fill="#b6def2" fill-opacity=".55" '+IK+'/><path d="M177 79l20 22" '+IK+' stroke-width="7"/><g transform="translate(60 34)">'+SP2+'</g><g transform="translate(214 28)">'+SP2+'</g>',
beach:'<path d="M0 88q20-10 40 0t40 0 40 0 40 0 40 0 40 0V108H0Z" fill="#9ed2ee"/><path d="M0 104Q70 94 130 104T260 100V132H0Z" fill="#f7e3b0"/><path d="M82 62A40 40 0 0 1 162 62Z" fill="#f08a5d" '+IK+'/><path d="M122 62L110 112" '+IK+' stroke-width="3.5"/><circle cx="196" cy="94" r="18" fill="none" stroke="#f06a6a" stroke-width="10"/><circle cx="196" cy="94" r="18" fill="none" stroke="#fff" stroke-width="10" stroke-dasharray="14 14"/><g transform="translate(50 34)">'+SP2+'</g><g transform="translate(224 36)">'+SP2+'</g>',
tin:HILL+'<path d="M64 58L130 26L196 58Z" fill="#cfd8f2" '+IK+'/><rect x="70" y="58" width="120" height="8" fill="#fff" '+IK+'/><g fill="#fff" '+IK+' stroke-width="2"><rect x="80" y="66" width="10" height="36"/><rect x="102" y="66" width="10" height="36"/><rect x="124" y="66" width="10" height="36"/><rect x="146" y="66" width="10" height="36"/><rect x="168" y="66" width="10" height="36"/><rect x="62" y="102" width="136" height="8"/></g><ellipse cx="34" cy="86" rx="9" ry="14" fill="#9ccf8a" '+IK+' stroke-width="2"/><path d="M34 100v12" '+IK+' stroke-width="2"/><ellipse cx="228" cy="86" rx="9" ry="14" fill="#9ccf8a" '+IK+' stroke-width="2"/><path d="M228 100v12" '+IK+' stroke-width="2"/>'
};
ART.agents=HILL+'<rect x="70" y="26" width="104" height="54" rx="12" fill="#fff" '+IK+'/><path d="M96 80l-8 14 22-14" fill="#fff" '+IK+'/><rect x="84" y="42" width="60" height="5" rx="2.5" fill="#d8d3ee"/><rect x="84" y="55" width="44" height="5" rx="2.5" fill="#d8d3ee"/><rect x="150" y="66" width="54" height="42" rx="12" fill="#b6def2" '+IK+'/><path d="M177 66V54" '+IK+'/><circle cx="177" cy="51" r="4" fill="#f5b7c8" '+IK+' stroke-width="2"/><circle cx="165" cy="84" r="4" fill="#2c2745"/><circle cx="189" cy="84" r="4" fill="#2c2745"/><path d="M168 96h18" '+IK+' stroke-width="2.5"/><g transform="translate(48 36)">'+SP2+'</g><g transform="translate(222 40)">'+SP2+'</g>';
ART.reviewer=HILL+'<rect x="72" y="24" width="104" height="80" rx="8" fill="#fff" '+IK+'/><path d="M72 42h104" '+IK+' stroke-width="2"/><circle cx="84" cy="33" r="2.5" fill="#f08a5d"/><circle cx="94" cy="33" r="2.5" fill="#f7d98b"/><circle cx="104" cy="33" r="2.5" fill="#9ccf8a"/><rect x="84" y="52" width="46" height="10" rx="3" fill="#d8d3ee"/><rect x="84" y="70" width="80" height="6" rx="3" fill="#d8d3ee"/><rect x="84" y="82" width="62" height="6" rx="3" fill="#d8d3ee"/><circle cx="186" cy="62" r="20" fill="#b9a6f5" '+IK+'/><path d="M177 62l7 7 12-14" fill="none" '+IK+' stroke-width="3.5"/><g transform="translate(50 38)">'+SP2+'</g><g transform="translate(224 30)">'+SP2+'</g>';
ART.trust=ART.ai;
// ===== 4. WORK TILES (T) =====  g:"r" = Research row, g:"p" = Projects row. Field guide C at the top explains each one.
// img = picture on the tile | k = key that picks the link from P (and the drawing) | tag = coral pill | t = title | d = description
const T=[
{g:"r",k:"trust",img:"assets/img/tiles/trust.png",tag:"Trust in AI",yr:"",t:"Trust & Transparency in AI",d:"Exploring trust and transparency in RAG-based systems.",tint:"#8fd3e8"},
{g:"r",k:"agents",img:"assets/img/tiles/agents.png",tag:"Transparency in AI Agents",yr:"",t:"Designing Transparency for AI Agents",d:"Research on human interaction with different levels of transparency in AI agents.",tint:"#f5b7c8"},
// {g:"r",k:"reviewer",img:"assets/img/tiles/reviewer.jpg",tag:"UX + AI",yr:"",t:"AI UX Reviewer",d:"Grounding LLM-based UX critique in research-derived design guidelines.",tint:"#b9a6f5"},
{g:"p",k:"inji",img:"assets/img/tiles/inji.png",tag:"Digital Identity",yr:"",t:"MOSIP Inji",d:"Designing for secure, user-centric credential sharing experience.",tint:"#b9a6f5"},
{g:"p",k:"beach",img:"assets/img/tiles/beach.png",tag:"Public Safety",yr:"",t:"Beach Camp",d:"An AR beach safety experience for Surf Life Saving Australia to prevent drowning deaths on Australian beaches.",tint:"#f7d98b"},
{g:"p",k:"tin",img:"assets/img/tiles/tin.png",tag:"Design & Culture",yr:"",t:"Tin Sheds Gallery Quest",d:"An interactive product to increase archival relevancy of the Tin Shed Gallery.",tint:"#f5b7c8"}];
const tiles={r:document.getElementById('tiles-r'),p:document.getElementById('tiles-p')};
T.forEach(x=>{
 const a=document.createElement('a');a.className='tile rv';a.href=P[x.k];a.style.setProperty('--tint',x.tint);
 const hd=document.createElement('div');hd.className='th2';
 const tg=document.createElement('span');tg.className='tg';tg.textContent=x.tag;hd.append(tg);
 if(x.yr){const y=document.createElement('span');y.className='yr';y.textContent=x.yr;hd.append(y)}
 const art=document.createElement('div');art.className='art';
 art.innerHTML='<svg viewBox="0 0 260 132" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+ART[x.k]+'</svg>';
 if(x.img){const im=document.createElement('img');im.src=x.img;im.alt='';im.loading='lazy';im.onerror=()=>im.remove();art.append(im)}
 const tb=document.createElement('div');tb.className='tb';
 const tx=document.createElement('div');const h=document.createElement('h3');h.textContent=x.t;const p=document.createElement('p');p.textContent=x.d;tx.append(h,p);
 const go=document.createElement('span');go.className='go';go.textContent='\u2197';
 tb.append(tx,go);a.append(hd,art,tb);tiles[x.g].append(a)});

// ── Layout + scroll-driven timeline ──
let pts=[],len=0,maxX=0,H=0;
function layout(){
 H=sc.querySelector('.stage').clientHeight;
 const bw=L0+W.length*SP+120;board.style.width=bw+'px';
 svg.setAttribute('width',bw);svg.setAttribute('height',H);
 pts=[[40,H*.45],...els.map(f=>[f.offsetLeft+125,f.offsetTop+75])];
 let d='M'+pts[0];
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],mx=(a[0]+b[0])/2;d+=` C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`}
 path.setAttribute('d',d);len=path.getTotalLength();
 path.style.strokeDasharray='6 7';
 maxX=Math.max(0,bw-innerWidth);posDots();upd()}
let tick=false;
function upd(){tick=false;
 const r=sc.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(sc.offsetHeight-innerHeight)));
 const x=p*maxX;board.style.transform=`translate3d(${-x}px,0,0)`;
 const pt=path.getPointAtLength(len*Math.min(1,p*1.0));
 cur.style.transform=`translate3d(${pt.x-x}px,${pt.y}px,0)`;
 pg.style.width=(p*100)+'%';
 let act=-1;els.forEach((f,i)=>{const sx=f.offsetLeft-x;const on=sx<innerWidth*.82&&sx>-300;f.classList.toggle('on',on);if(!on&&els[sel]===f)closePop();const vd=f.querySelector('video');if(vd){if(on){if(!vd.src)vd.src=vd.dataset.src;vd.play().catch(()=>{})}else vd.pause()}if(sx<innerWidth*.5)act=i});
 mks.forEach((m,i)=>{m.classList.toggle('on',i<=act);m.classList.toggle('cur',i===act)})}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
addEventListener('resize',layout);layout();

// Reveal-on-scroll for tiles and about cards (fires once)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

// ── Connect: orange "You" cursor drifting at random (no button interaction) ──
(function(){
 const sec=document.getElementById('contact'),cc=document.getElementById('cn-cur');
 if(!sec||!cc)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sleep=ms=>new Promise(r=>setTimeout(r,ms));
 let tok=0;
 const place=(x,y)=>{cc.style.transform='translate('+x+'px,'+y+'px)'};
 const rnd=()=>[24+Math.random()*Math.max(1,sec.clientWidth-110),24+Math.random()*Math.max(1,sec.clientHeight-70)];
 async function run(t){
  while(t===tok){
   const ms=1400+Math.random()*1800,p=rnd();
   cc.style.transitionDuration=ms+'ms';place(p[0],p[1]);
   await sleep(ms+Math.random()*900)}}
 function stop(){tok++;cc.classList.remove('on')}
 function start(){
  stop();
  const p=rnd();cc.style.transitionDuration='0ms';place(p[0],p[1]);
  if(reduce){cc.classList.add('on');return}
  const t=tok;requestAnimationFrame(()=>{cc.classList.add('on');run(t)})}
 new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start():stop()),{threshold:.3}).observe(sec);
})();

})();
