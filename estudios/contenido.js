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

// Datos de planificación aprobados en el README. No son resultados ni referencias cruzadas analizadas.
window.SN_RESEARCH_PLAN = {
  "SN-081": {
    "initialPassages": "1 Corintios 6:18-20; 7:2; Hebreos 13:4"
  },
  "SN-082": {
    "initialPassages": "Levítico 18:22; Romanos 1:26-27; 1 Corintios 6:9-11"
  },
  "SN-083": {
    "initialPassages": "Proverbios 13:11; 28:20-22; 1 Timoteo 6:9-10"
  },
  "SN-084": {
    "initialPassages": "1 Corintios 6:12, 19-20; Gálatas 5:22-23"
  },
  "SN-085": {
    "initialPassages": "Éxodo 22:2-3; Mateo 5:38-44; Lucas 22:35-38"
  },
  "SN-086": {
    "initialPassages": "Romanos 13:1-7; Hechos 5:29; Daniel 3"
  },
  "SN-087": {
    "initialPassages": "Filipenses 4:8; 1 Corintios 10:23; Colosenses 3:16"
  },
  "SN-092": {
    "initialPassages": "Éxodo 21:22-25; Salmos 139:13-16; Lucas 1:41-44"
  },
  "SN-094": {
    "initialPassages": "Proverbios 22:24-25; Romanos 12:18; 2 Timoteo 3:1-5"
  },
  "SN-095": {
    "initialPassages": "Mateo 5:43-48; Lucas 10:25-37; Romanos 12:9-21"
  },
  "SN-115": {
    "initialPassages": "Éxodo 1:15-21; Josué 2; Hebreos 11:31; Efesios 4:25",
    "complementary": [
      "Judit 9:9-13; 11"
    ]
  },
  "SN-116": {
    "initialPassages": "Deuteronomio 19:15-21; Proverbios 18:17; Juan 7:51",
    "complementary": [
      "Relato de Susana (adición a Daniel, capítulo 13 en ediciones católicas)"
    ]
  },
  "SN-098": {
    "initialPassages": "Romanos 1:18-20; 2:12-16; Juan 14:6; Hechos 4:12"
  },
  "SN-107": {
    "initialPassages": "Juan 3:3-8; Ezequiel 36:25-27; Tito 3:5"
  },
  "SN-111": {
    "initialPassages": "Proverbios 10:2; Daniel 4:27; Efesios 2:8-10; 1 Juan 1:7-9",
    "complementary": [
      "Tobías 12:8-9; Eclesiástico 3:30"
    ]
  },
  "SN-118": {
    "initialPassages": "1 Samuel 21:1-6; Mateo 12:1-14; Marcos 2:27",
    "complementary": [
      "1 Macabeos 2:29-41"
    ]
  },
  "SN-096": {
    "initialPassages": "Génesis 6:6; Números 23:19; Jonás 3:10; Malaquías 3:6"
  },
  "SN-106": {
    "initialPassages": "Juan 1:14-18; 3:16; Colosenses 1:15-17; Hebreos 1"
  },
  "SN-088": {
    "initialPassages": "2 Corintios 6:14; 1 Corintios 7:12-16, 39"
  },
  "SN-089": {
    "initialPassages": "Efesios 5:21-33; Colosenses 3:18-19; 1 Pedro 3:1-7"
  },
  "SN-090": {
    "initialPassages": "Génesis 1:28; Salmos 127:3-5; 1 Corintios 7"
  },
  "SN-091": {
    "initialPassages": "Génesis 1:28; 38:8-10; 1 Corintios 7:3-5"
  },
  "SN-093": {
    "initialPassages": "Proverbios 13:24; 22:15; 23:13-14; Efesios 6:4"
  },
  "SN-114": {
    "initialPassages": "1 Corintios 7:5; 1 Pedro 3:7; Santiago 5:16",
    "complementary": [
      "Tobías 8:4-8"
    ]
  },
  "SN-097": {
    "initialPassages": "Juan 9:31; Hechos 10:1-4; Lucas 18:9-14"
  },
  "SN-099": {
    "initialPassages": "Mateo 26:39; Santiago 4:3; 2 Corintios 12:7-9; 1 Juan 5:14"
  },
  "SN-100": {
    "initialPassages": "Génesis 22:1; Santiago 1:2-4, 13-15; 1 Corintios 10:13"
  },
  "SN-101": {
    "initialPassages": "Marcos 9:24; Mateo 14:28-31; Juan 20:24-29"
  },
  "SN-103": {
    "initialPassages": "Salmos 42; 2 Corintios 5:7; Hebreos 11:1-6"
  },
  "SN-104": {
    "initialPassages": "Génesis 1:26-27; 9:6; Colosenses 3:10; Santiago 3:9"
  },
  "SN-105": {
    "initialPassages": "Génesis 2:7; Mateo 10:28; 1 Tesalonicenses 5:23; Hebreos 4:12"
  },
  "SN-112": {
    "initialPassages": "Romanos 2:4-5; 6:1-2; Hebreos 3:7-15",
    "complementary": [
      "Eclesiástico 5:4-8"
    ]
  },
  "SN-117": {
    "initialPassages": "Daniel 3; Mateo 10:28-33; Hebreos 11:35-38; Apocalipsis 2:10",
    "complementary": [
      "2 Macabeos 7"
    ]
  },
  "SN-102": {
    "initialPassages": "Job 1-2; Juan 9:1-3; Lucas 13:1-5"
  },
  "SN-113": {
    "initialPassages": "Salmos 19:1-4; Romanos 1:19-23; Hechos 17:24-29",
    "complementary": [
      "Sabiduría 13:1-9"
    ]
  },
  "SN-108": {
    "initialPassages": "Apocalipsis 13:11-18; 14:9-12; Deuteronomio 6:6-8"
  },
  "SN-109": {
    "initialPassages": "Mateo 17:1-8; Lucas 16:19-31; Lucas 24:13-35; 1 Corintios 15:35-49"
  },
  "SN-110": {
    "initialPassages": "Mateo 22:23-33; Marcos 12:18-27; Lucas 20:27-40"
  },
  "SN-030": {
    "initialPassages": "Deuteronomio 24:1-4; Malaquías 2:13-16; Mateo 5:31-32; 19:3-12; Marcos 10:2-12; 1 Corintios 7:10-16, 39",
    "scopeNote": "Cada cuestión tendrá tratamiento diferenciado dentro de la misma investigación; no se interpretará la permanencia matrimonial como obligación de exponerse a violencia."
  },
  "SN-054": {
    "complementary": [
      "2 Macabeos 12:38-46"
    ],
    "comparisonPassages": [
      "Hebreos 9:27; Lucas 16:19-31; 2 Corintios 5:10; 2 Timoteo 1:16-18"
    ]
  },
  "SN-055": {
    "complementary": [
      "2 Macabeos 12:38-46"
    ],
    "comparisonPassages": [
      "Hebreos 9:27; Lucas 16:19-31; 2 Corintios 5:10; 2 Timoteo 1:16-18"
    ]
  },
  "SN-045": {
    "complementary": [
      "2 Macabeos 15:12-16",
      "Tobías 12:12-15"
    ],
    "comparisonPassages": [
      "1 Timoteo 2:1-5; Hebreos 7:25; Apocalipsis 5:8",
      "Apocalipsis 8:3-4; Hebreos 1:14"
    ]
  },
  "SN-067": {
    "complementary": [
      "Tobías 12:12-15"
    ],
    "comparisonPassages": [
      "Apocalipsis 8:3-4; Hebreos 1:14"
    ]
  },
  "SN-063": {
    "complementary": [
      "Eclesiástico 15:11-20"
    ],
    "comparisonPassages": [
      "Deuteronomio 30:19; Romanos 9; Santiago 1:13-15"
    ]
  },
  "SN-033": {
    "complementary": [
      "Sabiduría 3:1-9"
    ],
    "comparisonPassages": [
      "Lucas 16:19-31; Filipenses 1:21-23; Apocalipsis 6:9-11"
    ]
  },
  "SN-044": {
    "complementary": [
      "Eclesiástico 28:1-7"
    ],
    "comparisonPassages": [
      "Mateo 6:14-15; 18:21-35; Efesios 4:31-32"
    ]
  },
  "SN-080": {
    "complementary": [
      "Eclesiástico 3:1-16"
    ],
    "comparisonPassages": [
      "Éxodo 20:12; Efesios 6:1-4; Colosenses 3:20-21"
    ]
  },
  "SN-073": {
    "complementary": [
      "2 Macabeos 7:28"
    ],
    "comparisonPassages": [
      "Génesis 1:1; Juan 1:3; Hebreos 11:3"
    ]
  },
  "SN-021": {
    "complementary": [
      "Sabiduría 2:12-20"
    ],
    "comparisonPassages": [
      "Isaías 53; Salmos 22; Mateo 27:39-43"
    ]
  },
  "SN-022": {
    "complementary": [
      "Sabiduría 2:12-20"
    ],
    "comparisonPassages": [
      "Isaías 53; Salmos 22; Mateo 27:39-43"
    ]
  }
};
