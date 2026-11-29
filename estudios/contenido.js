// Contenido editorial de las investigaciones, organizado por identificador.
// Incorporar únicamente contenido investigado, con sus fuentes y estado real.
// Ejemplo de formato: "SN-001": {status:"draft",sections:{answer:"Texto...",sources:"Referencias..."}}
window.SN_STUDIES = {};

// Campos opcionales de cada investigación:
// status: "draft" | "published"; publishedAt, revisedAt: fechas ISO.
// sections: texto por clave de apartado; blocks: objeto con listas por apartado.
// Bloques: {kind:"text", label:"...", text:"..."} o
// {kind:"table", label:"...", headers:["..."], rows:[["..."]]} o
// {kind:"links", label:"...", items:[{title:"...",url:"..."}]}.
// label puede identificar "Texto bíblico", "Inferencia interpretativa",
// "Evidencia histórica", "Postura confesional", u otro encabezado pertinente.
// No insertar HTML sin revisar; los bloques se renderizan como texto seguro.
