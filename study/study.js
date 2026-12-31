"use strict";
/* Reading workspace engine. No dependencies, no network beyond this site's own files.
   Contract kept from the previous engine: course.json, papers-manifest.json, glossary.json, catalog.json,
   window.StudyLabMount(host,key), hash routes, and the localStorage keys
   "study-workspace-v1:<course>" (progress) and "study-workspace-ui-v2" (preferences). */
(async()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const id=document.body.dataset.course,COURSES=["math136","math138","cs136","stat230","engl119"];
const root=document.documentElement,body=document.body,reading=$("#reading"),pane=$("#pane"),stage=$("#stage"),figTitle=$("#fig-title"),menu=$("#menu");
const narrow=matchMedia("(max-width:859px)"),coachCompact=matchMedia("(max-width:859px), (max-height:740px)"),still=matchMedia("(prefers-reduced-motion: reduce)");
const EASE="cubic-bezier(.22,.8,.26,1)";

/* ── storage ── */
const load=(k,f)=>{try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v)}catch{return f}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let prefs=load("study-workspace-ui-v2",null);if(!prefs||typeof prefs!=="object")prefs={theme:"light"};
for(const k of["expanded","figKeys","figInputs","last"])if(!prefs[k]||typeof prefs[k]!=="object")prefs[k]={};
let prefTimer;const savePrefs=()=>{clearTimeout(prefTimer);prefTimer=setTimeout(()=>store("study-workspace-ui-v2",prefs),120)};
addEventListener("pagehide",()=>store("study-workspace-ui-v2",prefs));

/* ── data ── */
const get=async(u,f)=>{try{const r=await fetch(u,{cache:"no-cache"});if(!r.ok)throw Error(u+" "+r.status);return await r.json()}catch(e){if(f===undefined)throw e;return f}};
let course,catalog,manifest,glossary,formulas,threads,enrich,figureGuide;
try{[course,catalog,manifest,glossary,formulas,threads,enrich,figureGuide]=await Promise.all([get("./course.json"),get("../study/catalog.json"),get("./papers-manifest.json",null),get("../study/glossary.json",{}),get("../study/formulas.json",{}),get("../study/threads.json",{}),id==="math138"?get("./enrich.json",{}):{},get("./figure-guide.json",{})])}
catch(e){reading.innerHTML='<div class="col opener"><h1>The course did not load</h1><p class="standfirst">Refresh the page to try again. Your progress has not changed.</p></div>';console.error(e);return}
const lessons=[],questions=[];
const structured=l=>l.blocks.some(b=>Array.isArray(b.parts));
const legacyEnrichment=l=>structured(l)?null:enrich?.[l.id];
function register(q,l){q.id=String(q.id);q.lesson=l;q.authored=!l.blocks||structured(l);q.kind=q.mode==="self"?"written":q.choices?.length?"choice":"typed";questions.push(q)}
course.chapters.forEach((c,ci)=>{c.id=String(c.id);c.no=String(parseInt(c.id,10));c.thread=threads[id]?.[c.id]||{};
 c.lessons.forEach((l,li)=>{l.id=String(l.id);l.no=/^\d+\.\d+[a-z]?$/.test(l.id)?l.id.replace(/^0+(?=\d)/,""):c.no+"."+(li+1);l.chapter=c;lessons.push(l);
  l.questions.forEach(q=>register(q,l))});
 // Synthesis belongs to the chapter, not to an invented lesson or its progress.
 const source={no:"Chapter "+c.no,title:"synthesis",chapter:c};
 (c.practice||[]).forEach(q=>register(q,source))});
const chapterBy=x=>course.chapters.find(c=>c.id===String(x)),lessonBy=x=>lessons.find(l=>l.id===x),qBy=x=>questions.find(q=>q.id===x);

/* ── progress (same key, same shape, same one-time migration) ── */
const pKey="study-workspace-v1:"+id;let progress=load(pKey,null);
// ENGL119's previous interface stores numeric original option indexes, not
// answer text. Freeze that legacy rubric rather than grading indexes against a
// future reordered/revised option list. Each pair encodes [index, option count],
// in the order of the original three questions in each legacy lesson. Values
// compiled from the unchanged engl119/course.js, cross-checked against baseline
// course.json. These are answer keys, never user data.
const englLegacyAnswers=Object.freeze({
 "01.1":[[1,3],[2,3],[0,3]], "01.2":[[1,3],[2,3],[1,3]], "01.3":[[1,3],[2,3],[1,3]],
 "02.1":[[1,3],[0,3],[2,3]], "02.2":[[1,3],[1,3],[1,2]], "02.3":[[1,3],[1,3],[1,3]], "02.4":[[0,3],[2,3],[0,3]],
 "03.1":[[1,3],[0,3],[0,3]], "03.2":[[1,3],[1,3],[0,3]], "03.3":[[2,3],[0,3],[1,3]], "03.4":[[0,3],[1,3],[0,3]], "03.5":[[1,3],[1,3],[2,3]],
 "04.1":[[1,3],[1,3],[1,3]], "04.2":[[1,3],[2,3],[2,3]], "04.3":[[1,3],[1,3],[1,3]], "04.4":[[0,3],[1,3],[1,3]],
 "05.1":[[1,3],[2,3],[1,2]], "05.2":[[1,3],[1,3],[0,3]], "05.3":[[1,3],[1,2],[1,3]]
});
if(!progress||typeof progress!=="object"){progress={done:{},answers:{},notes:{}};const old=load(course.legacyProgressKey||"",null);
 if(old){const done=old.done||old.completed||old.studied||{};(Array.isArray(done)?done.map(x=>[String(x),true]):Object.entries(done)).forEach(([k,v])=>{if(v&&lessonBy(k))progress.done[k]=true});
  const ans=old.correct||old.answers||old.quiz||{};if(ans&&typeof ans==="object")Object.entries(ans).forEach(([k,v])=>{if(qBy(k)&&(v===true||v==="correct"||v?.correct===true))progress.answers[k]="correct"});
  if(id==="engl119"&&old.answered&&typeof old.answered==="object"){
   for(const [lesson,keys] of Object.entries(englLegacyAnswers))keys.forEach(([correct,length],j)=>{
    const q=qBy(lesson+"-q"+(j+1));if(!q)return;
    const key=lesson+":"+j,i=old.answered[key];
    if(Object.hasOwn(old.answered,key)&&Number.isInteger(i)&&i>=0&&i<length)progress.answers[q.id]=i===correct?"correct":"wrong";
   })
  }
  const notes=old.notes||old.drafts||{};if(notes&&typeof notes==="object")Object.entries(notes).forEach(([k,v])=>{if(lessonBy(k)&&typeof v==="string")progress.notes[k]=v})}}
for(const k of["done","answers","notes"])if(!progress[k]||typeof progress[k]!=="object")progress[k]={};
const save=()=>store(pKey,progress);save();

/* ── inline mathematics: italic variables, real sub/superscripts, real matrices ── */
const SUB={"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9","₊":"+","₋":"−","₌":"=","₍":"(","₎":")","ₐ":"a","ₑ":"e","ₕ":"h","ᵢ":"i","ⱼ":"j","ₖ":"k","ₗ":"l","ₘ":"m","ₙ":"n","ₒ":"o","ₚ":"p","ᵣ":"r","ₛ":"s","ₜ":"t","ᵤ":"u","ᵥ":"v","ₓ":"x","ᵦ":"b","ᵧ":"y"};
const SUP={"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9","⁺":"+","⁻":"−","⁼":"=","⁽":"(","⁾":")","ᵃ":"a","ᵇ":"b","ᶜ":"c","ᵈ":"d","ᵉ":"e","ᶠ":"f","ᵍ":"g","ʰ":"h","ⁱ":"i","ʲ":"j","ᵏ":"k","ˡ":"l","ᵐ":"m","ⁿ":"n","ᵒ":"o","ᵖ":"p","ʳ":"r","ˢ":"s","ᵗ":"t","ᵘ":"u","ᵛ":"v","ˣ":"x","ʸ":"y","ᴺ":"N","ᵀ":"T","ᴿ":"R"};
const kS="["+Object.keys(SUB).join("")+"]+",kP="["+Object.keys(SUP).join("")+"]+";
const TOKEN=new RegExp(`(\\[\\[[^\\[\\]]*\\](?:,\\s*\\[[^\\[\\]]*\\])+\\])|(∫)(${kS})(${kP}|\\^∞)|(${kS})|(${kP})|([α-ω])|([A-Za-z]+)`,"g");
const mathy=/[=<>≤≥≠+−*×·⋅∘/()\[\]{}|^,′″√Σ∫∏∂Δ∞→↦⇒∈∉∪∩⊆:~≈½₀-ₜ⁰-ⁿ¹²³ᵀᵢⱼᵏᵗˣᴺ0-9]/;
const letters=s=>s.replace(/[A-Za-z]/g,"<i>$&</i>");
const lift=(s,m)=>letters([...s].map(c=>m[c]??c).join(""));
const PLAIN=/^(is|in|on|of|to|if|or|as|at|by|we|so|no|an|it|be|do|up|vs|ln|ms|cm|km|kg|CS|II|IV|ID|eq|pp|ex|st|nd|rd|th|OK|he|my|us|go|re|SD|[A-Z][a-z])$/;
const mathCourse=/^(math|stat)/.test(id);
const C=/\b(?:const )?(?:int|char|void|struct \w+) ?\*+(?:const )?\w+|(?<![\w*])[*&][A-Za-z_]\w*|\b(?!O\(|\w+\(s\))[A-Za-z_]\w*\([^()\n]{0,28}\)|\b[a-z]\w*\[[\w+\-]*\]|\b(?:NULL|malloc|realloc|calloc|sizeof|scanf|printf|strlen|strcpy|size_t)\b|\b\w+(?:->|\+\+)\w*/g;
function cish(s){let o="",at=0;for(const m of s.matchAll(C)){o+=esc(s.slice(at,m.index))+`<code>${esc(m[0])}</code>`;at=m.index+m[0].length}return o+esc(s.slice(at))}
// Authored Unicode math may use e^(x²) or x^(-1/3). Raise only a
// balanced, unambiguous exponent; keep prose and C's bitwise XOR literal.
function inline(text){const s=String(text??"");if(!mathCourse||!s.includes("^"))return inlineRaw(s);
 let out="",at=0;
 for(let i=1;i<s.length-1;i++){
  if(s[i]!=="^"||!/[\p{L}\p{N}∞)\]}]/u.test(s[i-1]))continue;
  let exp="",end=i+1;
  if(s[end]==="("){let j=end+1,depth=1;while(j<s.length&&j-end<=120&&depth){if(s[j]==="(")depth++;else if(s[j]===")")depth--;j++}
   if(depth||j===end+2)continue;exp=s.slice(end+1,j-1);end=j;
  }else{const m=s.slice(end).match(/^[+−-]?(?:\d+(?:\.\d+)?|[a-zA-Zα-ω∞](?![a-zA-Zα-ω]))/);if(!m)continue;exp=m[0];end+=exp.length}
  out+=inlineRaw(s.slice(at,i))+`<sup>${inline(exp)}</sup>`;at=end;i=end-1;
 }
 return out+inlineRaw(s.slice(at))}
