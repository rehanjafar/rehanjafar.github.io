"use strict";
/* New figures. Contract: mount(host,{state,save,still}) → {set(partial), highlight(part)}.
   State is a plain object; the engine persists whatever save() receives.
   Drawing happens only in response to input or a short tween, never in an idle loop. */
(()=>{
const NS="http://www.w3.org/2000/svg";
const el=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p?.append(e);return e};
const at=(e,a)=>{for(const k in a)e.setAttribute(k,a[k])};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),near=(x,s)=>Math.round(x/s)*s,minus=s=>String(s).replace(/-/g,"−");
const num=(x,d=4)=>minus((Math.abs(x)<5*10**-(d+1)?0:x).toFixed(d)),short=x=>minus(+(+x).toFixed(3));
function onWidth(node,fn){let w=0;new ResizeObserver(es=>{const n=Math.round(es[0].contentRect.width);if(n&&n!==w){w=n;fn(w)}}).observe(node)}
function handle(svg,{label,move,key,value}){const g=el("g",{class:"handle",tabindex:0,role:"slider","aria-label":label},svg);el("circle",{class:"hit",r:22},g);el("circle",{class:"knob",r:8},g);
 g.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();g.focus({preventScroll:true});g.setPointerCapture(e.pointerId);const mv=v=>{const r=svg.getBoundingClientRect();move(v.clientX-r.left,v.clientY-r.top)};g.onpointermove=mv;g.onpointerup=g.onpointercancel=()=>{g.onpointermove=null}});
 g.addEventListener("keydown",e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){e.preventDefault();key(d[0],d[1],e.shiftKey?5:1)}});
 return{put(x,y){g.setAttribute("transform",`translate(${x} ${y})`)},say(v,lo,hi){at(g,{"aria-valuetext":v,...(lo!==undefined?{"aria-valuemin":lo,"aria-valuemax":hi,"aria-valuenow":value()}:{})})}}}
