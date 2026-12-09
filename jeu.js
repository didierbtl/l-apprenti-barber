/* Design fêtes discret : annule le vert/rouge de Noël, garde guirlande + flocons */
(function(){const s=document.createElement("style");s.textContent=`html.noel.noel{--bg:#0b0b0c;--bg2:#111113;--card:#161618;--gold:#c8a96a;--gold2:#e6d2a4}
html.noel.noel:not(#_) header{background:rgba(11,11,12,.88)}
html.noel.noel:not(#_) .hero{background:radial-gradient(500px 420px at 50% 18%,rgba(200,169,106,.16),transparent 70%),#0b0b0c}
html.noel.noel:not(#_) footer{background:#060607}
html.noel.noel:not(#_) .btn:not(.o):not(.o2):not(.rm){background:linear-gradient(120deg,#b8955a,#ead7a9 50%,#b8955a);color:#12110f;box-shadow:none}
html.noel.noel:not(#_) .form .btn:not(.o):not(.o2):not(.rm){background:#12110f;color:#e6d2a4}
html.noel.noel:not(#_) .noel-lights{border-top:1px solid rgba(200,169,106,.35)}
html.noel.noel:not(#_) .noel-lights i:nth-child(4n+1){--c:#e6d2a4}
html.noel.noel:not(#_) .noel-lights i:nth-child(4n+2){--c:#f5f0e6}
html.noel.noel:not(#_) .noel-lights i:nth-child(4n+3){--c:#e0525f}
html.noel.noel:not(#_) .noel-lights i:nth-child(4n){--c:#c8a96a}
html.noel.noel:not(#_) .noel-wish{font-family:'Cormorant Garamond',Georgia,serif;font-size:22px;color:#e6d2a4}`;document.head.appendChild(s)})();
/* Jeu de la réduction - L'Apprenti Barber (chargé par index.html avec defer) */
(function(){const s=document.createElement("style");s.textContent=`
#jeu{margin-top:22px;padding:24px 16px;border:1px solid #c8a96a;background:#0b0b0c;color:#f5f0e6;text-align:center}
#jeu h3{font-family:'Cormorant Garamond',Georgia,serif;font-style:italic;font-weight:500;font-size:28px;color:#e6d2a4;margin:0 0 8px}
#jeu p{margin:0;font-size:14px;opacity:.85}
#jeu ul{list-style:none;margin:18px 0 4px;padding:0;text-align:left}
#jeu li{padding:9px 0;border-top:1px solid rgba(200,169,106,.35);font-size:13px;color:#aaa397}
#jeu li:last-child{border-bottom:1px solid rgba(200,169,106,.35)}
#jeu li b{color:#e6d2a4;font-weight:500}
#jeu .jb{margin-top:20px;border:1px solid #c8a96a;background:transparent;color:#e6d2a4;font:500 12px Jost,system-ui,sans-serif;letter-spacing:.22em;text-transform:uppercase;padding:14px 26px;cursor:pointer}
#jeu canvas{display:block;width:100%;max-width:360px;margin:0 auto;touch-action:none;border:1px solid rgba(200,169,106,.35)}
.gwin{color:var(--gold2);font-weight:600;margin:4px 0}
`;document.head.appendChild(s)})();