function inlineRaw(s){if(id==="cs136")return cish(s);if(!mathCourse)return esc(s);let out="",at=0;
 for(const m of s.matchAll(TOKEN)){out+=esc(s.slice(at,m.index));at=m.index+m[0].length;const[,mat,int,il,iu,sub,sup,greek,word]=m;
  if(mat){const rows=mat.slice(2,-2).split(/\],\s*\[/).map(r=>r.split(","));out+=`<span class="matrix" role="img" aria-label="matrix with rows ${esc(rows.map(r=>r.join(" ")).join("; "))}" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.flat().map(x=>`<span>${letters(esc(x.trim()))}</span>`).join("")}</span>`}
  else if(int)out+=`∫<span class="ss"><span>${iu==="^∞"?"∞":lift(iu,SUP)}</span><span>${lift(il,SUB)}</span></span>`;
  else if(sub)out+=`<sub>${lift(sub,SUB)}</sub>`;else if(sup)out+=`<sup>${lift(sup,SUP)}</sup>`;
  else if(greek)out+=`<i>${greek}</i>`;
  else{const p=s[m.index-1]||"",n=s[at]||"",mid=p===" "&&/[a-z,)\]]$/.test(s.slice(0,m.index-1)),solo=word.length===1,abbr=(n==="."&&/[a-z]/i.test(s[at+1]||""))||(p==="."&&/[a-z]/i.test(s[m.index-2]||"")),apos=/[’'“‘]/.test(p);
   const touch=mathy.test(p)||mathy.test(n);
   const var1=solo&&!abbr&&!apos&&(!/[aAI]/.test(word)||touch||(word!=="a"&&mid));
   const pair=touch&&!apos&&((word.length===2&&!PLAIN.test(word))||/^(ABx|BAx|PDP|abc|xyz|cof)$/.test(word))||/^(AB|BA|Ax)$/.test(word);
   out+=var1||pair?`<i>${word}</i>`:esc(word)}}
 return out+esc(s.slice(at))}
function withTerms(text,terms,seen){const s=String(text??""),keys=terms.map(t=>t[0]).filter(k=>!seen.has(k.toLowerCase())).sort((a,b)=>b.length-a.length);if(!keys.length)return inline(s);
 const rx=new RegExp("\\b("+keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")+")\\b","gi");let out="",at=0;
 for(const m of s.matchAll(rx)){const k=m[0].toLowerCase();if(seen.has(k))continue;seen.add(k);const t=terms.find(t=>t[0].toLowerCase()===k);out+=inline(s.slice(at,m.index))+`<button type="button" class="term" aria-expanded="false" data-term="${esc(t[0])}">${esc(m[0])}</button>`;at=m.index+m[0].length}
 return out+inline(s.slice(at))}
const formula=s=>Object.hasOwn(formulas,s)&&Array.isArray(formulas[s])?`<div class="formula" tabindex="0" role="group" aria-label="Formula">${formulas[s].map(x=>`<div>${x}</div>`).join("")}</div>`:`<div class="formula formula-text">${inline(s)}</div>`;
const code=s=>esc(s).replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(&quot;(?:(?!&quot;)[^\n])*&quot;)|\b(int|char|void|struct|const|return|if|else|while|for|do|break|continue|sizeof|bool|true|false|NULL|static|typedef|unsigned|size_t|enum|switch|case|default)\b/g,(m,c,q,k)=>c?`<em>${c}</em>`:q?`<u>${q}</u>`:`<b>${k}</b>`);

/* ── static diagrams: same drawings, colours bound to the theme ── */
const GRID=["#c4d0c4","#c8d2cb","#c6d2c7","#cbd1c2","#d5d9d0","#d3d6c7","#b6c1b0","#a7ada5"],PAPER=["#f7f9ef","#f8f9f5","#f4f5ed","#f9faf4","#fffdf6","#ffffff","#fff"],HOT=["#ed6a5a","#c34a3d","#c48b2a","#9d3c35","#8a3023"];
function tint(svg){let first=true;return svg.replace(/<(\w+)([^>]*)>/g,(all,tag,at)=>{
 if(tag==="rect"&&first){first=false;const f=(at.match(/fill="(#[0-9a-f]+)"/i)||[])[1];if(f&&PAPER.includes(f.toLowerCase()))return`<rect${at.replace(/fill="[^"]+"/,'fill="none"').replace(/stroke="[^"]+"/,'stroke="none"')}>`}
 return`<${tag}${at.replace(/(fill|stroke)="(#[0-9a-fA-F]{3,8})"/g,(m,p,c)=>{c=c.toLowerCase();const v=GRID.includes(c)?"var(--grid)":PAPER.includes(c)?(tag==="text"?"#fff":"var(--page)"):HOT.includes(c)?(tag==="text"?"var(--alert)":"var(--move)"):c==="#2f2235"?(p==="fill"&&/rect|circle|polygon/.test(tag)?"#2f2235":"var(--ink)"):c==="#466365"?(p==="fill"&&/rect|circle|polygon/.test(tag)?"#466365":"var(--line)"):c==="#006f64"?"var(--ink)":c.startsWith("#006f64")?"var(--line)":c==="#a8dcd1"?(p==="fill"?"var(--fill)":"var(--line)"):c==="#dce2c8"?"var(--fill-2)":c.startsWith("#75b4a3")?"color-mix(in srgb,var(--fill) 75%,transparent)":c==="#f4d2c9"||c.startsWith("#d9a747")?"color-mix(in srgb,var(--move) 28%,transparent)":c;return`${p}="${v}"`}).replace(/font-family="[^"]*"/g,"")}>`})}