const seg=(name,label,opts)=>`<div class="seg" role="group" aria-label="${label}" data-seg="${name}">${opts.map(([v,t])=>`<button type="button" data-v="${v}">${t}</button>`).join("")}</div>`;
const press=(host,name,v)=>host.querySelectorAll(`[data-seg=${name}] button`).forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));
function tween(from,to,ms,still,fn){if(still.matches||from===to){fn(to);return()=>{}}let t0=0,raf=0;const step=t=>{t0||=t;const k=Math.min(1,(t-t0)/ms),e=1-(1-k)**3;fn(k<1?from+(to-from)*e:to);if(k<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step);return()=>cancelAnimationFrame(raf)}

/* ── MATH 138: Riemann sums ── */
const FN={
 square:{t:"x²",f:x=>x*x,F:x=>x**3/3,x:[-1,3],y:[-.9,9.4],ab:[0,2],ticks:1},
 sine:{t:"sin x",f:Math.sin,F:x=>-Math.cos(x),x:[-.6,6.8],y:[-1.25,1.25],ab:[0,3.14],ticks:1},
 exp:{t:"eˣ",f:Math.exp,F:Math.exp,x:[-1,3],y:[-2,20.6],ab:[0,2],ticks:1},
 line:{t:"x − 1",f:x=>x-1,F:x=>x*x/2-x,x:[-1,3],y:[-2.2,2.2],ab:[0,2],ticks:1},
 cubic:{t:"x³ − x",f:x=>x**3-x,F:x=>x**4/4-x*x/2,x:[-1.6,1.8],y:[-2.6,4.2],ab:[-1,1.5],ticks:1}};
const OFF={left:0,mid:.5,right:1};
function sumOf(fn,a,b,n,rule){const h=(b-a)/n;let s=0;for(let i=0;i<n;i++)s+=fn.f(a+(i+OFF[rule])*h);return s*h}
function riemann(host,{state,save,still}){
 const s={fn:"square",a:0,b:2,n:8,rule:"right",...state};if(!FN[s.fn])s.fn="square";if(!(s.rule in OFF))s.rule="right";
 host.innerHTML=`<div class="view"></div>
 <dl class="reads"><div><dt>Riemann sum</dt><dd data-r="sum"></dd></div><div><dt>Exact integral</dt><dd data-r="int"></dd></div><div><dt data-r="errl">Error</dt><dd data-r="err"></dd></div></dl>
 <p class="tell" data-r="tell" aria-live="polite"></p>
 <div class="knobs">
 <div class="knob-row"><label for="rm-n">Rectangles</label><input type="range" id="rm-n" min="1" max="100" step="1"><input type="number" id="rm-nn" min="1" max="100" aria-label="Number of rectangles"></div>
 <div class="knob-row" style="grid-template-columns:minmax(4.6rem,auto) 1fr"><span class="lbl">Height from</span>${seg("rule","Sample point",[["left","Left"],["mid","Midpoint"],["right","Right"]])}</div>
 <div class="knob-row pair"><label for="rm-a">From a =</label><input type="number" id="rm-a" step="0.1"><label for="rm-b">to b =</label><input type="number" id="rm-b" step="0.1"></div>
 <div class="knob-row" style="grid-template-columns:minmax(4.6rem,auto) 1fr auto"><label for="rm-f">Function</label><select id="rm-f">${Object.entries(FN).map(([k,v])=>`<option value="${k}">f(x) = ${v.t}</option>`).join("")}</select><button type="button" class="quiet" data-reset>Reset</button></div></div>
 <h4>How the error shrinks</h4><div class="err"></div><p class="tell" style="min-height:0">Both axes are logarithmic. A steeper line means each extra rectangle helps more.</p>`;
 const $=q=>host.querySelector(q),R=k=>$(`[data-r=${k}]`),view=$(".view"),svg=el("svg",{class:"canvas",role:"group","aria-label":"Curve with rectangles. Drag the two endpoints on the axis."},view);
 el("desc",{},svg);const defs=el("defs",{},svg),pat=el("pattern",{id:"neg",width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},defs);el("rect",{width:6,height:6,style:"fill:var(--fill-2)"},pat);el("line",{x1:0,y1:0,x2:0,y2:6,style:"stroke:var(--line);stroke-width:1.6"},pat);
 const gGrid=el("g",{},svg),gRect=el("g",{},svg),axis=el("line",{class:"axis"},svg),curve=el("path",{class:"curve"},svg),gDots=el("g",{},svg),gMark=el("g",{style:"pointer-events:none"},svg);
 let W=380,H=270,part=null,sel=null,stop=()=>{};const pad={l:26,r:10,t:10,b:30};
 const X=x=>{const[a,b]=FN[s.fn].x;return pad.l+(x-a)/(b-a)*(W-pad.l-pad.r)},Y=y=>{const[a,b]=FN[s.fn].y;return pad.t+(b-y)/(b-a)*(H-pad.t-pad.b)},iX=p=>{const[a,b]=FN[s.fn].x;return a+(p-pad.l)/(W-pad.l-pad.r)*(b-a)};
 const setA=v=>{s.a=clamp(near(v,.05),FN[s.fn].x[0],s.b-.1);draw(true)},setB=v=>{s.b=clamp(near(v,.05),s.a+.1,FN[s.fn].x[1]);draw(true)};
 const ha=handle(svg,{label:"Left endpoint a",move:x=>setA(iX(x)),key:(dx,dy,m)=>setA(s.a+(dx||dy)*.05*m),value:()=>s.a}),hb=handle(svg,{label:"Right endpoint b",move:x=>setB(iX(x)),key:(dx,dy,m)=>setB(s.b+(dx||dy)*.05*m),value:()=>s.b});
 const la=el("text",{class:"lab","text-anchor":"middle"},svg),lb=el("text",{class:"lab","text-anchor":"middle"},svg);la.textContent="a";lb.textContent="b";
 const rects=[],dots=[];
 function frame(){const fn=FN[s.fn];at(svg,{viewBox:`0 0 ${W} ${H}`,height:H});gGrid.replaceChildren();const[x0,x1]=fn.x,[y0,y1]=fn.y;
  for(let x=Math.ceil(x0);x<=x1;x++){el("line",{class:"grid",x1:X(x),x2:X(x),y1:pad.t,y2:H-pad.b},gGrid);const t=el("text",{x:X(x),y:H-8,"text-anchor":"middle"},gGrid);t.textContent=minus(x)}
  const span=y1-y0,st=span>15?5:span>7?2:1;for(let y=Math.ceil(y0/st)*st;y<=y1;y+=st){el("line",{class:"grid",x1:pad.l,x2:W-pad.r,y1:Y(y),y2:Y(y)},gGrid);if(y){const t=el("text",{x:pad.l-6,y:Y(y)+4,"text-anchor":"end"},gGrid);t.textContent=minus(y)}}
  at(axis,{x1:pad.l,x2:W-pad.r,y1:Y(0),y2:Y(0)});let d="";for(let i=0;i<=200;i++){const x=x0+(x1-x0)*i/200;d+=(i?"L":"M")+X(x).toFixed(1)+" "+Y(fn.f(x)).toFixed(1)}curve.setAttribute("d",d)}
 function draw(keep){const fn=FN[s.fn],n=Math.round(s.n),h=(s.b-s.a)/n;
  while(rects.length<n){const i=rects.length,r=el("rect",{class:"slice"},gRect);r.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){sel=i;marks()}});r.addEventListener("pointerdown",()=>{sel=i;marks()});rects.push(r)}
  rects.forEach((r,i)=>{if(i>=n){r.style.display="none";return}const y=fn.f(s.a+(i+OFF[s.rule])*h),t=Y(Math.max(0,y)),b=Y(Math.min(0,y));r.style.display="";at(r,{x:X(s.a+i*h),width:Math.max(.4,X(s.a+(i+1)*h)-X(s.a+i*h)),y:t,height:Math.max(.6,b-t),class:"slice"+(y<0?" neg":"")})});
  const show=n<=25?n:0;while(dots.length<show)dots.push(el("circle",{class:"sample",r:2.6,style:"pointer-events:none"},gDots));dots.forEach((c,i)=>{if(i>=show){c.style.display="none";return}const x=s.a+(i+OFF[s.rule])*h;c.style.display="";at(c,{cx:X(x),cy:Y(fn.f(x))})});
  const S=sumOf(fn,s.a,s.b,n,s.rule),I=fn.F(s.b)-fn.F(s.a),E=S-I;R("sum").textContent=num(S);R("int").textContent=num(I);R("err").textContent=num(Math.abs(E));R("errl").textContent=Math.abs(E)<5e-5?"Error":E>0?"Too big by":"Too small by";
  ha.put(X(s.a),Y(0));hb.put(X(s.b),Y(0));ha.say("a = "+short(s.a),fn.x[0],fn.x[1]);hb.say("b = "+short(s.b),fn.x[0],fn.x[1]);const ly=H-Y(0)<52?Y(0)-15:Y(0)+26;at(la,{x:X(s.a)-(ly<Y(0)?9:0),y:ly});at(lb,{x:X(s.b)+(ly<Y(0)?11:0),y:ly});
  svg.firstChild.textContent=`f(x) = ${fn.t} from ${short(s.a)} to ${short(s.b)} with ${n} rectangles.`;
  for(const[q,v]of[["#rm-n",n],["#rm-nn",n],["#rm-a",+s.a.toFixed(2)],["#rm-b",+s.b.toFixed(2)],["#rm-f",s.fn]]){const e=$(q);if(document.activeElement!==e||e.type==="range")e.value=v}press(host,"rule",s.rule);marks();error();if(keep)save({...s,n})}
 function marks(){const fn=FN[s.fn],n=Math.round(s.n),h=(s.b-s.a)/n;gMark.replaceChildren();rects.forEach(r=>r.classList.remove("on"));let i=sel!==null&&sel<n?sel:null;if(part&&i===null)i=Math.min(n-1,Math.floor(n*.72));
  const T=R("tell");if(part==="sum"){rects.slice(0,n).forEach(r=>r.classList.add("on"));T.innerHTML=`<b>Σ</b> adds all ${n} signed areas.`;return}
  if(i===null){T.innerHTML=n>25?"Touch a rectangle to read its term.":"Touch a rectangle to read its term. Drag <b>a</b> and <b>b</b> along the axis.";return}
  const x=s.a+(i+OFF[s.rule])*h,y=fn.f(x);rects[i].classList.add("on");const L=X(s.a+i*h),Rr=X(s.a+(i+1)*h),dir=y<0?-1:1;
  if(part!=="width")el("path",{class:"dim",d:`M${L-5} ${Y(y)}h-6V${Y(0)}h6`},gMark);if(part!=="height")el("path",{class:"dim",d:`M${L} ${Y(0)+5*dir}v${6*dir}H${Rr}v${-6*dir}`},gMark);
  T.innerHTML=part==="height"?`<b>Height</b> of rectangle ${i+1}: f(${short(x)}) = ${short(y)}`:part==="width"?`<b>Width</b> of every rectangle: (${short(s.b)} − ${short(s.a)}) ÷ ${n} = ${short(h)}`:`Rectangle ${i+1}: height f(${short(x)}) = ${short(y)}, width ${short(h)}, signed area <b>${num(y*h)}</b>`}
 // error plot
 const ev=$(".err"),es=el("svg",{class:"canvas",role:"img","aria-label":"Error against number of rectangles for the three sampling rules, log scales"},ev),eg=el("g",{},es);let ew=380;
 function error(){const fn=FN[s.fn],I=fn.F(s.b)-fn.F(s.a),h=132,l=26,r=66,x=n=>l+Math.log(n)/Math.log(100)*(ew-l-r),lo=-4.6,hi=1.4,y=e=>8+(hi-clamp(Math.log10(Math.max(e,1e-12)),lo,hi))/(hi-lo)*(h-26);at(es,{viewBox:`0 0 ${ew} ${h}`,height:h});eg.replaceChildren();
  for(const n of[1,10,100]){el("line",{class:"grid",x1:x(n),x2:x(n),y1:6,y2:h-18},eg);const t=el("text",{x:x(n),y:h-4,"text-anchor":"middle"},eg);t.textContent=n}
  const ends=[];for(const rule of["left","mid","right"]){let d="";for(const n of[1,2,3,4,5,6,8,10,13,17,22,30,40,55,75,100])d+=(d?"L":"M")+x(n).toFixed(1)+" "+y(Math.abs(sumOf(fn,s.a,s.b,n,rule)-I)).toFixed(1);const on=rule===s.rule;el("path",{d,style:`fill:none;stroke:${on?"var(--ink)":"var(--rule-strong)"};stroke-width:${on?2.2:1.4}${rule==="right"&&!on?";stroke-dasharray:5 4":""}`},eg);ends.push([rule,y(Math.abs(sumOf(fn,s.a,s.b,100,rule)-I)),on])}
  ends.sort((a,b)=>a[1]-b[1]);let last=-99;for(const[rule,yy,on]of ends){const ty=Math.max(yy+4,last+14);last=ty;const t=el("text",{x:x(100)+8,y:Math.min(ty,h-2),style:on?"fill:var(--ink);font-weight:600":""},eg);t.textContent={left:"Left",mid:"Midpoint",right:"Right"}[rule]}
  const n=Math.round(s.n);el("circle",{cx:x(n),cy:y(Math.abs(sumOf(fn,s.a,s.b,n,s.rule)-I)),r:5,style:"fill:var(--move)"},eg)}
 $("#rm-n").oninput=e=>{stop();s.n=+e.target.value;draw(true)};$("#rm-nn").oninput=e=>{const v=Math.round(+e.target.value);if(v>=1&&v<=100){stop();s.n=v;draw(true)}};
 for(const[q,k,f]of[["#rm-a","a",setA],["#rm-b","b",setB]]){$(q).oninput=e=>{const v=parseFloat(e.target.value),[lo,hi]=FN[s.fn].x;if(Number.isFinite(v)&&v>=lo&&v<=hi&&(k==="a"?v<s.b-.05:v>s.a+.05)){s[k]=v;draw(true)}};$(q).onchange=e=>{const v=parseFloat(e.target.value);if(Number.isFinite(v))f(v);e.target.value=+s[k].toFixed(2)}}
 $("#rm-nn").onchange=()=>{$("#rm-nn").value=Math.round(s.n)};
 $("#rm-f").onchange=e=>{s.fn=e.target.value;[s.a,s.b]=FN[s.fn].ab;sel=null;frame();draw(true)};
 $("[data-seg=rule]").onclick=e=>{const b=e.target.closest("button");if(b){s.rule=b.dataset.v;draw(true)}};
 $("[data-reset]").onclick=()=>{sel=null;api.set({fn:"square",a:0,b:2,n:8,rule:"right"})};
 svg.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"){sel=null;marks()}});
 onWidth(view,w=>{W=w;ew=w;H=matchMedia("(max-width:859px)").matches?clamp(w*.5,180,260):clamp(w*.72,230,340);frame();draw()});
 frame();draw();
 const api={set(p){stop();const n0=s.n,{n,...rest}=p;if(rest.fn&&rest.fn!==s.fn){s.fn=rest.fn}Object.assign(s,rest);const[lo,hi]=FN[s.fn].x;s.a=clamp(s.a,lo,hi-.1);s.b=clamp(s.b,s.a+.1,hi);frame();if(n===undefined){draw(true);return}stop=tween(n0,n,650,still,v=>{s.n=v;draw(v===n)})},highlight(p){part=p;sel=null;marks()}};
 return api}