(function(){
const W=360,H=560,GR=30,TARGET=30,RAMP=15;
const g=id=>document.getElementById(id);
const eur=n=>Number(n).toFixed(2).replace(".00","").replace(".",",")+" €";
const CL=new Image();CL.src="data:image/png;base64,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";
let B=null;const msg=g("msg");
/* repère la réservation principale réussie */
const rpc0=sb.rpc.bind(sb);
sb.rpc=function(n,a){
  const q=rpc0(n,a);
  if(n!=="book"||String(a.p_service).startsWith("↳"))return q;
  return Promise.resolve(q).then(r=>{if(r&&r.data===true)B={d:a.p_date,t:a.p_time,tel:a.p_tel,price:a.p_price};return r});
};
const call=async(n,a)=>{try{const r=await sb.rpc(n,a);return r.data||{ok:false}}catch(e){return{ok:false}}};
const A=(b,x)=>Object.assign({p_date:b.d,p_time:b.t,p_tel:b.tel},x);
const box=()=>{let e=g("jeu");if(!e){e=document.createElement("div");e.id="jeu";msg.after(e)}return e};
const fin=(h,l,fn)=>{const e=box();e.innerHTML="<p>"+h+"</p>"+(l?'<button class="jb" id="jx">'+l+"</button>":"");if(l)g("jx").onclick=fn};
new MutationObserver(()=>{if(B&&!B.shown&&/confirmé/.test(msg.textContent)){B.shown=1;offer(B)}}).observe(msg,{childList:true,characterData:true,subtree:true});
async function offer(b){
    const r=await call("game_start",A(b,{p_dry:true}));if(!r.ok){console.warn("game_start refusé",r);return}
  const e=box();
  e.innerHTML="<h3>Gagnez "+eur(r.discount)+" de réduction</h3><p>Votre rendez-vous est confirmé. Jouez pour réduire votre total.</p><ul><li>Franchissez <b>"+TARGET+" tuyaux</b> en touchant l’écran</li><li><b>2 essais</b> maximum</li><li>Gagné : <b>−"+eur(r.discount)+"</b> sur votre total</li><li>Perdu : le prix reste le même</li><li>Jouable <b>10 minutes</b> après la réservation</li><li>Quitter la page en pleine partie : essai perdu</li></ul><button class=\"jb\" id=\"jgo\">Jouer</button>";
  g("jgo").onclick=()=>start(b);
  e.scrollIntoView({behavior:"smooth",block:"center"});
}
async function start(b){
  const r=await call("game_start",A(b,{p_dry:false}));
  if(!r.ok)return fin("Le jeu n’est plus disponible pour ce rendez-vous.");
  play(b,r.tries_left);
}
async function win(b){
  const r=await call("game_finish",A(b,{p_pipes:TARGET}));
  if(r.ok)fin("<h3>Gagné !</h3>Votre total passe de "+eur(b.price)+" à <b style='color:#e6d2a4'>"+eur(b.price-r.discount)+"</b>.");
  else fin("Victoire non validée. Votre prix reste inchangé.");
}
function lose(b,score,tl){
  if(tl>0)fin("<h3>Raté à "+score+"</h3>Il vous reste "+tl+" essai.","Réessayer",()=>start(b));
  else fin("<h3>Perdu</h3>Score : "+score+". Votre prix reste à "+eur(b.price)+".");
}
function play(b,tl){
  const e=box();e.innerHTML='<canvas id="jc" width="360" height="560"></canvas>';
  e.scrollIntoView({behavior:"smooth",block:"center"});
  const cv=g("jc"),cx=cv.getContext("2d");
  let P=[],made=0,score=0,by=250,vy=0,st=0,last=0,stop=false;
  const lvl=n=>Math.max(0,n-RAMP+1),sp=()=>2.7+.07*Math.max(0,score-RAMP+1);
  const spawn=x=>{made++;const l=lvl(made),gap=Math.max(122,135-.75*l),md=90+Math.min(110,l*8),pv=P.length?P[P.length-1].c:(H-GR)/2,lo=gap/2+40,hi=H-GR-gap/2-40;P.push({x,c:Math.min(hi,Math.max(lo,pv+(Math.random()*2-1)*md)),g:gap,ok:0})};
  spawn(W+60);
  const flap=()=>{if(!st)st=1;vy=-7};
  cv.onpointerdown=ev=>{ev.preventDefault();flap()};
  const key=ev=>{if(ev.code==="Space"){ev.preventDefault();flap()}};
  addEventListener("keydown",key);
  const end=fn=>{stop=true;removeEventListener("keydown",key);draw();fn()};
  function draw(){
    cx.fillStyle="#0b0b0c";cx.fillRect(0,0,W,H);cx.strokeStyle="#c8a96a";cx.lineWidth=1.5;
    P.forEach(p=>{const t=p.c-p.g/2,q=p.c+p.g/2;cx.fillStyle="#121110";cx.fillRect(p.x-26,-2,52,t+2);cx.strokeRect(p.x-26,-2,52,t+2);cx.fillRect(p.x-26,q,52,H-GR-q);cx.strokeRect(p.x-26,q,52,H-GR-q)});
    cx.beginPath();cx.moveTo(0,H-GR);cx.lineTo(W,H-GR);cx.stroke();
    cx.save();cx.translate(90,by);cx.rotate(Math.max(-.5,Math.min(1,vy/10)));
    cx.shadowColor="rgba(230,210,164,.35)";cx.shadowBlur=8;cx.drawImage(CL,-20,-9.7,40,19.4);cx.restore();
    cx.textAlign="center";cx.fillStyle="rgba(245,240,230,.9)";cx.font="italic 500 40px Georgia,serif";cx.fillText(score,W/2,70);
    if(!st){cx.font="12px system-ui";cx.fillStyle="#c8a96a";cx.fillText("TOUCHEZ POUR SAUTER",W/2,H/2+70)}
  }
  function frame(ts){
    if(stop)return;
    const k=Math.min(2,(ts-last)/16.667||1);last=ts;
    if(st){
      vy+=.42*k;by+=vy*k;P.forEach(p=>p.x-=sp()*k);
      if(P[P.length-1].x<W-Math.max(165,200-2*lvl(made)))spawn(W+10);
      P=P.filter(p=>p.x>-70);
      const r=9,rx=14;let over=false;
      for(const p of P){
        if(!p.ok&&p.x+26<90){p.ok=1;score++;if(score>=TARGET)return end(()=>win(b))}
        if(90+rx>p.x-26&&90-rx<p.x+26&&(by-r<p.c-p.g/2||by+r>p.c+p.g/2))over=true;
      }
      if(by+r>H-GR||by-r<0)over=true;
      if(over)return end(()=>lose(b,score,tl));
    }else by=250+Math.sin(ts/200)*6;
    draw();requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
/* Admin : affiche la réduction gagnée sur chaque rendez-vous */
const bks=g("bks");
if(bks)new MutationObserver(()=>{
  if(typeof ROWS==="undefined")return;
  bks.querySelectorAll(".bk").forEach(c=>{
    if(c.dataset.jg)return;const btn=c.querySelector("[data-done]");if(!btn)return;c.dataset.jg=1;
    const x=ROWS.find(r=>String(r.id)===btn.dataset.done),d=x&&Number(x.game_discount);
    if(d>0)c.firstElementChild.insertAdjacentHTML("beforeend",'<div class="gwin">🎮 Jeu gagné : −'+eur(d)+' → à payer '+eur(Math.max(0,val(x)-d))+'</div>');
  });
}).observe(bks,{childList:true});
})();