/* ── grading, unchanged ── */
const normal=s=>String(s??"").trim().toLowerCase().replace(/−/g,"-").replace(/\s+/g," ");
function number(s){s=String(s).trim().replace(/−/g,"-").replace(/%$/,"/100");if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return Number(s);let m=s.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*\/\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/);return m&&+m[2]!==0?+m[1]/+m[2]:NaN}
const DIGITS={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
function numericAnswer(q,n){
 const a=q.answer;if(!Number.isFinite(n))return false;
 if(!q.authored)return Math.abs(n-a)<=(Number.isInteger(a)?1e-7:Math.max(.0006,Math.abs(a)*.0005));
 const d=Math.abs(n-a),epsilon=8*Number.EPSILON*Math.max(Math.abs(a),Math.abs(n),Number.MIN_VALUE);
 if(d<=epsilon)return true; // includes exact fractions parsed to the same double
 if(Number.isFinite(q.tolerance)&&q.tolerance>=0)return d<=q.tolerance+epsilon;
 const m=String(q.prompt).match(/\b(?:round(?:ed)?(?: your answer)? to|to) (\d{1,2}|zero|one|two|three|four|five|six|seven|eight|nine|ten) (?:decimals?\b|decimal places?\b)/i);
 const r=q.roundDigits??(m?(DIGITS[m[1].toLowerCase()]??Number(m[1])):null);
 if(Number.isInteger(r)&&r>=0&&r<=12){
  // Explicit decimal places define the rubric, not an additional pass before
  // the default tolerance. Extra digits must round to the same expected value.
  const scale=10**r;
  const rounded=v=>Math.sign(v)*Math.round((Math.abs(v)+8*Number.EPSILON*Math.abs(v))*scale);
  return (n===0||Math.sign(n)===Math.sign(a))&&rounded(n)===rounded(a);
 }
 if(Number.isInteger(a)||n===0||Math.sign(n)!==Math.sign(a))return false;
 return d<=Math.min(0.0005,0.001*Math.abs(a))+epsilon;
}
function grade(q,raw){const a=q.answer;if(typeof a==="number"){return numericAnswer(q,number(raw))}
 if(q.choices?.length)return normal(raw)===normal(a);
 const av=String(raw).replace(/[()\[\]]/g,"").split(",").map(number),bv=String(a).replace(/[()\[\]]/g,"").split(",").map(number);
 if(av.length===bv.length&&av.every(Number.isFinite)&&bv.every(Number.isFinite)){if(/^A normal for /i.test(q.prompt)){const j=bv.findIndex(v=>v!==0),k=av[j]/bv[j];return Number.isFinite(k)&&Math.abs(k)>1e-9&&av.every((v,i)=>Math.abs(v-k*bv[i])<.0005)}if(/eigenvalues/i.test(q.prompt)&&av.length>1){av.sort((x,y)=>x-y);bv.sort((x,y)=>x-y)}return av.every((v,i)=>Math.abs(v-bv[i])<.0005)}
 return normal(raw).replace(/\s+|[.,]$/g,"").replace(/!=/g,"≠")===normal(a).replace(/\s+|[.,]$/g,"").replace(/!=/g,"≠")}

/* ── questions ── */
const solved=q=>progress.answers[q.id]==="correct";
function ask(q,from){const codey=id==="cs136"?" code-answer":"";
 return`<div class="q" data-q="${esc(q.id)}">${from?`<div class="q-from"><span>${esc(q.lesson.no)} ${esc(q.lesson.title)}</span><span class="tick" data-tick>${solved(q)?"✓ Solved":""}</span></div>`:""}<p class="q-text" id="t-${esc(q.id)}">${inline(q.prompt)}</p>${q.kind==="choice"?`<div class="choices" role="radiogroup" aria-labelledby="t-${esc(q.id)}">${q.choices.map(v=>`<label><input type="radio" name="q-${esc(q.id)}" value="${esc(v)}"><span>${inline(v)}</span></label>`).join("")}</div>`:q.kind==="written"?`<textarea class="answer${codey}" aria-labelledby="t-${esc(q.id)}" placeholder="Work it out here, then compare. Not saved."></textarea>`:`<input class="answer" aria-labelledby="t-${esc(q.id)}" autocomplete="off" placeholder="${typeof q.answer==="number"?"Number or fraction":"Your answer"}">`}
 <div class="acts">${q.kind==="written"?"":'<button type="button" class="quiet main" data-do="check">Check</button>'}<button type="button" class="quiet" data-do="hint" aria-expanded="false">Hint</button><button type="button" class="quiet" data-do="show" aria-expanded="false">${q.kind==="written"?"Compare answer":"Show answer"}</button></div>
 <p class="said" data-hint hidden></p><div class="said" data-result role="status" hidden></div><div class="said" data-answer hidden></div></div>`}
function answerHTML(q){return`<p class="pre"><strong>${inline(q.answer)}</strong></p>${q.explanation?`<p class="pre">${inline(q.explanation)}</p>`:""}${q.kind==="written"?`<div class="acts"><button type="button" class="quiet" data-do="had" data-v="correct">I had it</button><button type="button" class="quiet" data-do="had" data-v="wrong">Not yet</button></div>`:""}`}
function record(q,v,el){progress.answers[q.id]=v;save();const t=$("[data-tick]",el);if(t)t.textContent=v==="correct"?"✓ Solved":""}
function check(el,q){const raw=$(".answer",el)?.value??$("input:checked",el)?.value??"",out=$("[data-result]",el);out.hidden=false;
 if(!String(raw).trim()){out.className="said";out.textContent="Choose or type an answer first.";return}
 const ok=grade(q,raw);record(q,ok?"correct":"wrong",el);out.className="said "+(ok?"ok":"no");out.innerHTML=ok?`<strong>Correct.</strong> ${inline(q.explanation||"")}`:"<strong>Not quite.</strong> Try the hint, or change your answer and check again."}
reading.addEventListener("click",e=>{const b=e.target.closest("[data-do]");if(!b)return;const el=b.closest("[data-q]"),q=el&&qBy(el.dataset.q);if(!q)return;
 if(b.dataset.do==="check")return check(el,q);
 if(b.dataset.do==="had"){record(q,b.dataset.v,el);$$("[data-do=had]",el).forEach(x=>x.setAttribute("aria-pressed",x===b));const r=$("[data-result]",el);r.hidden=false;r.className="said";r.textContent=b.dataset.v==="correct"?"Marked as solved.":"Kept in your review list. Find it under Practice, “To revisit”.";return}
 const hint=b.dataset.do==="hint",box=$(hint?"[data-hint]":"[data-answer]",el),open=box.hidden;if(open)box.innerHTML=hint?inline(q.hint||"Go back to the definition in this lesson."):answerHTML(q);box.hidden=!open;b.setAttribute("aria-expanded",open)});
reading.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.matches("input.answer")){e.preventDefault();const el=e.target.closest("[data-q]");check(el,qBy(el.dataset.q))}});

