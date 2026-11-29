"use strict";
(function(){
 const id=document.body.dataset.study;
 const research=window.SN_STUDIES?.[id];
 const cards=Array.from(document.querySelectorAll(".analysis-card"));
 const node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=String(text);return n;};
 function renderBlock(block){
  if(!block||typeof block!=="object")return null;
  const wrap=node("section");wrap.className="editorial-block";
  if(block.label)wrap.append(node("h3",block.label));
  if(block.kind==="text"&&typeof block.text==="string"){wrap.append(node("p",block.text));}
  else if(block.kind==="table"&&Array.isArray(block.headers)&&Array.isArray(block.rows)){
   const sc=node("div");sc.className="editorial-table-scroll";sc.tabIndex=0;sc.setAttribute("aria-label",block.label||"Tabla de investigación");
   const t=node("table"),head=node("thead"),tr=node("tr");for(const h of block.headers){const th=node("th",h);th.scope="col";tr.append(th);}head.append(tr);t.append(head);
   const body=node("tbody");for(const row of block.rows){if(!Array.isArray(row)||row.length!==block.headers.length)continue;const r=node("tr");for(const cell of row)r.append(node("td",cell));body.append(r);}t.append(body);sc.append(t);wrap.append(sc);
  }else if(block.kind==="links"&&Array.isArray(block.items)){
   const list=node("ul");for(const item of block.items){if(!item||typeof item.url!=="string"||!(/^(https:\/\/|\.\.\/|#)/i.test(item.url)))continue;const li=node("li"),a=node("a",item.title||item.url);a.href=item.url;if(item.url.startsWith("https://")){a.target="_blank";a.rel="noopener noreferrer";}li.append(a);list.append(li);}wrap.append(list);
  }else return null;
  return wrap;
 }
 if(research){
  const status=document.getElementById("study-status");
  status.textContent=research.status==="published"?"Investigación publicada.":"Investigación en desarrollo. Las conclusiones pueden cambiar.";
  const dates=[["Publicación",research.publishedAt],["Última revisión",research.revisedAt]].filter(([,date])=>typeof date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(date));if(dates.length){const meta=node("p",dates.map(([name,date])=>name+": "+date).join(" · "));meta.className="count";status.after(meta);}
  for(const card of cards){
   const value=research.sections?.[card.id];
   if(card.id!=="question"&&typeof value==="string"&&value.trim()){
    card.querySelector("[data-content]").textContent=value;
    card.querySelector("[data-state]").textContent=research.status==="published"?"Contenido disponible":"Contenido preliminar";
   }
   const blocks=research.blocks?.[card.id];if(card.id!=="question"&&Array.isArray(blocks)){const rendered=blocks.map(renderBlock).filter(Boolean);if(rendered.length){if(!(typeof value==="string"&&value.trim()))card.querySelector("[data-content]").hidden=true;card.querySelector(".card-content").append(...rendered);card.querySelector("[data-state]").textContent=research.status==="published"?"Contenido disponible":"Contenido preliminar";}}
  }
 }
 document.getElementById("study-actions").hidden=false;
 document.getElementById("expand").addEventListener("click",()=>cards.forEach(card=>card.open=true));
 document.getElementById("collapse").addEventListener("click",()=>cards.forEach(card=>card.open=false));
 function openSection(){const key=location.hash.slice(1);const card=cards.find(c=>c.id===key);if(card){card.open=true;card.scrollIntoView({block:"start"});}}
 window.addEventListener("hashchange",openSection);openSection();
})();

// Componente compartido por los 80 subaccesos, sin duplicar las páginas.
import("./mapa.js").catch(error=>console.error("No se pudo cargar el mapa bíblico",error));
