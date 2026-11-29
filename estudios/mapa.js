import { books, references } from "./referencias.js";
const css=document.createElement("link");css.rel="stylesheet";css.href=new URL("./mapa.css",import.meta.url).href;document.head.append(css);
const studyId=document.body.dataset.study||null;
const mount=document.querySelector(studyId?"main h2":"#filters");
if(mount){
 const ns="http://www.w3.org/2000/svg";
 const bookIndex=new Map(books.map(([code,name,chapters],i)=>[code,{i,name,chapters}]));
 const width=1200,left=14,right=14,step=(width-left-right)/books.length,baseline=151;
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
 const svgEl=(tag,attrs={},txt)=>{const n=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));if(txt!==undefined)n.textContent=txt;return n;};
 const endpoint=p=>{const b=bookIndex.get(p?.book);if(!b||!Number.isInteger(p.chapter)||p.chapter<1||p.chapter>b.chapters||!Number.isInteger(p.verse)||p.verse<1)return null;const verses=p.chapterVerses||176;if(p.verse>verses)return null;return left+step*(b.i+(p.chapter-1+(p.verse-.5)/verses)/b.chapters);};
 const valid=references.filter(r=>["direct","indirect"].includes(r.type)&&["preliminary","analyzed"].includes(r.status)&&/^SN-\d{3}$/.test(r.study)&&endpoint(r.from)!==null&&endpoint(r.to)!==null);
 const scoped=studyId?valid.filter(r=>r.study===studyId):valid;
 const box=el("section","sn-map");box.id="mapa-biblico";
 box.append(el("h2",null,studyId?"Mapa de conexiones bíblicas":"Mapa general de conexiones bíblicas"));
 box.append(el("p","map-note",studyId?"Referencias directas e indirectas de esta investigación, en una sola línea del canon protestante.":"Referencias acumuladas de las investigaciones, separadas en dos líneas del canon protestante."));
 const tools=el("div","map-tools"), lab=el("label"), preview=document.createElement("input");preview.type="checkbox";preview.checked=true;lab.append(preview,document.createTextNode("Mostrar conexiones preliminares"));tools.append(lab);
 let typeFilter=null;
 if(studyId){const filterLabel=el("label",null,"Tipo de conexión:");typeFilter=document.createElement("select");for(const [value,label] of [["all","Ambas"],["direct","Directas"],["indirect","Indirectas"]]){const o=el("option",null,label);o.value=value;typeFilter.append(o);}filterLabel.append(typeFilter);tools.append(filterLabel);}
 box.append(tools);
 const legend=el("div","map-legend");for(const [kind,label] of [["direct","Directa · línea continua"],["indirect","Indirecta · línea discontinua"]]){const item=el("span"), mark=el("i",kind);mark.setAttribute("aria-hidden","true");item.append(mark,document.createTextNode(label));legend.append(item);}box.append(legend);
 const tally=el("p","map-count");tally.setAttribute("aria-live","polite");box.append(tally);
 box.append(el("p","map-note","66 libros · La posición indica libro, capítulo y comienzo del versículo o rango registrado. Los libros se representan con igual anchura; no es una escala proporcional al número total de versículos. Desliza horizontalmente para recorrer el canon. Las conexiones preliminares no son conclusiones de una investigación."));
 const panels=el("div");box.append(panels);mount.before(box);
 const keyOf=p=>[p.book,p.chapter,p.verse,p.label].join("|");
 function group(rows){const m=new Map();for(const r of rows){const pair=[keyOf(r.from),keyOf(r.to)].sort().join("~");const k=r.type+":"+pair;let g=m.get(k);if(!g){g={type:r.type,from:r.from,to:r.to,rows:[]};m.set(k,g);}g.rows.push(r);}return [...m.values()];}
 function renderPanel(title,rows){
  const panel=el("div","map-panel");panel.append(el("h3",null,title));
  const groups=group(rows);
  const analyzed=groups.filter(g=>g.rows.some(r=>r.status==="analyzed")).length;
  panel.append(el("p","map-count",groups.length+" conexiones · "+analyzed+" analizadas · "+(groups.length-analyzed)+" solo preliminares"));
  const scroll=el("div","map-scroll");scroll.tabIndex=0;scroll.setAttribute("aria-label","Línea bíblica desplazable");
  const svg=svgEl("svg",{viewBox:"0 0 1200 205",class:"map-svg",role:"group","aria-label":title+"; canon protestante de 66 libros"});svg.append(svgEl("title",{},title));
  const arcs=svgEl("g");svg.append(arcs);
  svg.append(svgEl("line",{x1:left,y1:baseline,x2:width-right,y2:baseline,stroke:"currentColor","stroke-opacity":".4","stroke-width":1}));
  books.forEach(([code,name],i)=>{const x=left+i*step;const rect=svgEl("rect",{x:x+.5,y:baseline,width:step-1,height:12,rx:1,class:"axis-book"+(i>=39?" nt":"")});rect.append(svgEl("title",{},name));svg.append(rect,svgEl("text",{x:x+step/2,y:baseline+24,"text-anchor":"middle",class:"book-label"},code));});
  for(const [start,end,label] of [[0,39,"Antiguo Testamento · 39 libros"],[39,66,"Nuevo Testamento · 27 libros"]])svg.append(svgEl("text",{x:left+(start+end)*step/2,y:baseline+43,"text-anchor":"middle",class:"testament-label"},label));
  scroll.append(svg);panel.append(scroll);
  if(!groups.length){panel.append(el("p","map-empty","Todavía no hay conexiones de este tipo registradas para la selección actual."));panels.append(panel);return;}
  const controls=el("div","map-controls"),label=el("label",null,"Seleccionar una conexión"),select=document.createElement("select");select.id="map-select-"+panels.children.length;label.htmlFor=select.id;const placeholder=el("option",null,"Elige un arco o una referencia");placeholder.value="";select.append(placeholder);controls.append(label,select);
  const detail=el("div","map-detail");detail.hidden=true;detail.setAttribute("aria-live","polite");controls.append(detail);panel.append(controls);
  const arcNodes=[];
  function show(index){const g=groups[index];if(!g)return;select.value=String(index);arcNodes.forEach((n,j)=>n.setAttribute("aria-pressed",String(index===j)));detail.replaceChildren();detail.hidden=false;detail.append(el("strong",null,g.from.label+" ↔ "+g.to.label),el("p","map-state",(g.type==="direct"?"Referencia directa":"Referencia indirecta")));
    for(const r of g.rows){const row=el("div");row.append(el("p","map-state",r.study+" · "+(r.status==="analyzed"?"Analizada":"Preliminar")),el("p",null,r.reason),el("p",null,"Límite: "+r.limit));const link=el("a",null,"Consultar "+r.study+" · "+(r.section==="biblical"?"Fundamentos bíblicos":"Análisis hermenéutico"));link.href=studyId?"../"+r.study.toLowerCase()+"/#"+r.section:"estudios/"+r.study.toLowerCase()+"/#"+r.section;row.append(link);detail.append(row);}
  }
  groups.forEach((g,i)=>{
   const x1=endpoint(g.from),x2=endpoint(g.to),distance=Math.abs(x2-x1),rise=Math.min(138,Math.max(18,distance*.28+20+(i%4)*5));
   const direction=x2>=x1?1:-1;const spread=Math.max(8,distance*.36);
   const d="M "+x1+" "+baseline+" C "+(x1+direction*spread*.4)+" "+(baseline-rise)+" "+(x2-direction*spread*.4)+" "+(baseline-rise)+" "+x2+" "+baseline;
   const name=g.from.label+" ↔ "+g.to.label+" · "+(g.type==="direct"?"directa":"indirecta");
   const opt=el("option",null,name);opt.value=String(i);select.append(opt);
   const hit=svgEl("g",{role:"button",tabindex:0,"aria-label":name,"aria-pressed":"false"});
   hit.append(svgEl("title",{},name),svgEl("path",{d,class:"arc "+g.type}),svgEl("path",{d,class:"arc-hit"}));
   hit.addEventListener("click",()=>show(i));hit.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();show(i);}});arcs.append(hit);arcNodes.push(hit);
   svg.append(svgEl("circle",{cx:x1,cy:baseline,r:2.6,class:"end-"+g.type}),svgEl("circle",{cx:x2,cy:baseline,r:2.6,class:"end-"+g.type}));
  });
  select.addEventListener("change",()=>{if(select.value===""){detail.hidden=true;arcNodes.forEach(n=>n.setAttribute("aria-pressed","false"));}else show(Number(select.value));});
  panels.append(panel);
 }
 function render(){panels.replaceChildren();const rows=scoped.filter(r=>preview.checked||r.status==="analyzed").filter(r=>!typeFilter||typeFilter.value==="all"||r.type===typeFilter.value);const unique=group(rows),analyzed=unique.filter(g=>g.rows.some(r=>r.status==="analyzed")).length;tally.textContent=unique.length+" conexiones visibles · "+analyzed+" analizadas · "+(unique.length-analyzed)+" solo preliminares";if(studyId)renderPanel("Referencias de "+studyId,rows);else{renderPanel("Referencias cruzadas directas",rows.filter(r=>r.type==="direct"));renderPanel("Referencias cruzadas indirectas",rows.filter(r=>r.type==="indirect"));}}
 preview.addEventListener("change",render);if(typeFilter)typeFilter.addEventListener("change",render);render();
}