/* ── pages ── */
const link=(c,l)=>"#chapter/"+encodeURIComponent(c)+(l?"/"+encodeURIComponent(l):"");
const row=(side,html,cls="",warn="",fig="")=>`<section class="row ${cls}"${fig?` data-auto="${esc(fig)}"`:""}>${side?`<div class="side ${warn}">${side}</div>`:""}<div class="body">${html}</div></section>`;
const nameOf=(c,k)=>figuresOf(c).find(f=>f.key===k)?.title;
function steps(sol){const s=String(sol);if(/\n\s*\d+\./.test(s)||/^\d+\.\s/.test(s))return s.split(/\n+/).map(x=>x.replace(/^\s*\d+\.\s*/,""));if(!mathCourse)return s.split(/\n+/);const p=s.split(/(?<=[^.\s]{2}[.;]) (?=[A-Z(ΔΣ∫ΦσμλθzP√=])/);return p}
// Authored JSON is text, never a source of markup. Only locally compiled formulas
// and the historical, bundled enrichment may supply prebuilt HTML/MathML.
function worked(prompt,items,after,kind=""){return `<div class="example${kind?" "+kind:""}"><p>${prompt}</p><ol class="steps" data-steps hidden>${items.map(t=>`<li hidden>${t}</li>`).join("")}</ol><p data-after hidden>${after}</p><div class="acts"><button type="button" class="quiet" data-step="next">Show the first step</button><button type="button" class="quiet" data-step="all">Show all</button></div></div>`}
function riemannActions(){
 const trials=[2,4].map(n=>`<button type="button" class="try" data-fig="riemann" data-set="${esc(JSON.stringify({fn:"square",a:0,b:2,n,rule:"right"}))}">${n} right rectangles</button>`).join("");
 const marks=[["width","Width"],["height","Height"],["sum","Sum"]].map(([key,label])=>`<button class="try" type="button" data-part="${key}" data-fig="riemann" aria-pressed="false">${label}</button>`).join("");
 return `<div class="teaching-figure-actions"><div role="group" aria-label="Load the lesson’s right-endpoint example"><span>Set up</span>${trials}</div><div role="group" aria-label="Highlight part of the Riemann sum"><span>Highlight</span>${marks}</div></div>`}
function partsHTML(parts,terms,seen,riemannLesson){
 const flow=t=>withTerms(t,terms,seen);
 return `<div class="teaching-flow">${parts.map(p=>{
  switch(p.type){
   case "paragraph":return `<p>${flow(p.text)}</p>`;
   case "definition":return `<p class="teaching-definition"><dfn>${esc(p.term)}</dfn>: ${inline(p.text)}</p>`;
   case "equation":return formula(p.text);
   case "steps":case "list":{const tag=p.type==="steps"?"ol":"ul";return `<${tag} class="teaching-list">${p.items.map(t=>`<li>${inline(t)}</li>`).join("")}</${tag}>`}
   case "code":return `<figure class="teaching-code"><span class="scroll-hint" hidden aria-hidden="true">↔ Scroll code sideways</span><pre tabindex="0" aria-label="Code example"><code>${code(p.text)}</code></pre>${p.caption?`<figcaption>${inline(p.caption)}</figcaption>`:""}</figure>`;
   case "example":return worked(inline(p.prompt),p.steps.map(inline),inline(p.answer),"teaching-example");
   case "note":return `<p class="teaching-note"><strong>${esc(p.label)}:</strong> ${inline(p.text)}</p>${riemannLesson&&p.label==="Figure connection"?riemannActions():""}`;
   default:return "";
  }
 }).join("")}</div>`}
// The figures of a lesson, keyed by the heading each one starts at: {0:"dist:du",1:"dist:binomial"}
function figsAt(l){const c=l.chapter,f=legacyEnrichment(l)?.figure||c.thread.figs?.[c.lessons.indexOf(l)];return f?typeof f==="string"?{0:f}:f:{}}
function lessonHTML(l,seen){const c=l.chapter,terms=glossary?.[id]?.[c.id]||[],x=legacyEnrichment(l),at=figsAt(l),fig=at[0];l.checks=structured(l)?l.questions.slice(0,2):[qBy(x?.check)||l.questions[0]].filter(Boolean);
 const plate=(svg,cap,open,alternate=false)=>`<figure class="plate"><span class="scroll-hint" hidden aria-hidden="true">↔ Scroll figure sideways</span><div class="plate-in${/viewBox="0 0 [5-9]\d\d/.test(svg)?" wide":""}"${narrow.matches&&/viewBox="0 0 [5-9]\d\d/.test(svg)?` tabindex="0" role="group" aria-label="Figure ${esc(l.no)}, scrolls sideways"`:""}>${svg}</div><figcaption><b>Figure ${esc(l.no)}</b> ${cap}</figcaption>${open&&nameOf(c,open)?`<div class="open${alternate?" plate-direct":""}"><button type="button" class="try" data-fig="${esc(open)}">Work with it: ${esc(nameOf(c,open))}</button></div>`:""}</figure>`;
 // Keep the visual evidence beside the author's explicit prediction prompt
 // rather than revealing the result during an earlier, unrelated definition.
 const figureNote=structured(l)?l.blocks.findIndex(b=>b.parts?.some(p=>p.type==="note"&&["Figure connection","Try the figure","Predict before you look","Try the revision passes"].includes(p.label))):-1;
 const plateAt=figureNote>=0?figureNote:x?2:0;
 // A static diagram can correspond to a later lab in a multi-figure lesson.
 // Its explicit link never changes the automatic pane-follow marker sequence.
 const directKey=typeof l.figureKey==="string"&&figuresOf(c).some(f=>f.key===l.figureKey)?l.figureKey:fig;
 const own=l.figure?.svg?plate(tint(l.figure.svg),inline(l.figure.caption),directKey,directKey!==fig):"";
 let h=`<article class="lesson" id="s-${esc(l.id)}" data-lesson="${esc(l.id)}">${row(esc(l.no),`<h2>${esc(l.title)}</h2><p class="goal">${inline(l.goal)}</p>`,"lesson-head","",fig)}`;
 if(x?.lead)h+=row("",x.lead.map(p=>`<p>${p}</p>`).join(""));
 l.blocks.forEach((b,i)=>{const e=x?.blocks?.[i];
  h+=row(e?.kind||"",`<h3>${inline(b.heading)}</h3>${Array.isArray(b.parts)?partsHTML(b.parts,terms,seen,id==="math138"&&l.id==="1.2"&&fig==="riemann"):e?`<div>${e.html}</div>${e.parts?`<div class="parts" aria-label="What each part means. Select one to see it in the figure.">${e.parts.map(([k,m,t])=>`<button type="button" aria-pressed="false" data-part="${k}" data-fig="${esc(x.figure)}">${m}<span>${t}</span></button>`).join("")}</div>`:""}${e.svg?plate(e.svg,e.caption,null).replace("</b>","a</b>"):""}${e.after?`<p style="margin-top:.85rem">${e.after}</p>`:""}`:`<p>${withTerms(b.text,terms,seen)}</p>${b.formula?formula(b.formula):""}${b.code?`<pre tabindex="0"><code>${code(b.code)}</code></pre>`:""}`}${i===plateAt?own:""}`,"","",i?at[i]:"")});
 if(l.example?.prompt){const ex=l.example;
  if(Array.isArray(ex.steps)){const end=ex.answer||ex.solution||"";
   h+=row("Worked example",worked(inline(ex.prompt),ex.steps.map(inline),end===ex.steps.at(-1)||end===ex.steps.join(" ")?"":inline(end)))}
  else{const st=x?.example?.steps||steps(ex.solution).map(inline);h+=row("Example",worked(x?.example?.prompt||inline(ex.prompt),st,x?.example?.after||""))}}
 if(l.trap)h+=row("Watch for",`<p class="warnline">${x?.trap||inline(l.trap)}</p>`,"","warn");
 if(l.checks.length)h+=row("Check yourself",l.checks.map(q=>ask(q)).join(""),"check");
 h+=row("In short",`<p>${x?.review||inline(l.review)}</p>`)+row(`In chapter ${esc(c.no)}`,`<p>${x?.connection||inline(l.connection)}</p>`);
 const note=progress.notes[l.id]||"";
 return h+row("",`<div class="finish"><button type="button" class="quiet done" data-done="${esc(l.id)}" aria-pressed="${!!progress.done[l.id]}">${progress.done[l.id]?"✓ Understood":"Mark as understood"}</button><button type="button" class="note-toggle" aria-expanded="${!!note}" data-note-toggle>${note?"Your note":"Add a note"}</button></div><textarea class="note" data-note="${esc(l.id)}" aria-label="Your note on ${esc(l.title)}" placeholder="Saved in this browser only" ${note?"":"hidden"}>${esc(note)}</textarea>`)+"</article>"}
const buildsHTML=c=>(c.thread.builds||[]).map(([k,why])=>{const b=chapterBy(k);return b?`<p class="plain"><a href="${link(k)}">Chapter ${esc(b.no)}, ${esc(b.title)}</a>: ${esc(why)}.</p>`:""}).join("");
function chapterHTML(c){const i=course.chapters.indexOf(c),prev=course.chapters[i-1],next=course.chapters[i+1],terms=glossary?.[id]?.[c.id]||[],seen=new Set();
 const lessonsH=c.lessons.map(l=>lessonHTML(l,seen)).join("");const rest=c.lessons.flatMap(l=>l.questions.filter(q=>!l.checks.includes(q))),builds=buildsHTML(c);
 return`<div class="col"><header class="opener">${row("",`<h1>${esc(c.title)}</h1><p class="standfirst">${inline(c.summary)}</p>`)}</header>
 ${builds?row("Builds on",builds):""}
 ${row("You will",`<ol class="contents">${c.lessons.map(l=>`<li><span class="num">${esc(l.no)}</span><a href="${link(c.id,l.id)}">${esc(l.title)}</a><span class="tick" data-tick-for="${esc(l.id)}">${progress.done[l.id]?"✓":""}</span><p>${inline(l.goal)}</p></li>`).join("")}</ol>`)}
 ${terms.length?row("Vocabulary",`<details class="terms"><summary>${terms.length} terms this chapter defines</summary><dl>${terms.map(([t,d])=>`<div><dt>${esc(t)}</dt><dd>${inline(d)}</dd></div>`).join("")}</dl></details>`):""}
 ${lessonsH}
 <section class="lesson" id="s-chapter-review" data-lesson="chapter-review">${row(`Chapter ${esc(c.no)}`,`<h2>Putting it together</h2>`,"lesson-head")}${row("Synthesis",`<p>${inline(c.review)}</p>`)}
 ${row("Where it is used",c.applications.map(a=>`<h3>${esc(a.title)}</h3><p style="margin-bottom:.9rem">${inline(a.text)}</p>`).join(""))}
 ${row("Practice",`<div id="practice">${c.practice?.length?`<h3>Chapter synthesis</h3><p class="plain">Use what you learned across the chapter. Try each problem before comparing your reasoning with the worked answer.</p>${c.practice.map(q=>ask(q,true)).join("")}${rest.length?"<h3>More practice by lesson</h3>":""}`:""}${rest.map((q,i)=>i&&rest[i-1].lesson===q.lesson?ask(q,true):`<div data-auto="${esc(figsAt(q.lesson)[0]||"")}">${ask(q,true)}</div>`).join("")}</div>`)}
 ${row("",`<div class="next">${prev?`<a class="quiet" href="${link(prev.id)}">Chapter ${esc(prev.no)}, ${esc(prev.title)}</a>`:`<a class="quiet" href="#overview">Course overview</a>`}${next?`<a class="quiet main" href="${link(next.id)}">Next: ${esc(next.title)}</a>`:'<a class="quiet main" href="#review">Course practice</a>'}</div>`)}</section></div>`}
function overviewHTML(){const last=prefs.last[id],lp=last&&route(last),where=lp?.kind==="chapter"?(lp.section&&lessonBy(lp.section))||lp.chapter:null;
 return`<div class="col"><header class="opener">${row("",`<h1>${esc(course.subtitle)}</h1><p class="standfirst">${inline(course.description)}</p><div class="acts">${where?`<a class="quiet main" href="${esc(last)}">Continue with ${esc(where.no)} ${esc(where.title)}</a>`:`<a class="quiet main" href="${link(course.chapters[0].id)}">Start with ${esc(course.chapters[0].title)}</a>`}<a class="quiet" href="#review">Practice papers and questions</a></div>`)}</header>
 ${course.chapters.map(c=>row(`Chapter ${esc(c.no)}`,`<h2 style="font-size:1.4375rem"><a href="${link(c.id)}" style="color:inherit;text-decoration:none">${esc(c.title)}</a></h2><p class="plain" style="color:var(--ink-2)">${inline(c.summary)}</p>${buildsHTML(c)?`<div style="margin-top:.35rem">${(c.thread.builds||[]).map(([k,w])=>`<p class="plain" style="margin:0">Builds on ${esc(chapterBy(k).no)}: ${esc(w)}.</p>`).join("")}</div>`:""}<ol class="contents" style="margin-top:.6rem">${c.lessons.map(l=>`<li><span class="num">${esc(l.no)}</span><a href="${link(c.id,l.id)}" style="font-weight:400">${esc(l.title)}</a><span class="tick">${progress.done[l.id]?"✓":""}</span></li>`).join("")}</ol>`,"ov")).join("")}</div>`}
const sourceList=()=>{const seen=new Set();return[...(manifest?.sources||[]),...course.sources].filter(s=>{const k=s.url||s.title;if(seen.has(k))return false;seen.add(k);return true})};
function sourcesBlocks(){const all=sourceList(),uw=all.filter(s=>/uwaterloo\.ca/.test(s.url||"")),rest=all.filter(s=>!uw.includes(s));
 const li=a=>`<ul class="sources">${a.map(s=>`<li>${/^https?:\/\//.test(s.url||"")?`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>`:`<strong>${esc(s.title)}</strong>`}<p>${esc(s.note||"")}</p></li>`).join("")}</ul>`;
 return(uw.length?row("University pages",li(uw)):"")+(rest.length?row("Public references",li(rest)):"")}
const sourcesHTML=()=>`<div class="col"><header class="opener">${row("",`<h1>Sources and further reading</h1><p class="standfirst">What this course is based on, and where to find more. Your instructor’s assessments may differ.</p>`)}</header>${sourcesBlocks()}${row("Privacy",`<p>This is independently written study material, not an official course or exam. Progress, notes and figure settings stay in this browser. There is no account and no tracking.</p><p>The way terms are defined in context was inspired by <a href="https://www.zirui.ca/math135study/" target="_blank" rel="noopener noreferrer">Zirui’s MATH 135 study guide</a>. It was not used as a subject source.</p><p><a href="./legacy.html">Open the previous interface</a></p>`)}</div>`;
const KINDS=[["all","All"],["chapter quiz","Chapter quizzes"],["cumulative test","Tests"],["mock exam","Mock exams"]],kindOf=p=>{const t=String(p.type).toLowerCase();return t==="quiz"?"cumulative test":t};
const papers=(manifest?.papers||[]).filter(p=>[p.file,p.keyFile].every(n=>/^[a-z0-9-]+\.pdf$/.test(n||"")));
function reviewHTML(){return`<div class="col"><header class="opener">${row("",`<h1>Practice</h1><p class="standfirst">Print a paper and work it on a desk, or go through the question bank here.</p>`)}</header>
 ${row("Papers",`<h2 id="papers">${papers.length} papers to print</h2><p class="plain">All of these are original practice, written for this site with separate worked solutions. None is an official Waterloo exam. ${id==="engl119"?"They simulate communication tasks and do not predict an official final. ":""}For past exams and official material, see <a href="#sources">sources</a>.</p><div class="tabs" role="group" aria-label="Kind of paper" style="margin-top:.8rem">${KINDS.map(([k,t],i)=>`<button type="button" data-kind="${k}" aria-pressed="${!i}">${t}</button>`).join("")}</div><div id="paper-list" aria-live="polite"></div>`)}
 ${row("Question bank",`<h2>${questions.length} questions, one at a time</h2><div class="filters" style="margin-top:.8rem"><label>Topic<select id="b-ch"><option value="">Whole course</option>${course.chapters.map(c=>`<option value="${esc(c.id)}">${esc(c.no)} ${esc(c.title)}</option>`).join("")}</select></label><label>Type<select id="b-kind"><option value="">Any</option>${[["choice","Multiple choice"],["typed","Short answer"],["written","Written"]].filter(([k])=>questions.some(q=>q.kind===k)).map(([k,t])=>`<option value="${k}">${t}</option>`).join("")}</select></label><label>Show<select id="b-state"><option value="">Everything</option><option value="wrong">To revisit</option><option value="new">Not tried yet</option></select></label><button type="button" class="quiet" id="b-mix">Shuffle</button></div><p class="q-from" role="status" id="b-pos"></p><div id="b-card" class="check"></div><div class="next" style="margin-top:1.3rem"><button type="button" class="quiet" id="b-prev">Previous</button><button type="button" class="quiet main" id="b-next">Next question</button></div>`,"lesson")}
 <div class="lesson">${sourcesBlocks()}</div></div>`}
function wireReview(){const draw=k=>{$("#paper-list").innerHTML=`<table class="papers"><thead><tr><th>Paper</th><th class="r">Questions</th><th class="r">Minutes</th><th class="r">Marks</th><th></th><th></th></tr></thead><tbody>${papers.filter(p=>k==="all"||kindOf(p)===k).map(p=>`<tr><td>${esc(p.title)}<small>${esc(String(p.type).replace(/^./,c=>c.toUpperCase()))}<span class="meta-n">, ${esc(p.questionCount)} questions, ${esc(p.minutes)} minutes, ${esc(p.marks)} marks</span></small></td><td class="r hide-n">${esc(p.questionCount)}</td><td class="r hide-n">${esc(p.minutes)}</td><td class="r hide-n">${esc(p.marks)}</td><td class="r"><a href="./${esc(p.file)}" target="_blank" rel="noopener" aria-label="${esc(p.title)}, paper, PDF">Paper</a></td><td class="r"><a href="./${esc(p.keyFile)}${Number.isInteger(p.keyPage)?"#page="+p.keyPage:""}" target="_blank" rel="noopener" aria-label="${esc(p.title)}, solutions, PDF">Solutions</a></td></tr>`).join("")}</tbody></table>`};draw("all");
 $$("[data-kind]").forEach(b=>b.onclick=()=>{$$("[data-kind]").forEach(x=>x.setAttribute("aria-pressed",x===b));draw(b.dataset.kind)});
 let deck=[],at=0;const show=()=>{const q=deck[at];$("#b-pos").textContent=q?`${at+1} of ${deck.length}`:"";$("#b-card").innerHTML=q?ask(q,true):`<p>${$("#b-state").value==="wrong"?"Nothing to revisit. Questions you miss will collect here.":"No questions match. Widen a filter."}</p>`;$("#b-prev").disabled=$("#b-next").disabled=deck.length<2};
 const build=mix=>{const c=$("#b-ch").value,k=$("#b-kind").value,s=$("#b-state").value;deck=questions.filter(q=>(!c||q.lesson.chapter.id===c)&&(!k||q.kind===k)&&(!s||(s==="wrong"?progress.answers[q.id]==="wrong":!progress.answers[q.id])));if(mix)for(let i=deck.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}at=0;show()};
 $$("#b-ch,#b-kind,#b-state").forEach(s=>s.onchange=()=>build());$("#b-mix").onclick=()=>build(true);$("#b-prev").onclick=()=>{at=(at-1+deck.length)%deck.length;show()};$("#b-next").onclick=()=>{at=(at+1)%deck.length;show()};build()}

/* ── reading interactions ── */
reading.addEventListener("click",e=>{let b;
 if(b=e.target.closest("[data-step]")){const ex=b.closest(".example"),ol=$("[data-steps]",ex),hid=$$("li[hidden]",ol);ol.hidden=false;const reveal=b.dataset.step==="all"?hid:hid.slice(0,1);reveal.forEach((li,i)=>{li.hidden=false;if(!still.matches)li.animate([{opacity:0},{opacity:1}],{duration:200,delay:i*50,fill:"backwards"})});const left=hid.length-reveal.length,nx=$("[data-step=next]",ex);if(left)nx.textContent="Next step";else{const a=$("[data-after]",ex);a.hidden=!a.innerHTML;b.closest(".acts").hidden=true;reveal.at(-1)?.setAttribute("tabindex","-1");reveal.at(-1)?.focus({preventScroll:true})}return}
 if(b=e.target.closest("[data-done]")){const k=b.dataset.done,on=!progress.done[k];if(on)progress.done[k]=true;else progress.done[k]=false;save();b.setAttribute("aria-pressed",on);b.textContent=on?"✓ Understood":"Mark as understood";$$("[data-tick-for]").forEach(t=>{if(t.dataset.tickFor===k)t.textContent=on?"✓":""});return}
 if(b=e.target.closest("[data-note-toggle]")){const t=$(".note",b.closest(".body"));t.hidden=!t.hidden;b.setAttribute("aria-expanded",!t.hidden);if(!t.hidden)t.focus();return}
 if(b=e.target.closest("[data-part]")){const on=b.getAttribute("aria-pressed")!=="true";$$("[data-part]").forEach(x=>x.setAttribute("aria-pressed",x===b&&on));drive(b.dataset.fig,null);activeFig?._api?.highlight?.(on?b.dataset.part:null);return}
 if(b=e.target.closest(".try"))drive(b.dataset.fig,b.dataset.set?JSON.parse(b.dataset.set):null)});
reading.addEventListener("pointerover",e=>{const b=e.target.closest("[data-part]");if(b&&e.pointerType==="mouse"&&activeFig?.dataset.key===b.dataset.fig)activeFig._api?.highlight?.(b.dataset.part)});
reading.addEventListener("pointerout",e=>{const b=e.target.closest("[data-part]");if(b&&e.pointerType==="mouse")activeFig?._api?.highlight?.($("[data-part][aria-pressed=true]")?.dataset.part||null)});
reading.addEventListener("input",e=>{if(e.target.matches("[data-note]")){const v=e.target.value;if(v)progress.notes[e.target.dataset.note]=v;else delete progress.notes[e.target.dataset.note];save()}});
let def=null;const closeDef=(focus)=>{if(!def)return;const t=def.from;def.remove();t.setAttribute("aria-expanded","false");if(focus)t.focus({preventScroll:true});def=null};
document.addEventListener("click",e=>{const t=e.target.closest(".term");if(!t){if(!e.target.closest(".def"))closeDef();return}const same=def?.from===t;closeDef();if(same)return;
 const c=current?.chapter,d=(glossary?.[id]?.[c.id]||[]).find(x=>x[0]===t.dataset.term);def=document.createElement("div");def.className="def";def.setAttribute("role","note");def.innerHTML=`<b>${esc(d[0])}</b>${inline(d[1])}`;def.from=t;t.setAttribute("aria-expanded","true");t.after(def);
 const host=def.offsetParent||body,h=host.getBoundingClientRect(),r=t.getBoundingClientRect(),max=reading.getBoundingClientRect().right-12;def.style.left=Math.max(16,Math.min(r.left,max-def.offsetWidth))-h.left+"px";def.style.top=r.bottom-h.top+7+"px"});

/* ── figure pane ── */
const cache=new Map();let activeFig=null,paneChapter=null,figAnim=null;
const NEXT=(window.NextFigures||{})[id]||{};
const coach=document.createElement("details");coach.className="figure-coach";coach.hidden=true;
coach.setAttribute("aria-label","Explore the current figure");
pane.insertBefore(coach,stage);
let coachOpen=!coachCompact.matches,coachItem=null;
function renderCoach(c,key){
 const item=c.id+"|"+key;if(item===coachItem)return;coachItem=item;
 const g=figureGuide?.[c.id]?.[key];
 if(!g||!["goal","try","observe","why"].every(x=>typeof g[x]==="string"&&g[x].trim())){
  coach.hidden=true;coach.replaceChildren();return;
 }
 const alternatives=figuresOf(c).filter(f=>f.key!==key);
 coach.innerHTML=`<summary><span class="coach-kicker">Explore</span><span class="coach-goal">${inline(g.goal)}</span></summary><div class="coach-body"><p><strong>Try:</strong> ${inline(g.try)}</p><details class="coach-answer"><summary>Check your prediction</summary><div><p><strong>Observe:</strong> ${inline(g.observe)}</p><p><strong>Why:</strong> ${inline(g.why)}</p></div></details>${alternatives.length?`<details class="coach-other"><summary>Other figures (${alternatives.length})</summary><div class="coach-choices">${alternatives.map(f=>`<button type="button" data-coach-figure="${esc(f.key)}">${esc(f.title)}</button>`).join("")}</div></details>`:""}</div>`;
 coach.open=coachOpen;coach.hidden=false;
}
coach.addEventListener("click",e=>{const b=e.target.closest("[data-coach-figure]");if(b&&paneChapter&&coach.contains(b)){const key=b.dataset.coachFigure;if(figuresOf(paneChapter).some(f=>f.key===key)){drive(key);coach.querySelector("summary")?.focus({preventScroll:true})}}});
coach.addEventListener("toggle",e=>{if(e.target===coach&&!coach.hidden)coachOpen=coach.open});
coachCompact.addEventListener("change",()=>{coachOpen=!coachCompact.matches;if(!coach.hidden)coach.open=coachOpen});

function figuresOf(c){if(c._figs)return c._figs;const own=c.figures.map(f=>NEXT[f.key]?{...f,...NEXT[f.key]}:f),keys=new Set(own.map(f=>f.key));return c._figs=[...Object.entries(NEXT).filter(([k,f])=>!keys.has(k)&&f.chapters.includes(c.id)).map(([key,f])=>({key,...f})),...own]}
// Older figures name colours they no longer use, and print six-digit axis ticks. Correct both as they redraw.
const WORDS=id==="math138"?[[/\bGreen\b/g,"Solid"],[/\bgreen\b/g,"solid"],[/\bGold\b/g,"Dashed"],[/\bgold\b/g,"dashed"]]:[[/\bGold\b/g,"Coral"],[/\bgold\b/g,"coral"]];
function tidy(host){const w=document.createTreeWalker(host,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.data;if(n.parentNode.classList?.contains("axis-label")){const v=+t;if(t&&Number.isFinite(v)){const r=String(+v.toPrecision(3)).replace("-","−");if(r!==t)n.data=r}continue}
  if(/gold|green/i.test(t)){const r=WORDS.reduce((a,[x,y])=>a.replace(x,y),t);if(r!==t)n.data=r}}}
const ctl=h=>id==="engl119"?[]:$$("input[type=range],input[type=number],input[type=checkbox],input[type=radio],select",h);
function attach(c,key){const f=figuresOf(c).find(f=>f.key===key);if(!f)return;const item=c.id+"|"+key,sk=id+":"+item;let host=cache.get(item);
 if(activeFig&&activeFig===host&&host.parentElement===stage)return host;
 figAnim?.cancel();figAnim=null;
 if(activeFig&&activeFig!==host){activeFig._pause?.();activeFig.remove();if(id==="engl119"&&activeFig.dataset.key==="storyboard")cache.delete(activeFig.dataset.item)}
 if(host)stage.replaceChildren(host);
 else{host=document.createElement("div");host.dataset.key=key;host.dataset.item=item;stage.replaceChildren(host);
  try{if(f.mount){host.className="fig";const saved=prefs.figInputs[sk]?.state;host._api=f.mount(host,{state:saved&&typeof saved==="object"?saved:{},save:s=>{prefs.figInputs[sk]={state:{...s}};savePrefs()},still})}
   else{host.className="old lab-host";if(typeof window.StudyLabMount!=="function")throw Error("No figure renderer");const p=window.StudyLabMount(host,key);if(typeof p==="function"&&id!=="math136")host._pause=p;
    tidy(host);new MutationObserver(()=>tidy(host)).observe(host,{childList:true,subtree:true});
    const els=ctl(host),was=prefs.figInputs[sk]||{};els.forEach((el,i)=>{const v=was[i];if(!v)return;if("checked"in v)el.checked=!!v.checked;else if(typeof v.value==="string")el.value=v.value;el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}))});
    const rec=()=>{prefs.figInputs[sk]=Object.fromEntries(els.map((el,i)=>[i,/checkbox|radio/.test(el.type)?{checked:el.checked}:{value:el.value}]));savePrefs()};host.addEventListener("input",rec);host.addEventListener("change",rec)}
   cache.set(item,host)}catch(e){host.innerHTML='<p class="pane-none">This figure could not start. The diagrams in the lesson still work.</p>';console.error(e)}}
 activeFig=host;figTitle.textContent=f.title;renderCoach(c,key);stage.scrollTop=0;
 // A mounted figure stays readable throughout the transition. Never fade from blank.
 if(!still.matches){figAnim=host.animate([{opacity:.92},{opacity:1}],{duration:120,easing:"ease-out"});const animation=figAnim;animation.onfinish=()=>{if(figAnim===animation)figAnim=null}}
 return host}