/* ── MATH 136: a matrix you can hold ── */
const PRE={identity:[1,0,0,1],rotate:[0,1,-1,0],shear:[1,0,1,1],scale:[2,0,0,.5],reflect:[0,1,1,0],flatten:[1,.5,2,1]};
// The matrix boxes display canonical finite decimal entries. Evaluate those
// decimals exactly (including exponent notation) so a small nonzero determinant
// or a floating-product cancellation cannot be mislabeled as singular.
function decimal(v){const[m,e="0"]=String(v).split("e"),[whole,fraction=""]=m.split(".");return{n:BigInt(whole+fraction),e:Number(e)-fraction.length}}
function matrixExact(s){
 const values=["p","q","r","t","x","y"].map(k=>decimal(s[k])),power=Math.min(...values.map(v=>v.e));
 const [P,Q,R,T,X,Y]=values.map(v=>v.n*10n**BigInt(v.e-power));
 return{det:P*T-Q*R,norm2:P*P+Q*Q+R*R+T*T,ax:P*X+R*Y,ay:Q*X+T*Y,power:2*power};
}
const absBig=n=>n<0n?-n:n;
function exactDisplay(n,power){
 if(n===0n)return "0";
 const sign=n<0n?"−":"";
 let digits=String(absBig(n));const zeros=digits.match(/0+$/)?.[0].length||0;
 if(zeros){digits=digits.slice(0,-zeros);power+=zeros}
 const at=digits.length+power,e=at-1;
 if(digits.length<=9&&e>=-5&&e<=5){
  return sign+(at<=0?"0."+"0".repeat(-at)+digits:at>=digits.length?digits+"0".repeat(at-digits.length):digits.slice(0,at)+"."+digits.slice(at));
 }
 // Keep a readable number without ever rounding a nonzero determinant to 0.
 // The approximate marker distinguishes a shortened display from exact decimals.
 const compact=digits.slice(0,7),sup="⁰¹²³⁴⁵⁶⁷⁸⁹";
 return(digits.length>7?"≈ ":"")+sign+compact[0]+(compact.length>1?"."+compact.slice(1):"")+" × 10"+String(e).replace(/[-0-9]/g,c=>c==="-"?"⁻":sup[+c]);
}
const matrixValue=v=>minus(String(v));
function matrix(host,{state,save,still}){
 const s={p:2.5,q:0,r:1,t:2,x:-1,y:1}; // columns (p,q) and (r,t); input (x,y)
 for(const k of Object.keys(s))if(Number.isFinite(state?.[k])&&Math.abs(state[k])<=9)s[k]=state[k];
 host.innerHTML=`<div class="view"></div><div class="knob-row" style="grid-template-columns:auto auto 1fr;margin-top:10px;gap:16px"><span class="lbl">A =</span><div class="matrix" style="grid-template-columns:4.4rem 4.4rem;gap:5px;padding:5px 11px">${[["p","row 1, column 1"],["r","row 1, column 2"],["q","row 2, column 1"],["t","row 2, column 2"]].map(([k,l])=>`<input type="number" step="0.1" data-k="${k}" aria-label="Entry ${l}">`).join("")}</div><dl style="margin:0"><dt class="lbl" style="font-size:.8125rem">Determinant</dt><dd data-r="det" style="font:600 1.3125rem/1.3 var(--read)"></dd></dl></div>
 <p class="tell" data-r="tell" aria-live="polite" style="margin-top:10px"></p><h4>Start from</h4><div class="acts" style="margin-top:4px">${[["identity","Identity"],["rotate","Quarter turn"],["shear","Shear"],["scale","Stretch"],["reflect","Reflection"],["flatten","Flatten"]].map(([k,t])=>`<button type="button" class="quiet" data-p="${k}">${t}</button>`).join("")}</div>`;
 const $=q=>host.querySelector(q),view=$(".view"),svg=el("svg",{class:"canvas",role:"group","aria-label":"Plane transformed by the matrix. Drag the arrow tips."},view);const defs=el("defs",{},svg);for(const[i,c]of[["ink","--ink"],["line","--line"],["move","--move"]]){const m=el("marker",{id:"mx-"+i,viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:7,markerHeight:7,orient:"auto-start-reverse"},defs);el("path",{d:"M0 0L8 4L0 8Z",style:`fill:var(${c})`},m)}
 const clip=el("clipPath",{id:"mx-clip"},defs),cr=el("rect",{},clip),gG=el("g",{"clip-path":"url(#mx-clip)"},svg),gT=el("g",{"clip-path":"url(#mx-clip)"},svg),sq=el("path",{style:"fill:var(--fill);fill-opacity:.75;stroke:var(--line);stroke-width:1.2","clip-path":"url(#mx-clip)"},svg),arr=(c,w=2.4,d="")=>el("line",{style:`stroke:var(--${c});stroke-width:${w};${d}`,"marker-end":`url(#mx-${c})`},svg);
 const vx=arr("line",1.8,"stroke-dasharray:5 4"),ax=arr("move",2.6),c1=arr("ink"),c2=arr("ink"),tx=["Ae₁","Ae₂","x","Ax"].map(t=>{const e=el("text",{class:"lab"},svg);e.textContent=t;return e});
 let W=380;const U=()=>W/9,X=x=>W/2+x*U(),Y=y=>W*.42-y*U(),inv=(px,py)=>[near((px-W/2)/U(),.1),near((W*.42-py)/U(),.1)],lim=(v,m)=>clamp(+v.toFixed(2),-m,m);
 const mk=(label,a,b)=>handle(svg,{label,move:(x,y)=>{const v=inv(x,y);s[a]=lim(v[0],4.2);s[b]=lim(v[1],3.5);draw(true)},key:(dx,dy,m)=>{s[a]=lim(s[a]+dx*.1*m,4.2);s[b]=lim(s[b]+dy*.1*m,3.5);draw(true)},value:()=>s[a]});
 const hx=mk("Input vector x","x","y"),h1=mk("First column, image of e1","p","q"),h2=mk("Second column, image of e2","r","t");
 function base(){const H=W*.84;at(svg,{viewBox:`0 0 ${W} ${H}`,height:H});at(cr,{width:W,height:H});gG.replaceChildren();for(let i=-5;i<=5;i++){el("line",{class:i?"grid":"axis",x1:X(i),x2:X(i),y1:0,y2:H},gG);el("line",{class:i?"grid":"axis",x1:0,x2:W,y1:Y(i),y2:Y(i)},gG)}}
 const line=(l,x,y)=>at(l,{x1:X(0),y1:Y(0),x2:X(x),y2:Y(y),visibility:Math.hypot(x,y)<.05?"hidden":"visible"});
 function draw(keep){const{p,q,r,t,x,y}=s,mx=p*x+r*y,my=q*x+t*y;gT.replaceChildren();const st="stroke:var(--line);stroke-width:.9;opacity:.45";for(let i=-6;i<=6;i++){el("line",{x1:X(i*p-9*r),y1:Y(i*q-9*t),x2:X(i*p+9*r),y2:Y(i*q+9*t),style:st},gT);el("line",{x1:X(i*r-9*p),y1:Y(i*t-9*q),x2:X(i*r+9*p),y2:Y(i*t+9*q),style:st},gT)}
  at(sq,{d:`M${X(0)} ${Y(0)}L${X(p)} ${Y(q)}L${X(p+r)} ${Y(q+t)}L${X(r)} ${Y(t)}Z`});line(c1,p,q);line(c2,r,t);line(vx,x,y);line(ax,mx,my);h1.put(X(p),Y(q));h2.put(X(r),Y(t));hx.put(X(x),Y(y));h1.say(`(${matrixValue(p)}, ${matrixValue(q)})`);h2.say(`(${matrixValue(r)}, ${matrixValue(t)})`);hx.say(`(${matrixValue(x)}, ${matrixValue(y)})`);
  [[p,q],[r,t],[x,y],[mx,my]].forEach(([a,b],i)=>at(tx[i],{x:clamp(X(a)+12,4,W-34),y:clamp(Y(b)-10-(i===3?6:0),16,W*.84-6)}));
  host.querySelectorAll("[data-k]").forEach(e=>{if(document.activeElement!==e)e.value=String(s[e.dataset.k])});
  const d=matrixExact(s),a=absBig(d.det),area=exactDisplay(a,d.power),nearSingular=a>0n&&100n*a<d.norm2;
  $("[data-r=det]").textContent=exactDisplay(d.det,d.power);
  // Exact zero alone determines dependence. The scale-invariant ratio of
  // area to sum of squared entries indicates a *numerical* warning, not rank.
  const status=d.det===0n?"The displayed decimal entries give <b>det A = 0</b>. The plane collapses to a line or point: the columns are dependent, and different inputs can share an output.":
   `The image of the unit square has area <b>${area}</b>${d.det<0n?" and its orientation is reversed":""}. The columns are independent because det A ≠ 0.${nearSingular?" <b>Nearly singular numerically:</b> the area is less than 1% of the sum of squared entries. The plot can look flat, but the matrix is still invertible.":""}`;
  $("[data-r=tell]").innerHTML=`${status}<br><i>A</i><b>x</b> = ${matrixValue(x)}(${matrixValue(p)}, ${matrixValue(q)}) + ${matrixValue(y)}(${matrixValue(r)}, ${matrixValue(t)}) = <b>(${exactDisplay(d.ax,d.power)}, ${exactDisplay(d.ay,d.power)})</b>`;if(keep)save(s)}
 let stop=()=>{};const api={set(o){stop();const f={...s};stop=tween(0,1,520,still,k=>{for(const i in o)if(Object.hasOwn(f,i)&&Number.isFinite(o[i])&&Math.abs(o[i])<=9)s[i]=k===1?o[i]:f[i]+(o[i]-f[i])*k;draw(k===1)})}};
 host.addEventListener("input",e=>{const k=e.target.dataset.k,v=parseFloat(e.target.value);if(k&&Number.isFinite(v)&&Math.abs(v)<=9){s[k]=v;draw(true)}});host.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){const[p,q,r,t]=PRE[b.dataset.p];api.set({p,q,r,t,...(s.x||s.y?{}:{x:-1,y:1})})}});
 onWidth(view,w=>{W=w;base();draw()});base();draw();return api}

