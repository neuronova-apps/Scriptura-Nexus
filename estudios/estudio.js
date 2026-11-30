"use strict";
(function(){
 const id=document.body.dataset.study;
 const research=window.SN_STUDIES?.[id];
 const cards=Array.from(document.querySelectorAll(".analysis-card"));
 const plan=window.SN_RESEARCH_PLAN?.[id];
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
 // Declaración común visible en todos los subaccesos.
 const norm=node("p","Fundamento normativo: 66 libros del canon protestante. Las fuentes complementarias no poseen autoridad canónica dentro de SN. ");
 norm.className="canon-note";const method=node("a","Consultar metodología");method.href="../../#metodologia";norm.append(method);document.querySelector("#study-status").before(norm);
 const purpose=node("p","Propósito de esta investigación: comprender las enseñanzas bíblicas y favorecer el discernimiento personal. No pretende juzgar la condición espiritual, la salvación o la condenación de las personas. ");
 purpose.className="canon-note";const principleLink=node("a","Consultar fundamentos metodológicos");principleLink.href="../../#metodologia";purpose.append(principleLink);norm.after(purpose);
 // Las lecturas de partida son insumos, no conclusiones ni conexiones analizadas.
 if(plan){
  function appendPlan(key,title,lines){const card=cards.find(c=>c.id===key);if(!card||!lines.length)return;const block=node("section");block.className="editorial-block research-plan";block.append(node("h3",title));for(const line of lines)block.append(node("p",line));card.querySelector(".card-content").append(block);}
  if(plan.initialPassages)appendPlan("biblical","Pasajes bíblicos iniciales",[plan.initialPassages,"Puntos de partida para investigar; todavía no constituyen resultados ni referencias cruzadas analizadas."]);
  if(plan.scopeNote)appendPlan("question","Delimitación de la investigación",[plan.scopeNote]);
  if(plan.comparisonPassages?.length)appendPlan("biblical","Pasajes del canon protestante para contrastar", [...plan.comparisonPassages,"Referencias de trabajo pendientes de análisis."]);
  if(plan.complementary?.length)appendPlan("sources","Lecturas complementarias no canónicas para SN",[...plan.complementary,"Se consultan únicamente para comprender antecedentes, preguntas y posturas de otras tradiciones. No pertenecen al canon de SN, no tienen autoridad normativa y no se incorporan a los mapas bíblicos. La respuesta se fundamentará en los 66 libros."]);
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

 // La matriz organiza cada matiz de la pregunta principal sin crear tarjetas adicionales.
 const subquestions=window.SN_SUBQUESTIONS?.[id]||[];
 if(subquestions.length){
  const questionCard=cards.find(c=>c.id==="question"), evidenceCard=cards.find(c=>c.id==="evidence");
  const planned=node("section");planned.className="editorial-block research-plan";
  planned.append(node("h3","Subcuestiones de investigación"),node("p","Preguntas orientadoras que delimitan matices pertinentes. No son conclusiones y podrán precisarse durante el análisis."));
  const list=node("ol");for(const sq of subquestions){const li=node("li",sq.id+". "+sq.question);list.append(li);}planned.append(list);questionCard.querySelector(".card-content").append(planned);
  const evidence=research?.subquestions||{};
  const table=renderBlock({kind:"table",label:"Matriz de análisis por subcuestión",headers:["Código y subcuestión","Fundamentos bíblicos","Evidencias y objeciones","Respuesta y límites","Criterio C01–C08","Grado de respaldo"],rows:subquestions.map(sq=>{const row=evidence[sq.id]||{};const field=k=>typeof row[k]==="string"&&row[k].trim()?row[k]:"Pendiente de análisis";return [sq.id+". "+sq.question,field("passages"),field("evidence"),field("answer"),field("criteria"),Number.isInteger(row.support)&&row.support>=1&&row.support<=5&&typeof row.supportReason==="string"&&row.supportReason.trim()?row.support+"/5 · "+row.supportReason:"No asignado"];})});
  if(table){table.prepend(node("p","Cada fila se completará con evidencia verificable del canon protestante, contraargumentos pertinentes y una valoración justificada. No se asignan resultados anticipados."));evidenceCard.querySelector(".card-content").append(table);}
 }
 document.getElementById("study-actions").hidden=false;
 document.getElementById("expand").addEventListener("click",()=>cards.forEach(card=>card.open=true));
 document.getElementById("collapse").addEventListener("click",()=>cards.forEach(card=>card.open=false));
 function openSection(){const key=location.hash.slice(1);const card=cards.find(c=>c.id===key);if(card){card.open=true;card.scrollIntoView({block:"start"});}}
 window.addEventListener("hashchange",openSection);openSection();
})();

// Componente compartido por los 118 subaccesos, sin duplicar las páginas.
import("./mapa.js").catch(error=>console.error("No se pudo cargar el mapa bíblico",error));
