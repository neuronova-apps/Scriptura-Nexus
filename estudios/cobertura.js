// Conteo de versículos únicos, independiente de los arcos. Solo la cobertura explícita se considera analizada.
export function summarizeCoverage(books,references,verseCoverage,studyId=null){
 const index=new Map(books.map(([code,name,chapters],i)=>[code,{chapters,i}]));
 const validStudy=id=>/^SN-(?:00[1-9]|0[1-9][0-9]|10[0-9]|11[0-8])$/.test(id)&&(!studyId||id===studyId);
 const analyzed=new Set(),identified=new Set();
 function add(set,p){
  const b=index.get(p?.book),end=p?.endVerse??p?.verse;
  if(!b||!Number.isInteger(p.chapter)||p.chapter<1||p.chapter>b.chapters||!Number.isInteger(p.chapterVerses)||p.chapterVerses<1||p.chapterVerses>176||!Number.isInteger(p.verse)||!Number.isInteger(end)||p.verse<1||end<p.verse||end>p.chapterVerses||(p.endChapter!==undefined&&p.endChapter!==p.chapter))return;
  for(let v=p.verse;v<=end;v++)set.add(p.book+"|"+p.chapter+"|"+v);
 }
 for(const r of references){if(!validStudy(r.study)||!["direct","indirect"].includes(r.type)||!["preliminary","analyzed"].includes(r.status))continue;add(identified,r.from);add(identified,r.to);}
 for(const p of verseCoverage){if(!validStudy(p.study)||p.status!=="analyzed"||!["biblical","linguistic","historical","exegesis","hermeneutics","positions","evidence","conclusions"].includes(p.section)||typeof p.reason!=="string"||!p.reason.trim())continue;add(analyzed,p);}
 const pending=[...identified].filter(v=>!analyzed.has(v));
 const old=[...analyzed].filter(v=>index.get(v.split("|")[0]).i<39).length;
 return {analyzed:analyzed.size,pending:pending.length,old,new:analyzed.size-old,books:new Set([...analyzed].map(v=>v.split("|")[0])).size};
}