/* ── CS 136: what memory looks like, line by line ── */
const PROG={
 swap:{t:"Swap through pointers",code:["void swap(int *a, int *b) {","    int tmp = *a;","    *a = *b;","    *b = tmp;","}","","int main(void) {","    int x = 4, y = 9;","    int *p = &x;","    swap(p, &y);","    return 0;","}"],steps:[
  [7,[["main",["x 4!","y 9!"]]],[],"Two ints now live in <b>main</b>’s frame."],
  [8,[["main",["x 4","y 9","p >x!"]]],[],"<b>p</b> holds the address of <b>x</b>, not the number 4."],
  [9,[["main",["x 4","y 9","p >x"]],["swap",["a >x!","b >y!","tmp ?"]]],[],"The call copies two addresses into a new frame. <b>a</b> is a separate object from <b>p</b>, but both point at <b>x</b>."],
  [1,[["main",["x 4","y 9","p >x"]],["swap",["a >x","b >y","tmp 4!"]]],[],"<b>*a</b> follows the arrow to <b>x</b> and reads 4."],
  [2,[["main",["x 9!","y 9","p >x"]],["swap",["a >x","b >y","tmp 4"]]],[],"Writing through <b>*a</b> changes <b>x</b> itself, in the caller’s frame."],
  [3,[["main",["x 9","y 4!","p >x"]],["swap",["a >x","b >y","tmp 4"]]],[],"The saved 4 goes into <b>y</b>. Without <b>tmp</b> it would be lost."],
  [10,[["main",["x 9","y 4","p >x"]]],[],"<b>swap</b>’s frame is gone. The change stays, because it was made in <b>main</b>."]]},
 heap:{t:"Allocate, share, free",code:["int *box(int v) {","    int *q = malloc(sizeof(int));","    if (q == NULL) return NULL;","    *q = v;","    return q;","}","","int main(void) {","    int *h = box(7);","    if (h == NULL) return 1;","    int *k = h;","    free(h);","    h = NULL;","    return 0;","}"],steps:[
  [8,[["main",["h ?"]],["box",["v 7!","q ?"]]],[],"<b>h</b> has no value until <b>box</b> returns."],
  [1,[["main",["h ?"]],["box",["v 7","q >m!"]]],["m ?"],"<b>malloc</b> reserves space on the heap and returns its address. The contents are not set yet."],
  [2,[["main",["h ?"]],["box",["v 7","q >m"]]],["m ?"],"The pointer is non-null, so the function continues on the successful allocation path."],
  [3,[["main",["h ?"]],["box",["v 7","q >m"]]],["m 7!"],"The check passed, so it is safe to write through <b>q</b>."],
  [8,[["main",["h >m!"]]],["m 7"],"<b>box</b>’s frame is gone, but the heap block outlives it. <b>h</b> is now the way to reach it."],
  [9,[["main",["h >m"]]],["m 7"],"The caller checks for NULL before sharing the pointer; this successful model path continues."],
  [10,[["main",["h >m","k >m!"]]],["m 7"],"Two pointers, one block. This is <b>aliasing</b>."],
  [11,[["main",["h invalid~","k invalid~"]]],["m freed~"],"The allocation’s lifetime ends. Both pointer values become indeterminate in C11. The model labels them invalid, not readable numeric addresses. Do not evaluate or dereference either."],
  [12,[["main",["h NULL!","k invalid~"]]],["m freed~"],"Assigning NULL to <b>h</b> does not read its old value. <b>k</b> remains invalid; clearing one pointer never repairs another."]]},
 fail:{t:"Allocation fails",code:["int *box(int v) {","    int *q = malloc(sizeof(int));","    if (q == NULL) return NULL;","    *q = v;","    return q;","}","","int main(void) {","    int *h = box(7);","    if (h == NULL) return 1;","    int *k = h;","    free(h);","    h = NULL;","    return 0;","}"],steps:[
 [8,[["main",["h ?"]],["box",["v 7!","q ?"]]],[],"Call box; h has not been initialized yet."],
 [1,[["main",["h ?"]],["box",["v 7","q NULL!"]]],[],"In this simulated failure path malloc returns NULL. No heap object exists."],
 [2,[["main",["h NULL!"]]],[],"The null check returns NULL without ever dereferencing q. The box frame ends."],
 [9,[["main",["h NULL"]]],[],"The caller detects the failure and returns 1 before borrowing an alias or freeing storage. There was no allocated block to release."]]}};
