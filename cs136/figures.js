/* Fixed, bounded illustrations only. No user-entered C is executed. */
(function(){
'use strict';
const esc=x=>String(x).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
const el=(tag,attrs={},children="")=>{let n=document.createElement(tag);Object.entries(attrs).forEach(([k,v])=>k==="class"?n.className=v:n.setAttribute(k,v));n.textContent=children;return n};
const clamp=(x,min,max,fallback=min)=>{let n=Number(x);return Number.isFinite(n)?Math.max(min,Math.min(max,Math.trunc(n))):fallback};
const cell=(v,i,kind="")=>`<div class="cell ${kind}"><small>${esc(i)}</small>${esc(v)}</div>`;
const frame=(v,hot)=>`<div class="frame ${hot?'hot':''}">${esc(v)}</div>`;
const rows=(arr,hot=-1)=>`<div class="memory-rows">${arr.map(([a,b],i)=>`<div class="memory-row ${hot===i?'hot':''}"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join("")}</div>`;
const cells=(arr,hot=[],done=[],dim=[])=>`<div class="cells">${arr.map((v,i)=>cell(v,i,hot.includes(i)?"hot":done.includes(i)?"ok":dim.includes(i)?"dim":"")).join("")}</div>`;
const F=(h,c,o="")=>({h,c,o});
function stepper(root,title,desc,controls,make){
 root.innerHTML=`<div class="lab-title"><span>Interactive lab</span><strong>${esc(title)}</strong></div><p class="lab-description">${esc(desc)}</p><div class="lab-controls"></div><div class="lab-stage"></div><p class="lab-caption" aria-live="polite"></p><div class="lab-notice"></div><div class="lab-buttons" style="margin-top:10px"><button data-act="back">← Back</button><button data-act="step" class="primary">Step →</button><button data-act="end">End</button><button data-act="reset">Reset</button></div>`;
 const area=root.querySelector(".lab-controls"), stage=root.querySelector(".lab-stage"), caption=root.querySelector(".lab-caption"), notice=root.querySelector(".lab-notice");
 let state={},frames=[],at=0;
 controls.forEach(c=>{
  const label=el("label",{class:"control"},c.label+" ");
  let input;
  if(c.options){input=el("select",{"aria-label":c.label});c.options.forEach(o=>{input.append(el("option",{value:o[0]},o[1]))});}
  else{input=el("input",{type:"range",min:c.min,max:c.max,step:c.step||1,"aria-label":c.label});}
  const read=el("span",{},String(c.value));label.append(read,input);area.append(label);input.value=c.value;state[c.key]=c.options?input.value:Number(input.value);
  const change=()=>{state[c.key]=c.options?input.value:Number(input.value);read.textContent=c.options?"":String(input.value);rebuild()};input.addEventListener("input",change);if(c.options){read.textContent="";input.addEventListener("change",change);}
 });
 const paint=()=>{const f=frames[at];stage.innerHTML=f.h;caption.textContent=f.c;notice.textContent=`Step ${at+1} of ${frames.length}${f.o?" · "+f.o:""}`;root.querySelector("[data-act=back]").disabled=at===0;root.querySelector("[data-act=step]").disabled=at===frames.length-1;root.querySelector("[data-act=end]").disabled=at===frames.length-1;};
 function rebuild(){frames=make(state);at=0;paint()}
 root.querySelector(".lab-buttons").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.act==="back")at=Math.max(0,at-1);if(b.dataset.act==="step")at=Math.min(frames.length-1,at+1);if(b.dataset.act==="end")at=frames.length-1;if(b.dataset.act==="reset")at=0;paint()});rebuild();
}
function trace(root){stepper(root,"Function call tracer","Choose x and trace two comparisons independently.",[{key:"x",label:"Value of x",min:0,max:9,value:4}],({x})=>[
F(rows([["main","call in_range"],["x",x],["lo",2],["hi",6]],1),"The call receives copies of three integer values."),
F(rows([["x",x],["2 <= x",x>=2],["x <= 6","not evaluated yet"]],1),"The left operand of && is evaluated first."),
F(rows([["left",x>=2],["right",x>=2?x<=6:"skipped"],["return",x>=2&&x<=6]],2),x>=2?"Both checks determine the final result.":"Short-circuit: false && anything is false.",String(x>=2&&x<=6))
])}
function arithmetic(root){stepper(root,"Integer arithmetic","Compare integer division and floating-point division for positive and negative numerators.",[{key:"a",label:"Numerator",min:-15,max:15,value:7},{key:"b",label:"Divisor",min:1,max:8,value:3}],({a,b})=>[F(rows([["a",a],["b",b]]),"Both operands have integer type."),F(rows([["a / b",Math.trunc(a/b)],["a % b",a%b]]),"Truncate the quotient toward zero. Remainder has the numerator’s sign unless zero."),F(rows([["(double)a / b",(a/b).toFixed(4)],["(double)(a/b)",Math.trunc(a/b).toFixed(4)]]),"Casting before division preserves the fraction; after division cannot recover it.")])}
function input(root){stepper(root,"Input stream","Follow scanf, the short-circuit guard, printf and increment one statement at a time. The fixed token streams are simulations, not terminal input.",[{key:"stream",label:"Stream",value:"normal",options:[["normal","4 9 -1 7"],["invalid","2 3 invalid"],["empty","EOF"]]}],({stream})=>{
 const tokens=stream==="normal"?[4,9,-1,7]:stream==="invalid"?[2,3,"invalid"]:[],fs=[];let pos=0,x=0,count=0,printed=[];
 const add=(line,status,guard,active,desc)=>fs.push(F(rows([["Statement",line],["x",x],["count",count],["scanf result",status],["x >= 0",guard]])+'<small>INPUT · consumed cells marked read; unread cells dimmed</small>'+'<div class="cells">'+tokens.map((v,i)=>cell(v,i<pos?"read":"unread",active.includes(i)?"hot":i<pos?"ok":"dim")).join("")+'</div>'+'<small>STDOUT</small><div class="frame">'+esc(printed.join(" | ")||"(nothing yet)")+'</div>',desc,"Consumed "+pos+" of "+tokens.length+" tokens"));
 add("int x = 0, count = 0","not called","not evaluated",[],"Initialization: both stored integers are zero.");
 while(true){
  if(pos===tokens.length){add('scanf("%d", &x) == 1',"EOF","skipped",[],"End of stream; x is unchanged and && skips its right operand.");break}
  const at=pos,v=tokens[at];if(!Number.isInteger(v)){add('scanf("%d", &x) == 1',"0","skipped",[at],"Matching failure: invalid token is NOT consumed; x retains its old value and the right operand is skipped.");break}
  x=v;pos++;
  add('scanf("%d", &x) == 1',"1","not yet",[at],"Successful conversion consumes one token and writes the destination x.");
  add("x >= 0","1",String(x>=0),[at],x<0?"Negative sentinel consumed. The loop body does not run.":"Both operands are true, so the body will execute.");
  if(x<0)break;
  printed.push("accepted "+x);
  add('printf("accepted %d\\n", x)',"1","true",[at],"printf has an output side effect; count is still unchanged.");
  ++count;add("++count","1","true",[at],"Increment count once for this accepted input, then return to the loop test.");
 }
 printed.push("count: "+count);add('printf("count: %d\\n", count)',"—","—",[],"After the loop, print the final count. Unread tokens remain unread.");
 return fs
})}
function loop(root){stepper(root,"Accumulator trace","Step through i and total. Check the invariant before each iteration.",[{key:"n",label:"Upper bound n",min:0,max:12,value:5}],({n})=>{let t=0,fs=[F(rows([["i",1],["total",0],["n",n]]),"Initialization: the empty sum is zero.")];for(let i=1;i<=n;i++){t+=i;fs.push(F(rows([["i (next)",i+1],["total",t],["n",n]],1),`Add ${i}, then increment i. The total equals the sum through ${i}.`,`total = ${t}`))}fs.push(F(rows([["i",n+1],["total",t],["i <= n","false"]],2),"The loop exits and returns total.",`return ${t}`));return fs})}
function recursion(root){stepper(root,"Call stack","See each triangular(n) frame while calls grow and unwind.",[{key:"n",label:"n",min:0,max:8,value:4}],({n})=>{let s=[],fs=[];for(let i=n;i>=0;i--){s.push(`triangular(${i})`);fs.push(F([...s].reverse().map((t,j)=>frame(t,j===0)).join(""),i===0?"Base frame returns 0.":`Frame for ${i} waits for ${i-1}.`,`stack depth ${s.length}`))}let r=0;for(let i=0;i<=n;i++){s.pop();r+=i;fs.push(F(s.length?[...s].reverse().map((t,j)=>frame(t,j===0)).join(""):frame("main · resumes",true),`triangular(${i}) returns ${r}.`,`stack depth ${s.length}`))}return fs})}
function pointer(root){stepper(root,"Address & alias tracer","Choose an initial x and y. p and q both begin pointing at x. Model addresses are illustrative.",[{key:"x",label:"x",min:0,max:12,value:4},{key:"y",label:"y",min:0,max:12,value:9}],({x,y})=>[
 F(rows([["x @0x100",x],["y @0x104",y],["p","0x100 → x"],["q","0x100 → x"]]),"p=&x; q=p. Two pointer objects store the same address."),
 F(rows([["x @0x100",x+1],["y @0x104",y],["p","0x100 → x"],["q","0x100 → x"]],0),"*p += 1. The object x changes; both aliases see the new value."),
 F(rows([["x @0x100",x+1],["y @0x104",y],["p","0x104 → y"],["q","0x100 → x"]],2),"p=&y. Only p changes. q still stores x's address."),
 F(rows([["x @0x100",x+1],["y @0x104",y+3],["p","0x104 → y"],["q","0x100 → x"]],1),"*p += 3. y changes; x does not.",`*q = ${x+1}`)
])}
function arrays(root){stepper(root,"Reverse, statement by statement","Trace the exact reverse function from this lesson. Cells contain values, not byte addresses. Select a length to test the loop boundary.",[{key:"len",label:"Number of elements",min:0,max:9,value:5}],({len})=>{
 const source=[8,2,9,4,6,7,1,5,3],a=source.slice(0,len),fs=[];let i=0,j="not set",tmp="not set",swaps=0;
 const add=(line,hot,desc)=>fs.push(F(rows([["Statement",line],["n",len],["i",i],["j",j],["tmp",tmp]])+'<small>ARRAY · legal indices 0 through '+(len?len-1:"none")+'</small>'+cells(a,hot)+'<small>One-past index '+len+': never dereferenced</small>',desc,"Completed exchanges: "+swaps));
 add("int i = 0",[],"Start with the first i. The array is the lesson's exact example when n=5.");
 for(;i<Math.floor(len/2);){
  j="not set";tmp="not set";add("i < n / 2",[],"Guard is true; integer n/2 equals "+Math.floor(len/2)+".");
  j=len-1-i;add("int j = n - 1 - i",[i,j],"Both indices are within [0,n). They identify mirrored positions.");
  tmp=a[i];add("int tmp = a[i]",[i],"Copy the old left value into a separate temporary before overwriting it.");
  a[i]=a[j];add("a[i] = a[j]",[i,j],"The left cell now holds the right value. The old left value is still available in tmp.");
  a[j]=tmp;++swaps;add("a[j] = tmp",[j],"Finish this exchange by restoring the saved value on the right.");
  j="out of scope";tmp="out of scope";add("end of loop body",[],"The local names j and tmp leave their block; the next loop update increments i.");
  i++;add("++i",[],"Advance the loop counter before retesting the guard.");
 }
 add("i < n / 2  → false",[],len<2?"No exchange is needed, so no element was accessed.":"Finished; every mirrored pair has been exchanged. An odd-length middle element is unchanged.");return fs
})}
function string(root){stepper(root,"String scanner","Trace pointer movement to the one and only terminator in these examples.",[{key:"str",label:"String",value:"stone",options:[["stone","stone"],["C","C"],["","empty string"],["waterloo","waterloo"]]}],({str})=>{const a=[...str,"\\0"];return a.map((v,i)=>F(cells(a,[i]),v==="\\0"?`Stop: terminator. Return length ${i}.`:`s[${i}] = '${v}'; increment index.`,`n = ${i}`))})}
function complexity(root){
 root.innerHTML=`<div class="lab-title"><span>Interactive lab</span><strong>Growth rate comparator</strong></div><p class="lab-description">Change input size to compare mathematical operation counts, not measured runtime. Vertical scale is logarithmic to keep all curves visible.</p><label class="control">n = <span id="comp-n">32</span><input type="range" min="1" max="10" value="5" aria-label="Input size as power of two"></label><div class="lab-stage"></div><p class="lab-caption">Notice how doubling n changes each count.</p>`;
 const s=root.querySelector("input"),out=root.querySelector(".lab-stage"),label=root.querySelector("#comp-n");
 const render=()=>{const n=2**Number(s.value);label.textContent=n;let d=[["1",1],["log₂ n",Math.log2(n)],["n",n],["n log₂ n",n*Math.log2(n)],["n²",n*n]];const max=Math.log10(n*n+1);out.innerHTML=d.map(([k,v])=>`<div style="margin:10px 0;font:12px var(--mono)"><div style="display:flex;justify-content:space-between;gap:5px"><b>${k}</b><span>${v.toLocaleString("en-US")}</span></div><div style="height:7px;background:#e5eee7;border-radius:6px"><div style="height:7px;width:${Math.log10(v+1)/max*100}%;background:#14736a;border-radius:6px"></div></div></div>`).join("")};s.addEventListener("input",render);render()
}
function binary(root){stepper(root,"Binary search interval","Search a sorted array. Dimmed cells are eliminated; the highlighted cell is mid.",[{key:"target",label:"Search key",min:0,max:32,value:23}],({target})=>{let a=[1,4,7,12,18,23,31],lo=0,hi=a.length,fs=[F(cells(a),"Invariant: a matching index, if present, must lie within [lo,hi).","[0, 7)")];while(lo<hi){let m=lo+Math.floor((hi-lo)/2),dim=a.map((_,i)=>i).filter(i=>i<lo||i>=hi);fs.push(F(cells(a,[m],[],dim),a[m]===target?`a[${m}]=${target}. Return this index.`:a[m]<target?`a[${m}]=${a[m]} < ${target}. Eliminate cells through mid.`:`a[${m}]=${a[m]} > ${target}. Eliminate mid and all later cells.`,`[${lo}, ${hi}) · mid=${m}`));if(a[m]===target)return fs;if(a[m]<target)lo=m+1;else hi=m}fs.push(F(cells(a,[],[],a.map((_,i)=>i)),"The candidate interval is empty. Return −1.",`[${lo}, ${hi})`));return fs})}
function sort(root){stepper(root,"Sorting workbench","Compare insertion, selection and bubble operations on the same input. Gold = active comparisons; dark teal = complete.",[{key:"kind",label:"Algorithm",value:"insertion",options:[["insertion","Insertion"],["selection","Selection"],["bubble","Bubble"]]},{key:"order",label:"Input",value:"mixed",options:[["mixed","Mixed"],["sorted","Already sorted"],["reverse","Reverse order"],["ties","Duplicates"]]}],({kind,order})=>{
 let a=order==="sorted"?[1,2,3,4,5,6]:order==="reverse"?[6,5,4,3,2,1]:order==="ties"?[3,2,3,1,2,4]:[5,2,6,1,4,3],fs=[],comps=0,writes=0;
 const add=(hot,done,desc)=>fs.push(F(`<div class="bars">${a.map((x,i)=>`<div class="bar ${hot.includes(i)?"hot":done.includes(i)?"ok":""}" style="height:${15+x*13}%">${x}</div>`).join("")}</div><div class="bar-index">${a.map((_,i)=>`<span>${i}</span>`).join("")}</div>`,desc,`comparisons ${comps} · array writes ${writes}`));
 add([],[],"Starting input.");
 if(kind==="insertion"){for(let i=1;i<a.length;i++){const x=a[i];let j=i;while(j>0){comps++;add([j-1,j],[],`Compare predecessor ${a[j-1]} against saved value ${x}.`);if(a[j-1]<=x)break;a[j]=a[j-1];writes++;j--;add([j,j+1],[],`Shift right; conceptual gap at index ${j} (saved value ${x}).`)}a[j]=x;writes++;add([j],[],"Insert saved value in the gap. Sorted prefix grows.")}}
 else if(kind==="selection"){for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++){comps++;if(a[j]<a[min])min=j;add([min,j],Array.from({length:i},(_,k)=>k),`Scan suffix; minimum index ${min}.`)}if(i!==min){[a[i],a[min]]=[a[min],a[i]];writes+=2}add([i],Array.from({length:i+1},(_,k)=>k),"Move selected minimum into final position.")}}
 else{for(let e=a.length-1;e>0;e--){let changed=false;for(let j=0;j<e;j++){comps++;if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];writes+=2;changed=true}add([j,j+1],Array.from({length:a.length-e-1},(_,k)=>e+1+k),"Compare neighbors, swapping only out-of-order pairs.")}if(!changed)break}}
 add([],a.map((_,i)=>i),"Fully sorted. Compare operations on other inputs.");return fs})}
function merge(root){stepper(root,"Two-way merge","Merge sorted sequences into separate output storage.",[{key:"b",label:"Right sequence",value:"a",options:[["a","2,4,8"],["b","1,6,10"],["c","empty"]]}],({b})=>{const x=[1,6,9],y=b==="a"?[2,4,8]:b==="b"?[1,6,10]:[],o=[],fs=[];let i=0,j=0;const add=c=>fs.push(F(`<small>LEFT</small>${cells(x,[i])}<small>RIGHT</small>${cells(y,[j])}<small>OUTPUT</small>${cells(o,[],o.map((_,k)=>k))}`,c,`i=${i} · j=${j} · k=${o.length}`));add("Compare the current heads when both exist.");while(i<x.length||j<y.length){if(j===y.length||(i<x.length&&x[i]<=y[j])){let v=x[i++];o.push(v);add(`Copy ${v} from left. Left wins ties.`)}else{let v=y[j++];o.push(v);add(`Copy ${v} from right.`)}}return fs})}
function interactive(root,title,desc,inputs,buttons,model){
 root.innerHTML=`<div class="lab-title"><span>Interactive lab</span><strong>${esc(title)}</strong></div><p class="lab-description">${esc(desc)}</p><div class="lab-controls"></div><div class="lab-buttons"></div><div class="lab-stage"></div><div class="lab-notice" aria-live="polite"></div><div class="lab-log" aria-label="Operation log"></div>`;
 const controls=root.querySelector(".lab-controls"),bar=root.querySelector(".lab-buttons"),stage=root.querySelector(".lab-stage"),notice=root.querySelector(".lab-notice"),log=root.querySelector(".lab-log");const vals={};
 for(let i of inputs){const label=el("label",{class:"control"},i.label+" ");let inp=el("input",{type:"number",min:i.min,max:i.max,value:i.value,"aria-label":i.label});label.append(inp);controls.append(label);vals[i.key]=()=>clamp(inp.value,i.min,i.max,i.value)}
 let m=model(),lines=[];function paint(){let r=m.view();stage.innerHTML=r.html;notice.textContent=r.notice;log.textContent=lines.join("\n");log.scrollTop=log.scrollHeight}
 for(let [key,name] of buttons){const b=el("button",{type:"button",class:key==="reset"?"":"primary"},name);b.addEventListener("click",()=>{if(key==="reset"){m=model();lines=[]}else{let data={};Object.keys(vals).forEach(k=>data[k]=vals[k]());let msg=m.act(key,data);lines.push(msg);lines=lines.slice(-12)}paint()});bar.append(b)}paint()
}
function heap(root){interactive(root,"Allocation & growth sandbox","Illustrative allocator: append values, grow capacity geometrically, borrow an alias, simulate allocation failure and free. Models semantics, not actual addresses.",[{key:"value",label:"Value",min:-99,max:99,value:7}],[["append","Append"],["borrow","Borrow pointer"],["fail","Fail next growth"],["free","Free"],["reset","Reset"]],()=>{let data=[],cap=0,live=false,version=0,alias=-1,failed=false,log="Empty vector";return{
act(k,{value}){if(k==="append"){if(data.length===cap){if(failed){failed=false;log="Allocation failed; old state preserved.";return log}if(cap>=16){log="Sandbox capacity limit reached.";return log}cap=cap?cap*2:1;version++;live=true;log="Grew allocation to capacity "+cap+". Old aliases invalid."}else log="Append within capacity.";data.push(value);return log}if(k==="borrow"){alias=live?version:-1;return log=live?"Alias borrowed to current allocation.":"No live allocation to borrow."}if(k==="fail"){failed=true;return log="Next required growth simulates failure."}if(k==="free"){if(!live)return log="No live allocation; no double-free performed.";data=[];cap=0;live=false;version++;return log="Allocation freed. All previous aliases invalid."}},
view(){return{html:`<div class="cells">${Array.from({length:cap},(_,i)=>cell(i<data.length?data[i]:"·",i,i<data.length?"hot":"")).join("")||"<em>No allocation</em>"}</div>${rows([["length",data.length],["capacity",cap],["owner",live?"live":"none"],["borrowed alias",alias<0?"none":live&&alias===version?"valid":"invalid"],["fail on growth",failed?"yes":"no"]])}`,notice:log}}
}})}
function list(root){interactive(root,"Linked-node playground","Prepend, remove first and search nodes. Links are rendered in sequence; NULL marks the end.",[{key:"value",label:"Value",min:-99,max:99,value:5}],[["prepend","Prepend"],["remove","Remove first"],["find","Find"],["reset","Reset"]],()=>{let a=[8,3,6],hot=-1,msg="Head → 8";return{act(k,{value}){hot=-1;if(k==="prepend"){if(a.length>=12)return msg="Sandbox limit reached.";a.unshift(value);hot=0;return msg=`New head ${value}; next points to old head.`}if(k==="remove"){if(!a.length)return msg="Empty; unchanged.";return msg=`Removed ${a.shift()}; head advances, removed node freed.`}hot=a.indexOf(value);return msg=hot<0?`Not found; examined ${a.length} nodes.`:`Found at index ${hot}; examined ${hot+1} nodes.`},view(){return{html:`<small>HEAD →</small><div class="cells">${a.map((v,i)=>cell(v,"node "+i,i===hot?"ok":"hot")+'<span class="arrow">→</span>').join("")}${cell("NULL","end","dim")}</div>${rows([["length",a.length],["head",a.length?a[0]:"NULL"]])}`,notice:msg}}}})}
function queue(root){root.innerHTML="";let switcher=el("label",{class:"control"},"Representation ");let sel=el("select",{"aria-label":"Data structure"});sel.append(el("option",{value:"queue"},"Queue (FIFO)"),el("option",{value:"stack"},"Stack (LIFO)"));switcher.append(sel);root.append(switcher);let body=el("div");root.append(body);function mount(){let kind=sel.value;interactive(body,kind==="queue"?"Circular queue":"Array stack",kind==="queue"?"Fixed 8-slot ring: enqueue at rear, dequeue at front.":"Fixed 8-slot demo: push and pop the top index.",[{key:"value",label:"Value",min:-99,max:99,value:7}],[["add",kind==="queue"?"Enqueue":"Push"],["remove",kind==="queue"?"Dequeue":"Pop"],["reset","Reset"]],()=>{let a=Array(8).fill(null),head=0,len=0,msg="Empty.";return{act(k,{value}){if(k==="add"){if(len===8)return msg="Full; no write.";let i=kind==="queue"?(head+len)%8:len;a[i]=value;len++;return msg=`Stored ${value} at slot ${i}.`}if(!len)return msg="Empty; no removal.";let i=kind==="queue"?head:len-1,v=a[i];a[i]=null;len--;if(kind==="queue")head=(head+1)%8;return msg=`Returned ${v} from slot ${i}.`},view(){return{html:cells(a.map(v=>v===null?"·":v),len?[kind==="queue"?head:len-1]:[])+rows([["length",len],[kind==="queue"?"head":"top",kind==="queue"?head:len?len-1:"none"],["logical order",Array.from({length:len},(_,i)=>a[kind==="queue"?(head+i)%8:i]).join(", ")||"empty"]]),notice:msg}}}})}sel.addEventListener("change",mount);mount()}
function tree(root){interactive(root,"Binary search tree","Insert distinct integer keys or search them. Model uses a maximum of 15 nodes; insertion does not balance.",[{key:"value",label:"Key",min:0,max:99,value:9}],[["insert","Insert"],["find","Search"],["reset","Reset"]],()=>{let t=null,count=0,path=[],msg="Build or search the tree.";function add(n,x){if(!n){count++;return {x,l:null,r:null}}if(x<n.x)n.l=add(n.l,x);if(x>n.x)n.r=add(n.r,x);return n}function find(x){let n=t;path=[];while(n){path.push(n.x);if(n.x===x)return true;n=x<n.x?n.l:n.r}return false}return{act(k,{value}){if(k==="find")return msg=find(value)?`Found ${value}: ${path.join(" → ")}`:`Missing ${value}: ${path.join(" → ")} → NULL`;if(find(value))return msg="Duplicate key; unchanged.";if(count>=15)return msg="Sandbox limit reached.";t=add(t,value);find(value);return msg=`Inserted ${value}; path ${path.join(" → ")}`},view(){let entries=[];function walk(n,p,d){if(!n)return;(entries[d]??=[]).push([n.x,p]);walk(n.l,n.x+" L",d+1);walk(n.r,n.x+" R",d+1)}walk(t,"root",0);return{html:t?`<div class="tree-grid">${entries.map((lv,d)=>`<div class="tree-level" aria-label="Depth ${d}">${lv.map(([x,p])=>`<div class="tree-node ${path.includes(x)?"hot":""}"><small>${esc(p)}</small>${x}</div>`).join("")}</div>`).join("")}</div>`+rows([["nodes",count],["height (edges)",entries.length-1]]):"<em>Empty tree (height −1)</em>",notice:msg}}}})}
function hash(root){interactive(root,"Collision lab","Chained table with five buckets. Insert nonnegative keys; search highlights the bucket.",[{key:"value",label:"Key",min:0,max:99,value:12}],[["insert","Insert key"],["find","Find key"],["reset","Reset"]],()=>{let a=Array.from({length:5},()=>[]),hot=-1,msg="Empty table.";return{act(k,{value}){hot=value%5;const b=a[hot],j=b.indexOf(value);if(k==="find")return msg=j>=0?`Found ${value} after ${j+1} key comparison(s).`:`Missing key after ${b.length} key comparison(s).`;if(j>=0)return msg="Equal key already exists; unchanged.";if(a.flat().length>=15)return msg="Sandbox limit reached.";b.unshift(value);return msg=`${value}%5=${hot}; inserted ${b.length>1?"with collision":"into empty bucket"}.`},view(){return{html:a.map((b,i)=>`<div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin:5px 0">${cell(i,"bucket",i===hot?"ok":"")}${b.map(v=>'<span class="arrow">→</span>'+cell(v,"key",i===hot?"hot":"")).join("")}<span class="arrow">→ ∅</span></div>`).join("")+rows([["entries",a.flat().length],["load factor",(a.flat().length/5).toFixed(2)]]),notice:msg}}}})}
function adt(root){stepper(root,"Module boundary","Trace an API call through declaration, implementation and linking. The hidden representation never enters the client.",[],()=>[F(rows([["client","main.c"],["imports","bag.h"],["knows","struct bag *"]]),"Client sees declarations and an opaque handle."),F(rows([["implementation","bag.c"],["knows","struct fields"],["definition","bag_add"]],1),"Implementation owns representation and state changes."),F(rows([["main.o","references bag_add"],["bag.o","defines bag_add"],["linker","resolves matching symbol"]],2),"Linker combines translation units. A missing definition causes linkage failure.")])}
window.mountLab=(kind,root)=>{const map={trace,arithmetic,input,loop,recursion,pointer,arrays,string,complexity,binary,sort,merge,heap,list,queue,tree,hash,adt};(map[kind]||trace)(root)};
})();

