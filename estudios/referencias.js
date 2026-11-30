// Canon protestante, orden de libros y capítulos según numeración habitual de RV1909.
// Los pasajes se registran por investigación; status: preliminary | analyzed.
// No añadir conexiones como analyzed hasta justificar su fundamento y sus límites.
// Los rangos se sitúan por el versículo inicial. No representa un corpus de versículos.
// Para capítulos completos se utiliza el versículo inicial.
export const books = [
  [
    "Gn",
    "Génesis",
    50
  ],
  [
    "Ex",
    "Éxodo",
    40
  ],
  [
    "Lv",
    "Levítico",
    27
  ],
  [
    "Nm",
    "Números",
    36
  ],
  [
    "Dt",
    "Deuteronomio",
    34
  ],
  [
    "Jos",
    "Josué",
    24
  ],
  [
    "Jue",
    "Jueces",
    21
  ],
  [
    "Rt",
    "Rut",
    4
  ],
  [
    "1 S",
    "1 Samuel",
    31
  ],
  [
    "2 S",
    "2 Samuel",
    24
  ],
  [
    "1 R",
    "1 Reyes",
    22
  ],
  [
    "2 R",
    "2 Reyes",
    25
  ],
  [
    "1 Cr",
    "1 Crónicas",
    29
  ],
  [
    "2 Cr",
    "2 Crónicas",
    36
  ],
  [
    "Esd",
    "Esdras",
    10
  ],
  [
    "Neh",
    "Nehemías",
    13
  ],
  [
    "Est",
    "Ester",
    10
  ],
  [
    "Job",
    "Job",
    42
  ],
  [
    "Sal",
    "Salmos",
    150
  ],
  [
    "Pr",
    "Proverbios",
    31
  ],
  [
    "Ec",
    "Eclesiastés",
    12
  ],
  [
    "Cnt",
    "Cantares",
    8
  ],
  [
    "Is",
    "Isaías",
    66
  ],
  [
    "Jer",
    "Jeremías",
    52
  ],
  [
    "Lm",
    "Lamentaciones",
    5
  ],
  [
    "Ez",
    "Ezequiel",
    48
  ],
  [
    "Dn",
    "Daniel",
    12
  ],
  [
    "Os",
    "Oseas",
    14
  ],
  [
    "Jl",
    "Joel",
    3
  ],
  [
    "Am",
    "Amós",
    9
  ],
  [
    "Abd",
    "Abdías",
    1
  ],
  [
    "Jon",
    "Jonás",
    4
  ],
  [
    "Mi",
    "Miqueas",
    7
  ],
  [
    "Nah",
    "Nahúm",
    3
  ],
  [
    "Hab",
    "Habacuc",
    3
  ],
  [
    "Sof",
    "Sofonías",
    3
  ],
  [
    "Hag",
    "Hageo",
    2
  ],
  [
    "Zac",
    "Zacarías",
    14
  ],
  [
    "Mal",
    "Malaquías",
    4
  ],
  [
    "Mt",
    "Mateo",
    28
  ],
  [
    "Mr",
    "Marcos",
    16
  ],
  [
    "Lc",
    "Lucas",
    24
  ],
  [
    "Jn",
    "Juan",
    21
  ],
  [
    "Hch",
    "Hechos",
    28
  ],
  [
    "Ro",
    "Romanos",
    16
  ],
  [
    "1 Co",
    "1 Corintios",
    16
  ],
  [
    "2 Co",
    "2 Corintios",
    13
  ],
  [
    "Gá",
    "Gálatas",
    6
  ],
  [
    "Ef",
    "Efesios",
    6
  ],
  [
    "Fil",
    "Filipenses",
    4
  ],
  [
    "Col",
    "Colosenses",
    4
  ],
  [
    "1 Ts",
    "1 Tesalonicenses",
    5
  ],
  [
    "2 Ts",
    "2 Tesalonicenses",
    3
  ],
  [
    "1 Ti",
    "1 Timoteo",
    6
  ],
  [
    "2 Ti",
    "2 Timoteo",
    4
  ],
  [
    "Tit",
    "Tito",
    3
  ],
  [
    "Flm",
    "Filemón",
    1
  ],
  [
    "He",
    "Hebreos",
    13
  ],
  [
    "Stg",
    "Santiago",
    5
  ],
  [
    "1 P",
    "1 Pedro",
    5
  ],
  [
    "2 P",
    "2 Pedro",
    3
  ],
  [
    "1 Jn",
    "1 Juan",
    5
  ],
  [
    "2 Jn",
    "2 Juan",
    1
  ],
  [
    "3 Jn",
    "3 Juan",
    1
  ],
  [
    "Jud",
    "Judas",
    1
  ],
  [
    "Ap",
    "Apocalipsis",
    22
  ]
];
// nature describe la relación; role distingue textos centrales de complementarios.
// chapterUrl enlaza a una edición autorizada. support y text son opcionales y requieren fuente verificable.
export const references = [
  {
    "id": "SN-001-R01",
    "study": "SN-001",
    "type": "direct",
    "status": "analyzed",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "Dt",
      "chapter": 14,
      "verse": 1,
      "chapterVerses": 29,
      "label": "Deuteronomio 14:1-2",
      "chapterUrl": "https://ebible.org/spaRV1909/DEU14.htm",
      "role": "complementary",
      "endVerse": 2
    },
    "reason": "Deuteronomio 14:1-2 prohíbe expresamente incisiones y calvicie por el muerto y fundamenta la separación en la identidad de Israel como pueblo santo y elegido. El paralelo con Levítico 19:28 es temático; las raíces hebreas de la sajadura son distintas.",
    "limit": "Deuteronomio 14:1 usa גדד, mientras Levítico 19:28 usa שרט y añade כתבת קעקע. El pasaje confirma el contexto de duelo de las prácticas descritas en Deuteronomio, pero no define por sí solo la marca de Levítico 19:28 ni los tatuajes contemporáneos.",
    "section": "biblical",
    "nature": "Paralelismo temático sobre prácticas corporales de duelo y santidad"
  },
  {
    "id": "SN-001-R02",
    "study": "SN-001",
    "type": "indirect",
    "status": "preliminary",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "Mt",
      "chapter": 5,
      "verse": 17,
      "chapterVerses": 48,
      "label": "Mateo 5:17-20",
      "chapterUrl": "https://ebible.org/spaRV1909/MAT05.htm",
      "role": "complementary",
      "endVerse": 20
    },
    "reason": "Relación de Jesús con la Ley.",
    "limit": "No determina por sí solo la continuidad de cada precepto.",
    "section": "hermeneutics",
    "nature": "Relación doctrinal entre pactos"
  },
  {
    "id": "SN-001-R03",
    "study": "SN-001",
    "type": "indirect",
    "status": "preliminary",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "Hch",
      "chapter": 15,
      "verse": 19,
      "chapterVerses": 41,
      "label": "Hechos 15:19-29",
      "chapterUrl": "https://ebible.org/spaRV1909/ACT15.htm",
      "role": "complementary",
      "endVerse": 29
    },
    "reason": "Decisiones relativas a creyentes gentiles.",
    "limit": "No constituye un inventario exhaustivo de toda conducta moral.",
    "section": "hermeneutics",
    "nature": "Contexto apostólico y aplicación de la Ley"
  },
  {
    "id": "SN-001-R04",
    "study": "SN-001",
    "type": "indirect",
    "status": "preliminary",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "Ro",
      "chapter": 14,
      "verse": 1,
      "chapterVerses": 23,
      "label": "Romanos 14",
      "chapterUrl": "https://ebible.org/spaRV1909/ROM14.htm",
      "role": "complementary",
      "endVerse": 23
    },
    "reason": "Conciencia y trato recíproco en cuestiones discutidas.",
    "limit": "Debe justificarse que la práctica estudiada pertenece al ámbito de estas cuestiones.",
    "section": "hermeneutics",
    "nature": "Principio de conciencia cristiana"
  },
  {
    "id": "SN-001-R05",
    "study": "SN-001",
    "type": "indirect",
    "status": "preliminary",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "1 Co",
      "chapter": 6,
      "verse": 12,
      "chapterVerses": 20,
      "label": "1 Corintios 6:12-20",
      "chapterUrl": "https://ebible.org/spaRV1909/1CO06.htm",
      "role": "complementary",
      "endVerse": 20
    },
    "reason": "Libertad, dominio y pertenencia del cuerpo a Dios.",
    "limit": "El contexto inmediato aborda la inmoralidad sexual; no menciona tatuajes.",
    "section": "hermeneutics",
    "nature": "Principio teológico complementario"
  },
  {
    "id": "SN-001-R06",
    "study": "SN-001",
    "type": "indirect",
    "status": "preliminary",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "1 Co",
      "chapter": 10,
      "verse": 23,
      "chapterVerses": 33,
      "label": "1 Corintios 10:23-33",
      "chapterUrl": "https://ebible.org/spaRV1909/1CO10.htm",
      "role": "complementary",
      "endVerse": 33
    },
    "reason": "Conveniencia, edificación, responsabilidad y gloria de Dios.",
    "limit": "La aplicación a los tatuajes requiere una inferencia contextual.",
    "section": "hermeneutics",
    "nature": "Principio de responsabilidad y edificación"
  },
  {
    "id": "SN-001-R07",
    "study": "SN-001",
    "type": "indirect",
    "status": "preliminary",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "Gá",
      "chapter": 5,
      "verse": 13,
      "chapterVerses": 26,
      "label": "Gálatas 5:13-26",
      "chapterUrl": "https://ebible.org/spaRV1909/GAL05.htm",
      "role": "complementary",
      "endVerse": 26
    },
    "reason": "Libertad responsable, amor y vida según el Espíritu.",
    "limit": "No equivale a una autorización explícita de los tatuajes.",
    "section": "hermeneutics",
    "nature": "Principio de libertad cristiana"
  },
  {
    "id": "SN-001-R08",
    "study": "SN-001",
    "type": "direct",
    "status": "analyzed",
    "from": {
      "book": "Lv",
      "chapter": 19,
      "verse": 28,
      "chapterVerses": 37,
      "label": "Levítico 19:28",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV19.htm",
      "role": "principal"
    },
    "to": {
      "book": "Lv",
      "chapter": 21,
      "verse": 5,
      "chapterVerses": 24,
      "label": "Levítico 21:5",
      "chapterUrl": "https://ebible.org/spaRV1909/LEV21.htm",
      "role": "complementary"
    },
    "reason": "Repite para los sacerdotes la prohibición de realizar incisiones en la carne y utiliza la misma familia léxica שרט (H8295/H8296), junto con el término בשר.",
    "limit": "Levítico 21:5 no repite la cláusula כְּתֹבֶת קַעֲקַע ni expresa en el texto masorético «por un muerto» en la cláusula de las incisiones. No demuestra por sí solo la finalidad histórica de la segunda cláusula de Levítico 19:28.",
    "section": "biblical",
    "nature": "Paralelismo léxico y aplicación sacerdotal de la prohibición de sajaduras"
  },
  {
    "id": "SN-001-R09",
    "study": "SN-001",
    "type": "direct",
    "status": "analyzed",
    "from": {
      "book": "Dt",
      "chapter": 14,
      "verse": 1,
      "chapterVerses": 29,
      "label": "Deuteronomio 14:1",
      "chapterUrl": "https://ebible.org/spaRV1909/DEU14.htm",
      "role": "principal"
    },
    "to": {
      "book": "1 R",
      "chapter": 18,
      "verse": 28,
      "chapterVerses": 46,
      "label": "1 Reyes 18:28",
      "chapterUrl": "https://ebible.org/spaRV1909/1KI18.htm",
      "role": "complementary"
    },
    "reason": "Ambos pasajes emplean גדד (H1413) para incisiones; Dt 14:1 las prohíbe por un muerto y 1 R 18:28 las describe como costumbre cultual de los profetas de Baal.",
    "limit": "Coincidencia léxica con contextos diferentes; ninguno de los dos pasajes contiene כתבת קעקע.",
    "section": "biblical",
    "nature": "Paralelismo léxico directo con contraste funerario y cultual"
  }
];