function memory(host,{state,save}){const s={prog:"swap",i:0,...state};if(!PROG[s.prog])s.prog="swap";
 host.innerHTML=`<div class="trace"><p class="lbl">Conceptual C memory model: boxes and arrows are illustrative, not real addresses. The allocation programs omit the stdlib.h include for display; the failure is simulated.</p>${seg("prog","Program",Object.entries(PROG).map(([k,v])=>[k,v.t]))}<pre tabindex="0" style="margin-top:10px"></pre><p class="tell" aria-live="polite" style="margin-top:10px;min-height:4.4em"></p><div class="acts" style="margin:0"><button type="button" class="quiet" data-b="-1">Back</button><button type="button" class="quiet main" data-b="1">Run next line</button><button type="button" class="quiet" data-b="0">Start over</button></div><div class="mem"></div></div>`;
 const $=q=>host.querySelector(q),mem=$(".mem");
 const cell=(d,dead)=>{const m=d.match(/^(\S+) (.*?)([!~]?)$/),ptr=m[2].startsWith(">");return`<div class="cell-m ${m[3]==="!"?"hot":m[3]==="~"?"dead":""}" data-id="${m[1]}"><span>${dead?"":m[1]}</span><span ${ptr?`data-to="${m[2].slice(1)}" aria-label="points to ${m[2].slice(1)==="m"?"the heap block":m[2].slice(1)}"`:""}>${ptr?"&nbsp;":m[2]}</span></div>`};
 function wires(){mem.querySelector("svg")?.remove();const o=mem.getBoundingClientRect();if(!o.width)return;const v=el("svg",{"aria-hidden":"true"},mem),d=el("defs",{},v);for(const[k,c]of[["a","--line"],["b","--move"]]){const m=el("marker",{id:"mw-"+k,viewBox:"0 0 8 8",refX:7,refY:4,markerWidth:7,markerHeight:7,orient:"auto"},d);el("path",{d:"M0 0L8 4L0 8Z",style:`fill:var(${c});stroke:none`},m)}
  mem.querySelectorAll("[data-to]").forEach((f,i)=>{const t=mem.querySelector(`[data-id="${f.dataset.to}"]>span:last-child`);if(!t)return;const a=f.getBoundingClientRect(),b=t.getBoundingClientRect(),hot=f.closest(".hot"),x1=a.right-o.left-12,y1=a.top-o.top+a.height/2,heap=b.left>a.right;const x2=heap?b.left-o.left-1:b.right-o.left+1,y2=b.top-o.top+b.height/2+(heap?0:(i-1)*4),k=heap?30:16+i*9;el("circle",{cx:x1,cy:y1,r:3,style:`fill:var(${hot?"--move":"--line"})`},v);el("path",{d:heap?`M${x1} ${y1}C${x1+k} ${y1} ${x2-k} ${y2} ${x2} ${y2}`:`M${x1} ${y1}H${x2+k-8}Q${x2+k} ${y1} ${x2+k} ${y1-8}V${y2+8}Q${x2+k} ${y2} ${x2+k-8} ${y2}H${x2}`,class:hot?"hot":"","marker-end":`url(#mw-${hot?"b":"a"})`},v)})}
 function draw(keep){const P=PROG[s.prog];s.i=clamp(s.i,0,P.steps.length-1);const[ln,frames,heap,why]=P.steps[s.i];press(host,"prog",s.prog);$("pre").innerHTML=P.code.map((c,i)=>`<span class="${i===ln?"now":""}">${c.replace(/&/g,"&amp;").replace(/</g,"&lt;")||" "}</span>`).join("");$(".tell").innerHTML=why;
  mem.innerHTML=`<div><h4>Stack</h4>${frames.map(([n,c],i)=>`<div class="mem-frame ${i===frames.length-1?"live":""}"><b>${n}</b>${c.map(x=>cell(x)).join("")}</div>`).join("")}</div><div style="padding-left:34px"><h4>Heap</h4>${heap.length?heap.map(x=>cell(x,true)).join(""):'<span class="lbl" style="font-weight:400">Empty</span>'}</div>`;wires();$("[data-b='-1']").disabled=!s.i;$("[data-b='1']").disabled=s.i===P.steps.length-1;if(keep)save(s)}
 host.addEventListener("click",e=>{const p=e.target.closest("[data-seg] button"),b=e.target.closest("[data-b]");if(p){s.prog=p.dataset.v;s.i=0;draw(true)}else if(b){s.i=b.dataset.b==="0"?0:s.i+ +b.dataset.b;draw(true)}});
 onWidth(mem,wires);draw();return{set(o){Object.assign(s,o);draw(true)}}}

