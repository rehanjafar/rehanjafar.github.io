/* Tested original STAT 230 interactive algorithms remain in labs.js. The dock
   adapter keeps each mounted figure alive within its host when toggling. */
(()=>{"use strict";
const supported=new Set(["coin","sets","count","bayes","discrete","transform","mgf","dist:binomial","dist:du","dist:hyper","dist:geo","dist:nb","dist:poisson","joint","multinomial","sum","bounds","density","transformC","dist:exponential","dist:uniform","dist:normal","clt"]);
const caches=new WeakMap();
function styles(){
 if(document.getElementById("stat-lab-styles"))return;
 const s=document.createElement("style");s.id="stat-lab-styles";
 s.textContent=`
.stat-lab{min-width:0;color:inherit;font-family:inherit;font-size:.87rem;line-height:1.55}
.stat-lab .eyebrow{font:600 10px/1.5 system-ui;letter-spacing:.12em;text-transform:uppercase;opacity:.68;margin:0 0 5px}
.stat-lab h3{font-size:1.04rem;letter-spacing:-.02em;font-weight:670;margin:0 0 8px;line-height:1.35}
.stat-lab p{color:inherit;font-size:.82rem;line-height:1.5;margin:6px 0 10px;opacity:.84}
.stat-lab .labcontrols{display:grid;gap:9px;margin:12px 0}
.stat-lab .slider{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line,#b1c1bc)}
.stat-lab label span{font-weight:550;font-size:.77rem;letter-spacing:0}
.stat-lab .slider output{font-family:ui-monospace,monospace;color:inherit;font-size:.75rem;opacity:.85}
.stat-lab .slider input[type=range]{grid-column:1/-1;width:100%;margin:0;min-height:25px;accent-color:var(--accent,#466365)}
.stat-lab .slider select{grid-column:1/-1;max-width:100%;width:100%;font:inherit;padding:6px;min-height:34px;color:inherit;background:var(--panel,var(--surface,transparent));border:1px solid var(--line,#a6b1ac);border-radius:4px}
.stat-lab select option{color:#2f2235;background:#f4f5ed}
.stat-lab .labactions{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0}
.stat-lab .btn{font-size:.73rem;font-weight:600;min-height:32px;text-align:center;color:inherit;background:transparent;border:1px solid var(--line,#466365);padding:6px 9px;border-radius:5px;cursor:pointer}
.stat-lab .btn:hover{background:#a8dcd1;color:#2f2235}
.stat-lab .laboutput{min-width:0;overflow-wrap:anywhere}
.stat-lab svg.chart{display:block;width:100%;height:auto;max-width:440px;overflow:visible;background:#f4f5ed;color:#2f2235;border-radius:6px;margin:8px auto 10px;border:1px solid #bfcbbd}
.stat-lab svg.chart text{fill:#2f2235;font-family:system-ui,sans-serif;font-size:9px}
.stat-lab svg.chart .axis{stroke:#466365;stroke-width:1}
.stat-lab svg.chart .guide{stroke:#c6d2c7;stroke-width:.7}
.stat-lab svg.chart .line{stroke:#466365;stroke-width:2.2;fill:none}
.stat-lab svg.chart .accent{stroke:#ed6a5a;stroke-width:1.6;stroke-dasharray:5 3;fill:none}
.stat-lab svg.chart .area{fill:#a8dcd1;opacity:.85}
.stat-lab svg.chart .bar{fill:#a8dcd1;stroke:#466365;stroke-width:.45}
.stat-lab svg.chart .hot{fill:#ed6a5a;stroke:#466365;stroke-width:.45}
.stat-lab .readout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:10px 0}
.stat-lab .readout>div{border:1px solid var(--line,#c0c8be);padding:8px;border-radius:4px;font-size:.72rem;line-height:1.3;min-width:0}
.stat-lab .readout strong{display:block;font-size:.92rem;margin-top:4px;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.stat-lab .formula{font-size:.81rem;line-height:1.55;border-left:2px solid #a8dcd1;padding:7px 9px;margin-top:6px}
.stat-lab .table{border-collapse:collapse;width:100%;table-layout:fixed;font-size:.71rem}
.stat-lab .table th,.stat-lab .table td{padding:5px 3px;border:1px solid var(--line,#bfc8bd);text-align:center;overflow-wrap:anywhere}
.stat-lab button:focus-visible,.stat-lab input:focus-visible,.stat-lab select:focus-visible{outline:2px solid #ed6a5a;outline-offset:2px}
`;document.head.append(s);
}
window.StudyLabMount=(host,key)=>{
 if(!host||!supported.has(key)||typeof window.openLab!=="function")throw new Error("Unknown or unavailable STAT figure: "+key);
 styles();let cache=caches.get(host);if(!cache){cache=new Map();caches.set(host,cache)}
 let el=cache.get(key);if(!el){el=document.createElement("div");el.className="stat-lab";window.openLab(el,key);if(key==="coin"){const desc=el.querySelector("p");if(desc)desc.textContent=desc.textContent.replace("gold line","coral dashed line").replace("teal trace","granite trace")}cache.set(key,el)}
 host.replaceChildren(el);return el;
};
})();