still.addEventListener("change",()=>{if(still.matches){figAnim?.cancel();figAnim=null}});
// The pane follows the page. Each lesson, heading or practice question that has its own figure carries data-auto;
// the last one above the reading line decides. A figure opened from the prose stays until the next one is due.
let due=null,followFrame=0,followMarks=[],pendingFigure=false;
function cancelFollow(){if(followFrame)cancelAnimationFrame(followFrame);followFrame=0}
const setChapter=c=>{
 cancelFollow();paneChapter=c;due=null;pendingFigure=false;
 // Reacquire marks only when the chapter DOM is painted. Their geometry is read
 // live, so wrapping, disclosure, font loading and pane resizing cannot stale it.
 followMarks=c?$$("[data-auto]",reading).filter(m=>m.dataset.auto):[];
 if(activeFig&&(!c||!activeFig.dataset.item.startsWith(c.id+"|"))){figAnim?.cancel();figAnim=null;activeFig._pause?.();if(id==="engl119"&&activeFig.dataset.key==="storyboard")cache.delete(activeFig.dataset.item);activeFig.remove();activeFig=null;figTitle.textContent=""}
};
function readingFigure(){
 const marks=followMarks;if(!marks.length)return null;
 // Marks occur in normal document flow; only O(log n) live rect reads are needed.
 const line=innerHeight*.23;let lo=0,hi=marks.length;
 while(lo<hi){const mid=(lo+hi)>>>1;if(marks[mid].getBoundingClientRect().top<=line)lo=mid+1;else hi=mid}
 return marks[Math.max(0,lo-1)]?.dataset.auto||null
}
function follow(){
 if(holdAnchor!==null||current?.kind!=="chapter"||!paneChapter)return;
 const key=readingFigure();if(!key)return;
 if(key!==due){due=key;pendingFigure=true}
 if(!pendingFigure||pane.hidden||body.classList.contains("no-pane"))return;
 pendingFigure=false;if(activeFig?.dataset.item!==paneChapter.id+"|"+key)attach(paneChapter,key)
}
function requestFollow(){
 if(followFrame||current?.kind!=="chapter")return;
 followFrame=requestAnimationFrame(()=>{followFrame=0;follow()})
}
addEventListener("scroll",requestFollow,{passive:true});
addEventListener("resize",requestFollow,{passive:true});
// Explicit figure links override automatic selection until the next reading boundary.
function drive(key,set){
 if(!paneChapter)return;
 if(pane.hidden||body.classList.contains("no-pane"))setPane(true);
 due=readingFigure();pendingFigure=false;
 const host=attach(paneChapter,key);
 // Mounting is synchronous; target this exact host, not whichever figure happens
 // to be active after the pane animation (a rapid scroll/route could replace it).
 if(host&&set)host._api?.set?.(set)
}
// Keep whatever line the reader is on exactly where it is while the layout changes around it.
let holdFrame=0,holdTimer=0,holdAnchor=null;
function holding(fn){
 let probe=null,top=0;for(const el of $$(".row,.q",reading)){const r=el.getBoundingClientRect();if(r.bottom>70){probe=el;top=r.top;break}}
 if(holdAnchor===null)holdAnchor=root.style.overflowAnchor;
 root.style.overflowAnchor="none";cancelAnimationFrame(holdFrame);clearTimeout(holdTimer);fn();
 const restore=()=>{if(probe?.isConnected){const d=probe.getBoundingClientRect().top-top;if(Math.abs(d)>.5)scrollBy({top:d,behavior:"instant"})}};
 const finish=()=>{restore();root.style.overflowAnchor=holdAnchor||"";holdAnchor=null;follow()};
 restore();holdFrame=requestAnimationFrame(restore);holdTimer=setTimeout(finish,320);
}
const releaseHold=()=>{if(holdAnchor!==null){cancelAnimationFrame(holdFrame);clearTimeout(holdTimer);root.style.overflowAnchor=holdAnchor||"";holdAnchor=null;requestFollow()}};
addEventListener("wheel",releaseHold,{passive:true});addEventListener("touchstart",releaseHold,{passive:true}); 
let paneAnim=null;
function setPane(open,quick,keep){if(!open&&pane.contains(document.activeElement))$("#pane-btn").focus({preventScroll:true});if(!narrow.matches&&!keep){prefs.figures=open;savePrefs()}
 $("#pane-btn").setAttribute("aria-expanded",open);paneAnim?.cancel();paneAnim=null;const go=!quick&&!still.matches,col=$(".col",reading),from=col?.getBoundingClientRect().left,rect=pane.getBoundingClientRect(),axis=narrow.matches?"Y":"X";
 const apply=()=>{body.classList.toggle("no-pane",!open);pane.hidden=!open;if(open)requestFollow()};
 if(!go){if(keep)apply();else holding(apply);return}
 if(open){holding(apply);paneAnim=pane.animate([{transform:`translate${axis}(100%)`},{transform:"none"}],{duration:280,easing:EASE})}
 else{holding(()=>{body.classList.add("no-pane");if(!narrow.matches)pane.style.cssText=`position:fixed;right:0;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px`});
  paneAnim=pane.animate([{transform:"none"},{transform:`translate${axis}(102%)`}],{duration:220,easing:"cubic-bezier(.4,0,.8,.4)"});const done=()=>{pane.style.cssText="";if(body.classList.contains("no-pane"))pane.hidden=true};paneAnim.onfinish=done;paneAnim.oncancel=done}
 const to=col?.getBoundingClientRect().left;if(col&&!narrow.matches&&Math.abs(from-to)>1)col.animate([{transform:`translateX(${from-to}px)`},{transform:"none"}],{duration:280,easing:EASE})}