/* ── STAT 230: area under a normal curve ── */
// Positive weights avoid cancellation in very small Gaussian tail and interval areas.
// 16-point Gauss–Legendre quadrature, on short subintervals. The controls give |z| ≤ 24.
const GN=[.09501250983763744,.2816035507792589,.4580167776572274,.6178762444026438,.755404408355003,.8656312023878318,.9445750230732326,.9894009349916499],
      GW=[.1894506104550685,.1826034150449236,.16915651939500254,.14959598881657673,.12462897125553387,.09515851168249279,.06225352393864789,.027152459411754095];
function normalQuad(f,a,b){const h=(b-a)/2,c=a+h;let total=0;for(let i=0;i<GN.length;i++){const d=h*GN[i];total+=GW[i]*(f(c-d)+f(c+d))}return h*total}
const normalPDF=z=>Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
function normalSF(z){
 if(!Number.isFinite(z)||Math.abs(z)>24)return NaN;
 if(z<0)return 1-normalSF(-z);
 if(z===0)return .5;
 // Q(z)=φ(z)/(1+z) ∫ exp[-z*u/(1+z)-u²/(2*(1+z)²)] du.
 // With |z| ≤ 24 the omitted kernel integral from u=50 to infinity is < e^-50.
 const w=1+z,f=u=>Math.exp(-z*u/w-u*u/(2*w*w)),cuts=[0,1,2,4,8,16,32,50];
 let integral=0;for(let i=0;i<cuts.length-1;i++)integral+=normalQuad(f,cuts[i],cuts[i+1]);
 return normalPDF(z)*integral/w;
}
const normalCDF=z=>normalSF(-z);
function normalBetween(a,b){
 // This interactive model is deliberately bounded by its documented controls:
 // raw endpoints ±10, means ±2, standard deviations at least 0.5 ⇒ |z| ≤ 24.
 // Reject invalid/out-of-range inputs rather than enter an unbounded loop.
 if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a)>24||Math.abs(b)>24)return NaN;
 if(b<=a)return 0;
 // Integrate the interval directly instead of differencing nearly identical CDF values.
 const pieces=Math.ceil(b-a);let area=0;
 for(let i=0;i<pieces;i++)area+=normalQuad(normalPDF,a+(b-a)*i/pieces,a+(b-a)*(i+1)/pieces);
 return Math.min(1,area); // only protects rounding above the exact upper bound
}
function normalRead(p,other=1-p){
 if(p>0&&p<.00005)return p.toExponential(2);
 if(other>0&&other<.00005&&p>.99995)return ">0.9999";
 return p.toFixed(4);
}
function normalState(state){
 // Only accept finite values inside the native control ranges. Work on a
 // new object: invalid persisted preferences remain untouched until an action.
 const s={m:0,sd:1,a:-1,b:1,tail:false};
 for(const [k,lo,hi] of [["m",-2,2],["sd",.5,2],["a",-10,10],["b",-10,10]]){
  const v=state?.[k];if(Number.isFinite(v)&&v>=lo&&v<=hi)s[k]=v;
 }
 if(typeof state?.tail==="boolean")s.tail=state.tail;
 if(s.a>s.b){if(s.tail)s.b=s.a;else{s.a=-1;s.b=1}}
 return s;
}
function normal(host,{state,save,still}){const s=normalState(state);
 host.innerHTML=`<div class="view"></div><dl class="reads"><div><dt data-r="prob-label">P(a &lt; X ≤ b)</dt><dd data-r="p"></dd></div><div><dt>z at a (rounded)</dt><dd data-r="za"></dd></div><div><dt>z at b (rounded)</dt><dd data-r="zb"></dd></div></dl><p class="tell" data-r="tell" aria-live="polite"></p>
 <div class="knobs"><div class="knob-row"><label for="nm-m">Mean μ</label><input type="range" id="nm-m" min="-2" max="2" step="0.1"><output data-r="m"></output></div><div class="knob-row"><label for="nm-s">Std dev σ</label><input type="range" id="nm-s" min="0.5" max="2" step="0.05"><output data-r="sd"></output></div><div class="knob-row pair"><label for="nm-a">a =</label><input type="number" id="nm-a" step="0.1"><label for="nm-b">b =</label><input type="number" id="nm-b" step="0.1"></div></div>
 <h4>Intervals worth knowing</h4><div class="acts" style="margin-top:4px">${[1,2,3].map(k=>`<button type="button" class="quiet" data-k="${k}">μ ± ${k>1?k:""}σ</button>`).join("")}<button type="button" class="quiet" data-k="1.96">Middle 95%</button><button type="button" class="quiet" data-k="tail" aria-pressed="false">Right tail</button></div>`;
 const $=q=>host.querySelector(q),R=k=>$(`[data-r=${k}]`),view=$(".view"),svg=el("svg",{class:"canvas",role:"group","aria-label":"Normal density with a shaded interval. Drag a and b."},view),g=el("g",{},svg),area=el("path",{class:"slice"},svg),cv=el("path",{class:"curve"},svg),mid=el("line",{class:"grid",style:"stroke:var(--line);stroke-dasharray:3 4"},svg),tp=el("text",{class:"lab","text-anchor":"middle",style:"font-style:normal;pointer-events:none"},svg);
 let W=380,H=240,lo=-6,hi=6;const X=x=>(x-lo)/(hi-lo)*(W-16)+8,Y=y=>H-30-y/.84*(H-44),f=x=>Math.exp(-.5*((x-s.m)/s.sd)**2)/(s.sd*Math.sqrt(2*Math.PI)),iv=p=>near((p-8)/(W-16)*(hi-lo)+lo,.05);
 const A=v=>{s.a=clamp(+v.toFixed(2),-10,s.tail?10:s.b);draw(true)},B=v=>{s.b=clamp(+v.toFixed(2),s.a,10);draw(true)};const ha=handle(svg,{label:"Lower bound a",move:x=>A(iv(x)),key:(d,u,m)=>A(s.a+(d||u)*.05*m),value:()=>s.a}),hb=handle(svg,{label:"Upper bound b",move:x=>B(iv(x)),key:(d,u,m)=>B(s.b+(d||u)*.05*m),value:()=>s.b});
 function base(){at(svg,{viewBox:`0 0 ${W} ${H}`,height:H});g.replaceChildren();for(let x=Math.ceil(lo);x<=hi;x++){el("line",{class:"grid",x1:X(x),x2:X(x),y1:8,y2:H-30},g);if(!(x%2)){const t=el("text",{x:X(x),y:H-6,"text-anchor":"middle"},g);t.textContent=minus(x)}}el("line",{class:"axis",x1:8,x2:W-8,y1:Y(0),y2:Y(0)},g)}
 function draw(keep){const nextLo=Math.floor(Math.min(-6,s.m-4*s.sd,s.a,s.tail?s.a:s.b)),nextHi=Math.ceil(Math.max(6,s.m+4*s.sd,s.a,s.tail?s.a:s.b));if(nextLo!==lo||nextHi!==hi){lo=nextLo;hi=nextHi;base()}const path=(a,b)=>{let d="";const n=160;for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;d+=(i?"L":"M")+X(x).toFixed(1)+" "+Y(f(x)).toFixed(1)}return d};const right=s.tail?hi:s.b;cv.setAttribute("d",path(lo,hi));area.setAttribute("d",path(s.a,right)+`L${X(right)} ${Y(0)}L${X(s.a)} ${Y(0)}Z`);at(mid,{x1:X(s.m),x2:X(s.m),y1:Y(f(s.m)),y2:Y(0)});
  const za=(s.a-s.m)/s.sd,zb=(s.b-s.m)/s.sd,p=s.tail?normalSF(za):normalBetween(za,zb),outside=s.tail?normalCDF(za):Math.min(1,normalCDF(za)+normalSF(zb));R("prob-label").textContent=s.tail?"P(X > a)":"P(a < X ≤ b)";R("p").textContent=normalRead(p,outside);R("za").textContent=num(za,2);R("zb").textContent=s.tail?"∞":num(zb,2);const c=clamp(s.m,s.a,right);at(tp,{x:X(c),y:Y(f(c)/2.6)});tp.textContent=right-s.a>1.3*(p>.2?1:9)?(p>0&&p<.0005?p.toExponential(2)+" probability":(p*100).toFixed(1)+"%"):"";
  R("tell").innerHTML=s.tail?`1 − Φ(z_a) = ${normalRead(p,outside)}. The shown z-score is rounded; the shaded tail continues beyond the plot. Other tail: <b>${normalRead(outside,p)}</b>.`:`Φ(z_b) − Φ(z_a) = ${normalRead(p,outside)} (evaluated directly at the unrounded z-scores). Outside the interval: <b>${normalRead(outside,p)}</b>.`;ha.put(X(s.a),Y(0));hb.put(X(s.b),Y(0));ha.say("a = "+short(s.a),-10,10);hb.say("b = "+short(s.b),-10,10);const upper=svg.querySelectorAll(".handle")[1];upper.style.display=s.tail?"none":"";upper.setAttribute("aria-hidden",String(s.tail));upper.setAttribute("tabindex",s.tail?"-1":"0");$("[data-k=tail]").setAttribute("aria-pressed",String(s.tail));$("#nm-b").disabled=s.tail;
  $("#nm-m").value=s.m;$("#nm-s").value=s.sd;R("m").textContent=short(s.m);R("sd").textContent=short(s.sd);for(const k of"ab"){const e=$("#nm-"+k);if(document.activeElement!==e)e.value=(s.tail&&k==="b")?"":s[k]}if(keep)save(s)}
 $("#nm-m").oninput=e=>{s.m=+e.target.value;draw(true)};$("#nm-s").oninput=e=>{s.sd=+e.target.value;draw(true)};$("#nm-a").oninput=e=>{const v=parseFloat(e.target.value);if(v>=-10&&v<=(s.tail?10:s.b)){s.a=v;draw(true)}};$("#nm-b").oninput=e=>{const v=parseFloat(e.target.value);if(!s.tail&&v<=10&&v>=s.a){s.b=v;draw(true)}};for(const k of"ab")$("#nm-"+k).onchange=e=>e.target.value=s[k];
 let stop=()=>{};const api={set(o){stop();const z={...s},target=normalState({...s,...o});stop=tween(0,1,480,still,k=>{for(const i of ["m","sd","a","b"])s[i]=k===1?target[i]:clamp(z[i]+(target[i]-z[i])*k,i==="sd"?.5:i==="m"?-2:-10,i==="sd"||i==="m"?2:10);s.tail=target.tail;draw(k===1)})}};
 host.addEventListener("click",e=>{const b=e.target.closest("[data-k]");if(!b)return;const k=b.dataset.k,c=v=>clamp(+v.toFixed(2),-10,10);if(k==="tail"){s.tail=!s.tail;if(s.tail){s.a=c(s.m+1.5*s.sd);s.b=10}else{s.b=Math.max(s.a,c(s.m+3*s.sd))}draw(true)}else{s.tail=false;api.set({a:c(s.m-k*s.sd),b:c(s.m+k*s.sd)})}});
 onWidth(view,w=>{W=w;H=matchMedia("(max-width:859px)").matches?190:clamp(w*.62,210,300);base();draw()});base();draw();return api}

