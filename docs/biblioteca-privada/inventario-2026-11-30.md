# Inventario de respaldo privado — 2026-11-30

Este registro contiene exclusivamente metadatos de control. No contiene textos bíblicos ni definiciones de diccionarios. El repositorio es público; los materiales privados no deben añadirse a ninguna rama, artefacto de CI ni despliegue. Los ZIP se han generado fuera del repositorio y deben conservarse en almacenamiento privado.

## Lotes verificados

| Lote | Archivos | Bytes del ZIP | SHA-256 |
|---|---:|---:|---|
| 01_biblias_es | 17 | 69156766 | `a4e0a8773d6e786535431d304cda863bb37b3b93a1b87a4b763de415cb220e82` |
| 02_griego_NT | 33 | 9355897 | `eb2d41a08f9f2f4e57c9ce0db8e3c709f391aa214fb571c945a19f255183091c` |
| 03_griego_AT | 6 | 18442203 | `917644a0a404a0079babda4a813ff91638370744d73feaec2b32412d6a954cab` |
| 04_hebreo_AT | 2 | 4627956 | `2f32b538163188a8422b12449925c4558dea7619890c615c1f478a5931679d41` |
| 05_strong | 8 | 9795701 | `0a3865e16d57fc6bdc5d6476b1f5506f6d1825ca307f3bba05811a6a0d624952` |

Total: 66 archivos. Cada archivo interno se volvió a leer y su SHA-256 coincidió con el original disponible. Todos los ZIP superaron la comprobación CRC. El paquete general contiene los cinco lotes, un manifiesto individual y una guía de restauración.

- SHA-256 del paquete general: `22f74887ea212521a5eaefe25883722966f87958146a71f5393cca16966ae87e`.
- SHA-256 del manifiesto: `4449921f0f0638982eba6485863def4e685f75e78ab002436f0600c7b709b5ae`.

## Estado de recopilación (registro previo, no nueva auditoría editorial)

- Español: diez versiones normalizadas; se preservan también los insumos y derivados disponibles.
- Griego NT WH+: 27 libros recopilados; TR+ en formato BBLX pendiente de extracción. Las copias repetidas y exportaciones dañadas se preservan como evidencia, no como texto canónico.
- Griego AT: registrar 1 Reyes 3:1 y 14:1–20 como ausentes en la fuente; verificar cobertura de Zacarías después de 1:17. Génesis inicial recuperado según revisión previa.
- Hebreo AT: registrar Joel 4 como ausente en la numeración hebrea; revisar duplicaciones antes de consolidar.
- Strong hebreo y arameo: alcance reportado H1–H4406, faltantes H2603, H3400, H3672; revisar H1699 (dos registros), H1662–H1667 (solapamiento) y H4187 (entrada sin número impreso). Pendiente H4407–H8674 y diccionario griego G1–G5624.

## Protocolo de conservación y futura importación

1. Mantener originales inmutables fuera del repositorio público.
2. Verificar hashes antes y después de cada traslado; conservar el manifiesto.
3. Separar originales, derivados normalizados e incidencias. No rellenar faltantes ni deduplicar lecturas diferentes automáticamente.
4. Mantener referencias y versificación originales, identificadores Strong, caracteres Unicode, marcas editoriales y procedencia. Registrar transformaciones de forma reversible.
5. Importar por lote a un entorno privado y revisar los resultados antes de integrar al lector. No publicar recursos sin comprobar permisos.
6. Un respaldo exacto de bytes no equivale a una validación lingüística, editorial ni jurídica del contenido.

Limitación: el snapshot abarca los archivos disponibles al momento de la operación; algunos PDF/EPUB iniciales de traducciones no estaban montados. Los archivos privados no se han transferido a GitHub. La descarga y conservación en almacenamiento privado siguen siendo necesarias. No se modifica la aplicación ni se inicia ningún despliegue mediante este documento.
