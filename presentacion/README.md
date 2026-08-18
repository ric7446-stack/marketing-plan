# Consultores Security SAS — Propuesta de Erradicación y Sustitución

**Entregable:** `CONSULTORES_SECURITY_SAS_Propuesta_Erradicacion.pptx` — 27 diapositivas, 16:9.

Todas las diapositivas llevan la marca **CONSULTORES SECURITY SAS** en el encabezado.

## Estructura

| # | Diapositiva |
|---|---|
| 01 | Portada — Propuesta Logística y Operativa Integral |
| 02 | Contenido de la propuesta (8 módulos) |
| 03 | Resumen ejecutivo — problema, solución, resultado |
| 04 | El desafío territorial — área afectada por coca 2012–2019 (SIMCI) |
| 05 | Marco legal y misión estratégica |
| 06 | La política integral "Ruta Futuro" — Modalidad II |
| 07 | Evolución táctica: institucionalización de los GME |
| 08 | El núcleo táctico: 1 GME = 21 integrantes |
| 09 | Perfiles, requisitos y remuneración (SMMLV) |
| 10 | Estructura administrativa y profesional de soporte |
| 11 | Organización operativa y de logística (organigrama) |
| 12 | Ecosistema operacional y de seguridad |
| 13 | El desafío administrativo de la contratación directa |
| 14 | Alcance integral del contrato logístico (UNSPSC) |
| 15 | Especificaciones técnicas mínimas: EPP y dotación |
| 16 | Logística de campaña, alimentación y movilidad |
| 17 | SST: ruta de ingreso seguro |
| 18 | Mantenimiento del SG-SST en terreno |
| 19 | Metas de producción y eficiencia logística |
| 20 | Registro de campo: Núcleo 2001-131 (bitácora completa) |
| 21 | Medición GPS, trazabilidad y cadena de evidencia |
| 22 | Presupuesto y marco financiero |
| 23 | Matriz de riesgos y estrategias de mitigación |
| 24 | Fase II — Programa integral de sustitución productiva |
| 25 | Modelo agroforestal y agricultura digital |
| 26 | Presupuesto del programa de sustitución y cronograma |
| 27 | Cierre — Garantía de ejecución estratégica |

## Fuentes de contenido

- `erradicacion_6.pptx` y `Strategic_Eradication_Logistics_6.pptx` — marco legal, cifras operativas, presupuesto de contratación, especificaciones técnicas.
- `PROPUESTA_JHMG.docx` — programa de sustitución productiva en Nariño (Fase II).
- Bitácora de campo del Núcleo 2001-131 y registro GPS — evidencia de ejecución.

## Regenerar el archivo

```bash
cd generador
npm install pptxgenjs
node deck.js
```

`lib.js` contiene la paleta, la tipografía y los componentes reutilizables (tarjetas,
insignias, tablas). `assets/` contiene los fondos topográficos generados y las
fotografías de operación.