/* ── ENGL 119: one paragraph, three passes ── */
const PASS=[
 {t:"Draft",h:"The benchmark was successful. It is 30% faster.",why:["“Successful” has no criterion.","“It” has no clear referent.","30% faster is ambiguous. It could refer to speed or elapsed time."]},
 {t:"Structure",h:"<del>The benchmark was successful.</del> <ins>On the single synthetic workload,</ins> it is 30% faster. <ins>Further trials are needed to assess whether the improvement generalizes.</ins>",why:["<b>Scope.</b> The source card reports one synthetic workload.","<b>Limit.</b> There is no measurement on real inputs.","The ambiguous 30% wording is deliberately left for the sentence pass."]},
 {t:"Sentences",h:"On the single synthetic workload, <del>it is 30% faster</del> <ins>the measured runtime declined from 100 to 70 ms</ins>. Further trials are needed to assess whether the improvement generalizes.",why:["<b>Reference.</b> Name runtime, the quantity actually observed.","<b>Evidence.</b> Show the starting and ending values; do not imply measured speed."]},
 {t:"Proof",h:"On the single synthetic workload, the measured runtime declined from 100 to 70 ms. Further trials are needed to assess whether the improvement generalizes.",why:["<b>Numbers.</b> (100 − 70) / 100 = 0.30 or 30% less elapsed time.","<b>Units.</b> Both times are expressed in milliseconds.","<b>Source check.</b> The source card provides both numbers and the limitation. No new evidence has been invented."]}];