// Cobertura real: registrar solo versículos efectivamente examinados, no contexto consultado.
// Esquema: {study:"SN-001",book:"Lv",chapter:19,verse:28,endVerse:28,chapterVerses:37,status:"analyzed",section:"exegesis",reason:"Justificación del análisis"}.
// Cada rango corresponde a un solo capítulo; dividir rangos de varios capítulos.
export const verseCoverage = [
  {
    study: "SN-001",
    book: "Lv",
    chapter: 19,
    verse: 28,
    endVerse: 28,
    chapterVerses: 37,
    status: "analyzed",
    section: "exegesis",
    reason: "Análisis textual, lingüístico y exegético preliminar de las dos cláusulas de Levítico 19:28; la finalidad histórica y la aplicación contemporánea siguen abiertas."
  },
  {
    study: "SN-001",
    book: "Lv",
    chapter: 21,
    verse: 5,
    endVerse: 5,
    chapterVerses: 24,
    status: "analyzed",
    section: "exegesis",
    reason: "Análisis textual, lingüístico y comparativo con Levítico 19:28; se examinó la prohibición sacerdotal de incisiones y sus límites respecto de la cláusula sobre marcas corporales. Los versículos 21:1-4 y 21:6 se consultaron solo como contexto."
  },
  {
    "study": "SN-001",
    "book": "Dt",
    "chapter": 14,
    "verse": 1,
    "endVerse": 2,
    "chapterVerses": 29,
    "status": "analyzed",
    "section": "exegesis",
    "reason": "Análisis textual, lingüístico, versional y exegético de las dos prohibiciones de duelo y su motivación en la identidad santa y elección de Israel. Se registraron las diferencias de la Septuaginta, Vulgata y Peshitta y el comentario de David Guzik."
  },
  {
    "study": "SN-001",
    "book": "1 R",
    "chapter": 18,
    "verse": 28,
    "endVerse": 28,
    "chapterVerses": 46,
    "status": "analyzed",
    "section": "exegesis",
    "reason": "Análisis de la raíz גדד, versiones antiguas, costumbre cultual y comparación con Dt 14:1. Se consultó 18:20-29 como contexto."
  }
];