$("#pane-btn").onclick=()=>setPane(pane.hidden);$("#pane-x").onclick=()=>setPane(false);
const grip=$("#grip"),clampW=w=>Math.round(Math.max(340,Math.min(w,innerWidth-440))),clampH=h=>Math.round(Math.max(200,Math.min(h,innerHeight-110)));
const sizeW=w=>{prefs.paneW=clampW(w);root.style.setProperty("--pane",prefs.paneW+"px");savePrefs()},sizeH=h=>root.style.setProperty("--dock",clampH(h)+"px");
if(prefs.paneW)root.style.setProperty("--pane",clampW(prefs.paneW)+"px");
grip.onpointerdown=e=>{e.preventDefault();grip.setPointerCapture(e.pointerId);let raf=0;const mv=v=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>narrow.matches?sizeH(innerHeight-v.clientY):holding(()=>sizeW(innerWidth-v.clientX)))};grip.onpointermove=mv;grip.onpointerup=grip.onpointercancel=()=>{grip.onpointermove=null}};
grip.ondblclick=()=>{if(narrow.matches)return;delete prefs.paneW;savePrefs();holding(()=>root.style.removeProperty("--pane"))};
grip.onkeydown=e=>{const d={ArrowLeft:24,ArrowUp:24,ArrowRight:-24,ArrowDown:-24}[e.key];if(!d)return;e.preventDefault();const r=pane.getBoundingClientRect();narrow.matches?sizeH(r.height+d):holding(()=>sizeW(r.width+d))};
// Rotating a phone or resizing the window reflows every paragraph. Remember the line being read and put it back.
let mark=null,markTimer=0,wide=innerWidth;
const setMark=()=>{if(innerWidth!==wide)return;mark=null;for(const el of $$(".row,.q",reading)){const r=el.getBoundingClientRect();if(r.bottom>70){mark={el,top:Math.max(r.top,-r.height),part:r.top<70?(70-r.top)/r.height:null};break}}};
addEventListener("scroll",()=>{clearTimeout(markTimer);markTimer=setTimeout(setMark,120)},{passive:true});
const restoreMark=()=>{if(!mark?.el.isConnected)return;const r=mark.el.getBoundingClientRect(),d=mark.part===null?r.top-mark.top:r.top+mark.part*r.height-70;if(Math.abs(d)>1)scrollBy({top:d,behavior:"instant"})};
addEventListener("resize",()=>{if(innerWidth===wide)return;clearTimeout(markTimer);restoreMark();requestAnimationFrame(()=>{restoreMark();wide=innerWidth})});
const firstPane=turned=>{const has=current?.kind==="chapter";$("#pane-btn").hidden=!has;setPane(has&&(narrow.matches?!turned&&!pane.hidden:prefs.figures!==false),true,true)};narrow.addEventListener("change",()=>{grip.setAttribute("aria-orientation",narrow.matches?"horizontal":"vertical");firstPane(true)});