function revise(host,{state,save}){const s={i:0,marks:true,...state,mine:""};
 host.innerHTML=`<h4>Fictional source card</h4><table style="width:100%;text-align:left;margin:8px 0"><thead><tr><th>Test</th><th>Runtime</th></tr></thead><tbody><tr><td>Existing version</td><td>100 ms</td></tr><tr><td>Candidate version</td><td>70 ms</td></tr></tbody></table><p>Same single synthetic workload. No other workloads or production inputs tested. No success criterion supplied.</p>${seg("pass","Revision pass",PASS.map((p,i)=>[String(i),p.t]))}<div class="rev" style="margin-top:16px;min-height:9.4em" aria-live="polite"></div><label style="display:flex;gap:8px;align-items:center;margin-top:12px;min-height:36px"><input type="checkbox" style="width:16px;height:16px;accent-color:var(--granite)">Show what changed</label><h4>Why</h4><ul class="why"></ul><h4><label for="rv-m">Now revise an independent sample</label></h4><p>Draft: “Our sorting method is very efficient and works better on large inputs.”</p><p>Fictional result: 80 ms for existing, 60 ms for candidate, on one sorted list of 500 elements. Unsorted inputs were not tested.</p><textarea id="rv-m" placeholder="Revise in your own words from these facts."></textarea><div><h4>Check your own reasoning</h4><p>Tick each criterion only after comparing your sentence to the source.</p><label style="display:flex;gap:8px"><input type="checkbox" data-review>Names runtime and both times with units.</label><label style="display:flex;gap:8px"><input type="checkbox" data-review>Identifies the 500-element sorted input; no unsupported broad claim.</label><label style="display:flex;gap:8px"><input type="checkbox" data-review>Retains the untested condition.</label><p class="tell" data-r="fb" role="status" style="margin-top:8px">0 / 3 manually checked. This is not an automatic writing grade.</p></div><button type="button" class="quiet" data-clear>Clear private draft</button>`;
 const $=q=>host.querySelector(q),box=$("input[type=checkbox]"),ta=$("#rv-m"),checks=[...host.querySelectorAll("[data-review]")];
 function fb(){host.querySelector("[data-r=fb]").textContent=checks.filter(x=>x.checked).length+" / 3 manually checked. This is not an automatic writing grade."}
 function draw(keep){const p=PASS[s.i]||PASS[0];press(host,"pass",String(s.i));$(".rev").innerHTML=p.h;$(".rev").classList.toggle("clean",!s.marks);box.checked=s.marks;$(".why").innerHTML=p.why.map(x=>`<li>${x}</li>`).join("");if(keep)save({i:s.i,marks:s.marks})}
 $("[data-seg]").onclick=e=>{const b=e.target.closest("button");if(b){s.i=+b.dataset.v;draw(true)}};box.onchange=()=>{s.marks=box.checked;draw(true)};ta.value=s.mine;ta.oninput=()=>{s.mine=ta.value;checks.forEach(c=>c.checked=false);fb()};checks.forEach(c=>c.onchange=fb);$("[data-clear]").onclick=()=>{s.mine="";ta.value="";checks.forEach(c=>c.checked=false);fb()};draw();return{set(o){if(Number.isInteger(o.i)&&o.i>=0&&o.i<PASS.length)s.i=o.i;if(typeof o.marks==="boolean")s.marks=o.marks;draw(true)}}}

window.NextFigures={
 math138:{riemann:{title:"Riemann sums",chapters:["1"],mount:riemann}},
 math136:{"next:matrix":{title:"A matrix you can hold",chapters:["3"],mount:matrix}},
 cs136:{"next:memory":{title:"Stack and heap, line by line",chapters:["02"],mount:memory}},
 stat230:{"next:normal":{title:"Area under a normal curve",chapters:["5"],mount:normal}},
 engl119:{"next:revise":{title:"One paragraph, three passes",chapters:["05"],mount:revise}}};
})();