/* Unified course adapter for these bounded, deterministic illustrations. */
(function(){
'use strict';
const mount=window.mountLab;
const allowed=new Set(["trace","arithmetic","input","loop","recursion","pointer","arrays","string","complexity","binary","sort","merge","heap","list","queue","tree","hash","adt"]);
const css=`
.cs136-lab{--cs-text:#2f2235;--cs-muted:#466365;--cs-stage:#f9faf4;--cs-surface:#ffffff;--cs-line:#b5c4b4;--cs-cell:#dce2c8;--cs-hot:#a8dcd1;--cs-focus:#466365;--cs-active:#ed6a5a;--cs-mono:ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--cs-text);min-width:0;box-sizing:border-box;font:14px/1.5 system-ui,sans-serif}
html[data-theme=dark] .cs136-lab{--cs-text:#e8ede4;--cs-muted:#b7d1c8;--cs-stage:#263b3b;--cs-surface:#1f3032;--cs-line:#476764;--cs-cell:#374f4d;--cs-hot:#4c7772;--cs-focus:#a8dcd1;--cs-active:#ed6a5a}
.cs136-lab *{box-sizing:border-box}
.cs136-lab .lab-title{display:grid;gap:2px;margin:0 0 8px}
.cs136-lab .lab-title span{font:600 10px var(--cs-mono);letter-spacing:.06em;color:var(--cs-muted);text-transform:uppercase}
.cs136-lab .lab-title strong{font:700 15px/1.35 system-ui,sans-serif}
.cs136-lab .lab-description{font:12px/1.5 system-ui,sans-serif;color:var(--cs-muted);margin:0 0 10px}
.cs136-lab .control{font:600 12px/1.35 system-ui,sans-serif;display:block;margin:8px 0;overflow-wrap:anywhere}
.cs136-lab .control>span{font:12px var(--cs-mono);color:var(--cs-muted);margin-left:3px}
.cs136-lab input[type=range]{accent-color:var(--cs-focus);display:block;margin:5px 0 2px;max-width:100%;width:100%}
.cs136-lab select,.cs136-lab input[type=number],.cs136-lab input[type=text]{box-sizing:border-box;display:block;width:100%;min-width:0;max-width:100%;min-height:35px;background:var(--cs-surface);color:var(--cs-text);border:1px solid var(--cs-line);border-radius:4px;padding:6px;font:12px/1.4 system-ui,sans-serif}
.cs136-lab .lab-stage{min-height:100px;background:var(--cs-stage);border:1px solid var(--cs-line);border-radius:5px;padding:8px;margin:9px 0;color:var(--cs-text);overflow:auto}
.cs136-lab .lab-caption{font:12px/1.6 system-ui,sans-serif;white-space:pre-line;margin:8px 0;overflow-wrap:anywhere}
.cs136-lab .lab-notice{font:11px/1.5 var(--cs-mono);color:var(--cs-text);background:var(--cs-cell);padding:8px;border-radius:4px;overflow-wrap:anywhere}
.cs136-lab .lab-buttons{display:flex;gap:5px;flex-wrap:wrap}
.cs136-lab button{font:600 11px/1.2 system-ui,sans-serif;min-height:34px;padding:7px 9px;border:1px solid var(--cs-line);border-radius:4px;background:var(--cs-surface);color:var(--cs-text);cursor:pointer;box-shadow:none}
.cs136-lab button.primary{background:var(--cs-focus);color:var(--cs-surface);border-color:var(--cs-focus)}
.cs136-lab button:disabled{opacity:.55;cursor:not-allowed}
.cs136-lab button:focus-visible,.cs136-lab input:focus-visible,.cs136-lab select:focus-visible{outline:2px solid var(--cs-active);outline-offset:2px}
.cs136-lab .cells{display:flex;gap:4px;align-items:stretch;flex-wrap:wrap;padding:3px 0}
.cs136-lab .cell{min-width:32px;border:1px solid var(--cs-line);border-radius:4px;text-align:center;padding:4px;background:var(--cs-cell);flex:0 1 auto;font:700 12px var(--cs-mono);color:var(--cs-text)}
.cs136-lab .cell small{display:block;font:9px var(--cs-mono);color:var(--cs-muted)}
.cs136-lab .cell.hot,.cs136-lab .tree-node.hot{background:var(--cs-hot);border-color:var(--cs-focus)}
.cs136-lab .cell.dim{opacity:.63}
.cs136-lab .cell.ok{background:var(--cs-hot);border-color:var(--cs-focus)}
.cs136-lab .cell.dead{background:var(--cs-stage);border-color:var(--cs-active);color:var(--cs-text);text-decoration:line-through}
.cs136-lab .arrow{align-self:center;color:var(--cs-muted);font:15px var(--cs-mono)}
.cs136-lab .memory-rows{display:grid;gap:4px}
.cs136-lab .memory-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:5px;align-items:center;padding:6px;border:1px solid var(--cs-line);border-radius:4px;font:11px/1.5 var(--cs-mono);overflow-wrap:anywhere}
.cs136-lab .memory-row.hot,.cs136-lab .frame.hot{background:var(--cs-hot);border-color:var(--cs-focus)}
.cs136-lab .memory-row span:last-child{text-align:right}
.cs136-lab .frame{border:1px solid var(--cs-line);border-radius:4px;padding:5px 8px;font:11px var(--cs-mono);margin:3px 0;background:var(--cs-cell);overflow-wrap:anywhere}
.cs136-lab .bars{display:flex;align-items:end;gap:4px;height:115px;justify-content:center;border-bottom:1px solid var(--cs-line)}
.cs136-lab .bar{width:10%;min-width:13px;max-width:35px;display:flex;flex-direction:column;justify-content:end;align-items:center;background:var(--cs-cell);border:1px solid var(--cs-focus);border-radius:3px 3px 0 0;font:10px var(--cs-mono);padding-bottom:3px;color:var(--cs-text)}
.cs136-lab .bar.hot{background:var(--cs-active);color:#2f2235}
.cs136-lab .bar.ok{background:var(--cs-hot);color:var(--cs-text)}
.cs136-lab .bar-index{display:flex;justify-content:center;gap:4px}
.cs136-lab .bar-index span{min-width:13px;width:10%;max-width:35px;text-align:center;font:10px var(--cs-mono);color:var(--cs-muted)}
.cs136-lab .lab-log{font:11px/1.5 var(--cs-mono);white-space:pre-wrap;min-height:2.2em;max-height:115px;overflow:auto;background:var(--cs-cell);border-radius:4px;padding:8px;margin-top:8px}
.cs136-lab .tree-grid{display:flex;flex-direction:column;align-items:center;gap:8px}
.cs136-lab .tree-level{display:flex;gap:5px;justify-content:center;flex-wrap:wrap}
.cs136-lab .tree-node{display:flex;align-items:center;justify-content:center;flex-direction:column;min-width:35px;min-height:35px;background:var(--cs-cell);border:1px solid var(--cs-line);border-radius:5px;font:700 12px var(--cs-mono)}
.cs136-lab .tree-node small{font:9px var(--cs-mono);color:var(--cs-muted)}
.cs136-lab svg{max-width:100%;height:auto}
`;
window.StudyLabMount=(host,key)=>{
  if(!allowed.has(key))throw new Error("Unknown CS 136 lab: "+key);
  if(!(host instanceof Element))throw new TypeError("CS136 lab needs a host element");
  if(!document.getElementById("cs136-lab-style")){const style=document.createElement("style");style.id="cs136-lab-style";style.textContent=css;document.head.append(style);}
  const wrapped=document.createElement("section");wrapped.className="cs136-lab";host.replaceChildren(wrapped);mount(key,wrapped);
};
})();