/* ── contents menu ── */
const CH='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5l4 4 4-4"/></svg>';let built=false;
function buildMenu(){built=true;const url=(k,c,l)=>(k===id?"":"../"+k+"/")+(c?link(c,l):"#overview");
 const fold=(key,label,inner)=>{const o=!!prefs.expanded[key];return[`<button type="button" class="m-fold" aria-expanded="${o}" data-key="${esc(key)}" aria-label="${esc(label)}">${CH}</button>`,`<div class="m-body ${o?"open":""}"><div>${inner}</div></div>`]};
 menu.innerHTML=COURSES.map(k=>{const c=catalog.courses.find(x=>x.id===k);if(!c)return"";
  const chapters=c.chapters.map(ch=>{const no=String(parseInt(ch.id,10)),leaf=ch.lessons.map(l=>`<a class="m-leaf" href="${url(k,ch.id,l.id)}" data-at="${esc(k+"|"+ch.id+"|"+l.id)}">${esc(l.title)}<span class="tick" ${k===id?`data-tick-for="${esc(l.id)}"`:""}>${k===id&&progress.done[l.id]?"✓":""}</span></a>`).join("")+`<a class="m-leaf" href="${url(k,ch.id,"chapter-review")}" data-at="${esc(k+"|"+ch.id+"|chapter-review")}">Synthesis, uses and practice</a>`;const[b,bd]=fold(k+":"+ch.id,`Sections of ${ch.title}`,leaf);
   return`<div><div class="m-line m-ch"><a href="${url(k,ch.id)}" data-at="${esc(k+"|"+ch.id)}"><span class="num">${no}</span>${esc(ch.title)}</a>${b}</div>${bd}</div>`}).join("")+`<div class="m-line m-ch"><a href="${k===id?"":"../"+k+"/"}#review" data-at="${k}|review">Practice papers and questions</a></div><div class="m-line m-ch"><a href="${k===id?"":"../"+k+"/"}#sources" data-at="${k}|sources">Sources</a></div>`;
  const[b,bd]=fold(k,`Chapters of ${c.title}`,chapters);return`<div><div class="m-line"><a href="${url(k)}" data-at="${k}"><b>${esc(c.title)}</b><small>${esc(c.subtitle)}</small></a>${b}</div>${bd}</div>`}).join("");
 menu.addEventListener("click",e=>{const b=e.target.closest(".m-fold");if(b)return toggle(b);if(e.target.closest("a"))openMenu(false)})}
