"use strict";
(function(){
 const id=document.body.dataset.study;
 const research=window.SN_STUDIES?.[id];
 const cards=Array.from(document.querySelectorAll(".analysis-card"));
 if(research){
  const status=document.getElementById("study-status");
  status.textContent=research.status==="published"?"Investigación publicada.":"Investigación en desarrollo. Las conclusiones pueden cambiar.";
  for(const card of cards){
   const value=research.sections?.[card.id];
   if(card.id!=="question"&&typeof value==="string"&&value.trim()){
    card.querySelector("[data-content]").textContent=value;
    card.querySelector("[data-state]").textContent=research.status==="published"?"Contenido disponible":"Contenido preliminar";
   }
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