function toggle(b,want){const on=want??b.getAttribute("aria-expanded")!=="true",bd=b.parentElement.nextElementSibling;b.setAttribute("aria-expanded",on);bd.classList.toggle("open",on);if(!on){bd.classList.add("closing");setTimeout(()=>bd.classList.remove("closing"),still.matches?0:260)}prefs.expanded[b.dataset.key]=on;savePrefs()}
function markMenu(){if(!built)return;const keys=[id];if(current?.kind==="chapter"){keys.push(id+"|"+current.chapter.id);if(spot)keys.push(id+"|"+current.chapter.id+"|"+spot)}else if(current&&current.kind!=="overview")keys.push(id+"|"+current.kind);
 $$("[data-at]",menu).forEach(a=>{const h=keys.includes(a.dataset.at),leaf=a.dataset.at===keys.at(-1);a.classList.toggle("here",h);if(leaf)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}
let menuAnim=null;const menuBtn=$("#menu-btn");
function openMenu(on,focus=true){if(on===(menuBtn.getAttribute("aria-expanded")==="true"))return;menuAnim?.cancel();menuBtn.setAttribute("aria-expanded",on);
 if(on){if(!built)buildMenu();const cb=$(`.m-fold[data-key="${id}"]`,menu);if(cb&&prefs.expanded[id]===undefined)toggle(cb,true);if(current?.kind==="chapter"){const x=$(`.m-fold[data-key="${CSS.escape(id+":"+current.chapter.id)}"]`,menu);if(x&&prefs.expanded[id+":"+current.chapter.id]===undefined)toggle(x,true)}
  markMenu();menu.hidden=false;menu.inert=false;const here=$$("[aria-current]",menu).filter(a=>a.offsetHeight).at(-1)||$$(".here",menu).at(-1);if(here){here.focus({preventScroll:true});menu.scrollTop=Math.max(0,here.getBoundingClientRect().top-menu.getBoundingClientRect().top-menu.clientHeight/2.6)}
  if(!still.matches)menuAnim=menu.animate([{opacity:0,transform:"scale(.94,.86) translateY(-6px)"},{opacity:1,transform:"none"}],{duration:220,easing:EASE})}
 else{if(focus&&menu.contains(document.activeElement))menuBtn.focus({preventScroll:true});menu.inert=true;const end=()=>{if(menuBtn.getAttribute("aria-expanded")==="false")menu.hidden=true};if(still.matches)end();else{menuAnim=menu.animate([{opacity:1,transform:"none"},{opacity:0,transform:"scale(.96,.92) translateY(-4px)"}],{duration:140,easing:"ease-in",fill:"forwards"});menuAnim.onfinish=()=>{end();menuAnim?.cancel();menuAnim=null}}}}
menuBtn.onclick=()=>openMenu(menuBtn.getAttribute("aria-expanded")!=="true");
document.addEventListener("pointerdown",e=>{if(!menu.hidden&&!menu.contains(e.target)&&!menuBtn.contains(e.target))openMenu(false,false)});
menu.addEventListener("focusout",e=>{if(e.relatedTarget&&!menu.contains(e.relatedTarget)&&e.relatedTarget!==menuBtn)openMenu(false,false)});
menu.addEventListener("keydown",e=>{const line=document.activeElement.closest(".m-line"),fold=line&&$(".m-fold",line),links=()=>$$("a",menu).filter(a=>a.checkVisibility?a.checkVisibility({visibilityProperty:true}):a.offsetHeight);
 if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const L=links(),i=L.indexOf(document.activeElement.closest("a")||(line&&$("a",line)));L[Math.max(0,Math.min(L.length-1,i+(e.key==="ArrowDown"?1:-1)))]?.focus()}
 else if(e.key==="Home"||e.key==="End"){e.preventDefault();links().at(e.key==="Home"?0:-1)?.focus()}
 else if(e.key==="ArrowRight"&&fold){e.preventDefault();toggle(fold,true)}
 else if(e.key==="ArrowLeft"){e.preventDefault();if(fold?.getAttribute("aria-expanded")==="true"){toggle(fold,false);$("a",line).focus()}else{const up=document.activeElement.closest(".m-body")?.previousElementSibling;$("a",up||menu)?.focus()}}});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(def)return closeDef(true);if(!menu.hidden){openMenu(false);menuBtn.focus({preventScroll:true})}else if(narrow.matches&&!pane.hidden)setPane(false)});

/* ── theme ── */
function theme(t){root.dataset.theme=t;$("#theme-btn").setAttribute("aria-pressed",t==="dark");$('meta[name="theme-color"]').content=t==="dark"?"#1d1922":"#fbfcf8"}theme(prefs.theme==="dark"?"dark":"light");
$("#theme-btn").onclick=()=>{prefs.theme=root.dataset.theme==="dark"?"light":"dark";store("study-workspace-ui-v2",prefs);const f=()=>theme(prefs.theme);document.startViewTransition&&!still.matches?document.startViewTransition(f):f()};

/* Indicate horizontal reading affordances only where content actually clips.
   This does not wrap C source, alter SVGs, or subscribe to scroll. */
let readingOverflow=null;
function hintOverflow(el){
 const hint=el.previousElementSibling;if(!hint?.classList.contains("scroll-hint"))return;
 const clipped=el.scrollWidth>el.clientWidth+1;hint.hidden=!clipped;
 if(el.matches("pre"))el.setAttribute("aria-label",clipped?"Code example, scrolls sideways":"Code example");
 else if(clipped){el.tabIndex=0;el.setAttribute("role","group");el.setAttribute("aria-label",(el.closest("figure")?.querySelector("figcaption > b")?.textContent||"Figure")+", scrolls sideways")}
 else{el.removeAttribute("tabindex");el.removeAttribute("role");el.removeAttribute("aria-label")}
}
function watchReadingOverflow(){
 readingOverflow?.disconnect();readingOverflow=null;const items=$$(".teaching-code pre,.plate-in.wide",reading);
 if(!items.length)return;
 for(const el of items)hintOverflow(el);
 if(typeof ResizeObserver!=="function")return;
 readingOverflow=new ResizeObserver(es=>es.forEach(e=>hintOverflow(e.target)));items.forEach(el=>readingOverflow.observe(el));
 // Font loading can change intrinsic code width without changing its viewport.
 document.fonts?.ready.then(()=>items.filter(el=>el.isConnected).forEach(hintOverflow));
}

/* ── routes ── */
let current=null,spot=null,spy=null;
function route(hash){const p=(hash||"").replace(/^#/,"").split("/").map(x=>{try{return decodeURIComponent(x)}catch{return x}});
 if(p[0]==="chapter"&&chapterBy(p[1]))return{kind:"chapter",chapter:chapterBy(p[1]),section:p[2]||null};if(p[0]==="review"||p[0]==="sources")return{kind:p[0]};
 const old=lessonBy((p[0]||"").replace(/^lesson-/,""));if(old)return{kind:"chapter",chapter:old.chapter,section:old.id};return{kind:"overview"}}
function where(){const c=current.chapter,l=spot&&lessonBy(spot);$("#where").textContent=current.kind==="chapter"?(l?`${l.no} ${l.title}`:spot==="chapter-review"?`Chapter ${c.no}, synthesis and practice`:`Chapter ${c.no}, ${c.title}`):{overview:course.subtitle,review:"Practice",sources:"Sources"}[current.kind];
 document.title=course.title+": "+$("#where").textContent}
function watch(){spy?.disconnect();spot=null;if(current.kind!=="chapter")return;const seen=new Map();
 spy=new IntersectionObserver(es=>{es.forEach(x=>seen.set(x.target,x.isIntersecting));const at=$$("[data-lesson]",reading).find(x=>seen.get(x));const n=at?.dataset.lesson||null;if(n===spot)return;spot=n;where();markMenu();const h=link(current.chapter.id,n);if(location.hash!==h)history.replaceState(null,"",h);prefs.last[id]=h;savePrefs()},{rootMargin:"-22% 0px -77% 0px"});
 $$("[data-lesson]",reading).forEach(s=>spy.observe(s))}
function place(r,smooth){const el=r.section&&document.getElementById("s-"+r.section);if(!el)return scrollTo({top:0,behavior:"instant"});const y=el.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(root).getPropertyValue("--bar"))-4,far=Math.abs(y-scrollY)>innerHeight*4;scrollTo({top:y,behavior:smooth&&!still.matches&&!far?"smooth":"instant"})}
function go(focus=true){releaseHold();const r=route(location.hash),same=current?.kind===r.kind&&current.chapter===r.chapter;closeDef();if(same){place(r,true);if(focus)reading.focus({preventScroll:true});return}
 const paint=()=>{current=r;reading.innerHTML=r.kind==="chapter"?chapterHTML(r.chapter):r.kind==="review"?reviewHTML():r.kind==="sources"?sourcesHTML():overviewHTML();watchReadingOverflow();if(r.kind==="review")wireReview();setChapter(r.chapter||null);firstPane();place(r);watch();follow();where();markMenu();if(focus)reading.focus({preventScroll:true})};
 focus&&document.startViewTransition&&!still.matches?document.startViewTransition(paint):paint()}
addEventListener("hashchange",()=>{openMenu(false,false);go()});
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute("href")===location.hash){e.preventDefault();go()}});
history.scrollRestoration="manual";await document.fonts?.ready;go(false);
document.fonts?.load("1em 'STIX Two Math'").then(()=>{if(scrollY&&current?.section&&!body.dataset.moved)place(current)});addEventListener("wheel",()=>body.dataset.moved=1,{once:true,passive:true});addEventListener("touchmove",()=>body.dataset.moved=1,{once:true,passive:true});
})();
