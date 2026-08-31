const pptxgen = require("pptxgenjs");
const L = require("./lib.js");
const {C,F} = L;
const p = new pptxgen();
p.layout = "LAYOUT_WIDE";
p.author = "Consultores Security SAS";
p.company = "Consultores Security SAS";
p.title = "Propuesta Integral de Erradicacion Manual y Sustitucion Productiva";
let S;

/* ── 1 · PORTADA ─────────────────────────────────────────── */
S = p.addSlide(); L.base(S, "bg_title.png");
S.addText("CONSULTORES SECURITY SAS", { x:0.75, y:0.62, w:7.0, h:0.36, fontFace:F.h, fontSize:16, bold:true, color:C.lime, charSpacing:3.2, margin:0 });
S.addShape("roundRect", { x:0.75, y:1.16, w:1.55, h:0.30, rectRadius:0.07, fill:{color:C.lime}, line:{type:"none"} });
S.addText("2020 – 2025", { x:0.75, y:1.16, w:1.55, h:0.30, fontFace:F.h, fontSize:10.5, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("Propuesta Logística\ny Operativa Integral", { x:0.75, y:1.90, w:8.2, h:1.95, fontFace:F.h, fontSize:48, bold:true, color:C.ink, lineSpacing:52, margin:0, valign:"top" });
S.addText("Erradicación Manual Forzada de Cultivos Ilícitos y Programa de Sustitución Productiva Sostenible", { x:0.78, y:3.92, w:8.0, h:0.86, fontFace:F.b, fontSize:19, color:C.limeHot, margin:0, valign:"top" });
S.addText("Un ecosistema integral de despliegue táctico, protección humana, cumplimiento normativo y transición productiva legal.", { x:0.78, y:4.86, w:7.6, h:0.72, fontFace:F.b, fontSize:13, color:C.muted, margin:0, valign:"top" });
[["4.450","hombres en terreno"],["$29.619,8","millones COP"],["130.000","hectáreas meta"]].forEach((d,i)=>{
  const x = 0.78 + i*2.62;
  S.addText(d[0], { x, y:5.72, w:2.4, h:0.46, fontFace:F.h, fontSize:24, bold:true, color:C.lime, margin:0, valign:"middle" });
  S.addText(d[1], { x, y:6.16, w:2.4, h:0.30, fontFace:F.b, fontSize:10.5, color:C.muted, margin:0, valign:"middle" });
});
L.card(S, { x:9.62, y:5.40, w:3.10, h:1.28, fill:"08240F", line:C.border });
S.addText("Presentación Ejecutiva", { x:9.82, y:5.58, w:2.7, h:0.28, fontFace:F.h, fontSize:11.5, bold:true, color:C.limeHot, margin:0 });
S.addText("Modelo de Transformación Institucional\nDIRAN · ALFM · Fuerza Pública", { x:9.82, y:5.88, w:2.7, h:0.62, fontFace:F.b, fontSize:9.5, color:C.muted, margin:0 });
S.addNotes("Portada. Consultores Security SAS presenta la propuesta integral: erradicación manual forzada más sustitución productiva sostenible.");

/* ── 2 · AGENDA ──────────────────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Contenido de la Propuesta", "Ocho módulos que recorren el marco legal, la arquitectura operativa, la ejecución en terreno, la estructura financiera y la transición productiva.");
const ag = [
 ["01","Marco Legal y Estratégico","Constitución Art. 218, Ley 30/1986, Decreto Ley 423/1987, Resolución 00593, Ruta Futuro y Punto 4 del Acuerdo de Paz."],
 ["02","Diagnóstico Territorial","Evolución del área afectada por coca 2012–2019 según SIMCI y dimensionamiento de la meta nacional."],
 ["03","Arquitectura del GME","El grupo móvil de 21 integrantes, perfiles, requisitos, remuneración y estructura organizacional completa."],
 ["04","Ecosistema de Seguridad","2.226 civiles GME y 2.224 efectivos policiales: CASEG, EMCAR/DICAR y UNADI en coordinación permanente."],
 ["05","Alcance del Contrato","Módulos UNSPSC: recursos humanos, movilidad, equipamiento, seguridad industrial y soporte tecnológico."],
 ["06","SST, Aptitud Física y Especificaciones","Ruta de ingreso seguro, estándar de aptitud física, acondicionamiento previo al despliegue, EPP certificado y SG-SST en terreno."],
 ["07","Ejecución y Evidencia","Registro de campo del Núcleo 2001-131, medición GPS, rendimiento por GME y validación satelital SIMCI/SIIMA."],
 ["08","Sustitución Productiva","Programa a 5 años en Nariño: 10.000 familias, 20.000 hectáreas y sistemas agroforestales inteligentes."]
];
ag.forEach((a,i)=>{
  const col = i % 2, row = Math.floor(i/2);
  const x = 0.52 + col*6.32, y = 1.86 + row*1.30;
  L.card(S, { x, y, w:6.06, h:1.14 });
  L.badge(S, { x:x+0.24, y:y+0.22, w:0.50, h:0.36, t:a[0], fs:13 });
  L.th(S, a[1], { x:x+0.88, y:y+0.18, w:5.0, h:0.30, fontSize:13.5 });
  L.tx(S, a[2], { x:x+0.88, y:y+0.50, w:4.98, h:0.52, fontSize:10 });
});
L.foot(S, "02");
S.addNotes("Agenda: ocho módulos. Del fundamento legal hasta la sustitución productiva.");

/* ── 3 · RESUMEN EJECUTIVO ───────────────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Resumen Ejecutivo", "Cifras rectoras de la operación logística integral de los Grupos Móviles de Erradicación.");
const st = [
 ["4.450","hombres soportados","2.226 civiles GME + 2.224 efectivos de la Fuerza Pública"],
 ["$29.619,8","millones COP","Valor total de contratación aprobado, incluidos impuestos de ley"],
 ["446","GME desplegados","Despliegue histórico 2019 con 9.373 hombres movilizados"],
 ["44.673","hectáreas Modalidad II","Erradicación manual forzada acumulada de referencia"]
];
st.forEach((d,i)=>{
  const x = 0.52 + i*3.13;
  L.card(S, { x, y:1.86, w:2.93, h:2.10, fill:"0C3018" });
  S.addText(d[0], { x:x+0.20, y:2.06, w:2.53, h:0.74, fontFace:F.h, fontSize:33, bold:true, color:C.limeHot, margin:0, valign:"middle" });
  L.th(S, d[1], { x:x+0.20, y:2.82, w:2.53, h:0.30, fontSize:12.5 });
  L.tx(S, d[2], { x:x+0.20, y:3.14, w:2.53, h:0.68, fontSize:10 });
});
const rs = [
 ["Problema","La operación exige generar entre 2.226 y 4.100 contratos individuales de prestación de servicios por CADA fase de 90 días, además de alimentación, transporte, dotación y campamento en zonas hostiles."],
 ["Solución","Un Operador Logístico Integral de gran escala que asuma la totalidad de la carga administrativa y de abastecimiento, liberando a la Policía Nacional para concentrar el 100% de su capacidad en seguridad y erradicación."],
 ["Resultado","2,1 hectáreas erradicadas por GME/día · 157,5 hectáreas por fase de operación · resultados medidos, auditados y validados satelitalmente por SIMCI (UNODC) y SIIMA (DIRAN)."]
];
rs.forEach((d,i)=>{
  const x = 0.52 + i*4.17;
  L.card(S, { x, y:4.20, w:3.97, h:2.34, fill:"0A2814" });
  S.addShape("roundRect", { x:x+0.22, y:4.42, w:1.28, h:0.30, rectRadius:0.07, fill:{color:C.lime}, line:{type:"none"} });
  S.addText(d[0], { x:x+0.22, y:4.42, w:1.28, h:0.30, fontFace:F.h, fontSize:10.5, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
  L.tx(S, d[1], { x:x+0.22, y:4.86, w:3.53, h:1.56, fontSize:11.5, valign:"top" });
});
L.foot(S, "03");
S.addNotes("Resumen ejecutivo: problema, solución y resultado medible.");

/* ── 4 · DESAFÍO TERRITORIAL ─────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "El Desafío Territorial", "Área afectada por cultivos de coca en Colombia según SIMCI – UNODC (hectáreas, 2012–2019).");
L.card(S, { x:0.52, y:1.82, w:3.55, h:5.00, fill:"0C3018" });
L.th(S, "+223%", { x:0.76, y:2.00, w:3.05, h:0.62, fontSize:38, color:C.limeHot });
L.tx(S, "de incremento en el área afectada entre 2012 y 2019, pese al descenso de -8,6% registrado en el último año frente al pico de 2017.", { x:0.76, y:2.68, w:3.07, h:1.10, fontSize:11.5, valign:"top" });
S.addShape("line", { x:0.76, y:3.86, w:3.07, h:0, line:{ color:C.borderSoft, width:1 } });
[["Punto crítico 2012","47.788 ha"],["Pico máximo 2017","171.495 ha"],["Estado actual 2019","154.476 ha"],["Meta nacional 2020","130.000 ha"]].forEach((d,i)=>{
  const y = 3.98 + i*0.58;
  L.tx(S, d[0], { x:0.76, y, w:1.90, h:0.30, fontSize:10.5 });
  S.addText(d[1], { x:2.50, y, w:1.34, h:0.30, fontFace:F.h, fontSize:12.5, bold:true, color:C.lime, align:"right", margin:0, valign:"middle" });
});
L.tx(S, "Meta 2020 conforme al PND 2018–2022: coca, marihuana y amapola.", { x:0.76, y:6.44, w:3.07, h:0.32, fontSize:9, color:C.dim, valign:"middle" });
L.card(S, { x:4.30, y:1.82, w:8.51, h:5.00, fill:"0B2C16" });
S.addChart(p.ChartType.bar, [{
  name:"Hectáreas afectadas",
  labels:["2012","2013","2014","2015","2016","2017","2018","2019"],
  values:[47788,48189,69132,96085,146140,171495,169018,154476]
}], {
  x:4.46, y:1.98, w:8.19, h:4.68,
  chartColors:["1E7A3C","1E7A3C","2A9349","36AC55","57C46A","A8E063","8FD24F","6FBF44"],
  showTitle:true, title:"Área Afectada por Coca según SIMCI (2012–2019)", titleColor:C.ink, titleFontFace:F.h, titleFontSize:14,
  showValue:true, dataLabelPosition:"outEnd", dataLabelColor:C.muted, dataLabelFontFace:F.b, dataLabelFontSize:9.5, dataLabelFormatCode:"#,##0",
  showLegend:false, barGapWidthPct:45,
  catAxisLabelColor:C.muted, catAxisLabelFontFace:F.b, catAxisLabelFontSize:11,
  valAxisLabelColor:C.dim, valAxisLabelFontFace:F.b, valAxisLabelFontSize:9, valAxisMaxVal:200000,
  valGridLine:{ color:"1E4A2A", size:0.75 }, catGridLine:{ style:"none" },
  valAxisLineColor:"1E4A2A", catAxisLineColor:"1E4A2A", valAxisLabelFormatCode:"#,##0"
});
L.foot(S, "04", "Fuente: Sistema Integrado de Monitoreo de Cultivos Ilícitos (SIMCI) – UNODC.");
S.addNotes("El área afectada creció 223% entre 2012 y 2019. La meta 2020 es de 130.000 hectáreas.");

/* ── 5 · MARCO LEGAL ─────────────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Marco Legal y Misión Estratégica", "Tres mandatos concurrentes habilitan y ordenan la erradicación manual forzada en el territorio nacional.");
const ml = [
 ["Mandato Constitucional","Constitución Política, Art. 218 · Decreto Ley 423 de 1987",
  ["Respalda la misionalidad de la Policía Nacional (Dirección de Antinarcóticos / ARECI).","DIRAN actúa como autoridad absoluta para planear y dirigir operaciones policiales.","Objeto: prevenir y reprimir la producción de drogas ilícitas en el territorio nacional.","Mantenimiento del orden y de las condiciones necesarias para la paz."]],
 ["Regulación Antinarcóticos","Ley 30 de 1986 · Resolución N.º 00593 de 2010",
  ["Fundamento para el planeamiento, dirección y represión operativa del cultivo y producción de estupefacientes.","Establece la misión central de controlar la cadena del narcotráfico.","Articula procesos de prevención, erradicación e interdicción.","Habilita la contratación de apoyo logístico especializado."]],
 ["Política de Estado","Acuerdo de Paz, Punto 4 · PND 2018–2022",
  ["Prioriza la sustitución voluntaria por vía del PNIS como primera opción.","Ante el incumplimiento de compromisos, habilita legalmente la erradicación manual forzada y socializada.","Ordena la transición estructural del territorio hacia economías legales.","Proyección nacional 2020: 130.000 hectáreas."]]
];
ml.forEach((m,i)=>{
  const x = 0.52 + i*4.17;
  L.card(S, { x, y:1.86, w:3.97, h:4.34, fill:"0C3018" });
  L.badge(S, { x:x+0.26, y:2.08, w:0.46, h:0.34, t:"0"+(i+1), fs:12 });
  L.th(S, m[0], { x:x+0.26, y:2.56, w:3.45, h:0.32, fontSize:15 });
  L.tx(S, m[1], { x:x+0.26, y:2.90, w:3.45, h:0.44, fontSize:10, color:C.limeHot, valign:"top" });
  L.bullets(S, m[2], { x:x+0.26, y:3.40, w:3.45, h:2.66, fs:10.5, gap:6 });
});
L.card(S, { x:0.52, y:6.44, w:12.29, h:0.56, fill:C.lime, line:C.lime });
S.addText("Proyección Nacional 2020  ·  Erradicación estratégica de 130.000 hectáreas conforme al Plan Nacional de Desarrollo 2018–2022", { x:0.52, y:6.44, w:12.29, h:0.56, fontFace:F.h, fontSize:13, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
L.foot(S, "05");
S.addNotes("El marco legal es concurrente: mandato constitucional, regulación antinarcóticos y política de Estado.");

/* ── 6 · RUTA FUTURO ─────────────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, 'La Política Integral "Ruta Futuro"', "Cuatro pilares de la política nacional de drogas. La erradicación manual forzada opera dentro del pilar de reducción de la oferta.");
L.card(S, { x:0.52, y:1.86, w:12.29, h:0.66, fill:"14522A", line:C.lime });
S.addText('Política Integral para Enfrentar el Problema de las Drogas — "Ruta Futuro"', { x:0.52, y:1.86, w:12.29, h:0.66, fontFace:F.h, fontSize:17, bold:true, color:C.ink, align:"center", valign:"middle", margin:0 });
const rf = [["Reducir Consumo","Prevención, tratamiento e inclusión social de poblaciones vulnerables.",false],
            ["Reducir Oferta","Erradicación de cultivos ilícitos, interdicción y control de precursores.",true],
            ["Desarticular Estructuras","Golpe a organizaciones criminales, judicialización y extradición.",false],
            ["Afectar Rentas","Extinción de dominio, persecución de capitales y lavado de activos.",false]];
rf.forEach((r,i)=>{
  const x = 0.52 + i*3.13;
  L.card(S, { x, y:2.86, w:2.93, h:1.42, fill: r[2] ? C.lime : "0C3018", line: r[2] ? C.lime : C.border });
  S.addText(r[0], { x:x+0.16, y:3.02, w:2.61, h:0.42, fontFace:F.h, fontSize:14.5, bold:true, color: r[2] ? C.dark : C.ink, align:"center", valign:"middle", margin:0 });
  S.addText(r[1], { x:x+0.16, y:3.46, w:2.61, h:0.68, fontFace:F.b, fontSize:10, color: r[2] ? "17361F" : C.muted, align:"center", valign:"top", margin:0 });
});
S.addShape("line", { x:3.99, y:4.28, w:0, h:0.42, line:{ color:C.lime, width:2 } });
L.card(S, { x:0.52, y:4.70, w:12.29, h:2.10, fill:"0A2814", line:C.lime });
L.badge(S, { x:0.78, y:4.92, w:1.85, h:0.34, t:"MODALIDAD II", fs:10.5 });
L.th(S, "Erradicación Manual Forzada", { x:2.78, y:4.92, w:5.2, h:0.34, fontSize:16, color:C.limeHot });
L.tx(S, "Eliminación manual o mecánica de especies ilegales mediante Grupos Móviles de Erradicación (GME) conformados por personal civil contratado y apoyados en terreno por la Fuerza Pública. Se activa cuando las comunidades incumplen los compromisos de sustitución voluntaria suscritos en el marco del PNIS.", { x:0.78, y:5.38, w:6.05, h:1.20, fontSize:12, valign:"top" });
[["Modalidad I","Sustitución voluntaria — PNIS"],["Modalidad II","Erradicación manual forzada — GME"],["Modalidad III","Interdicción y control de precursores"]].forEach((d,i)=>{
  const y = 5.02 + i*0.56;
  L.card(S, { x:7.10, y, w:5.45, h:0.46, fill:"0F3620", line:C.borderSoft, r:0.06 });
  L.th(S, d[0], { x:7.28, y, w:1.45, h:0.46, fontSize:11, color:C.lime, valign:"middle" });
  L.tx(S, d[1], { x:8.78, y, w:3.65, h:0.46, fontSize:10.5, valign:"middle" });
});
L.foot(S, "06");
S.addNotes("Ruta Futuro tiene cuatro pilares; la erradicación manual forzada vive dentro de Reducir Oferta como Modalidad II.");

/* ── 7 · EVOLUCIÓN TÁCTICA ───────────────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Evolución Táctica: Institucionalización de los GME", "Dieciséis años de maduración institucional, desde los pilotos inspirados en el proyecto CORAH hasta el control pleno del sector defensa.");
const ev = [
 ["2004","Los Pilotos","Inspirados en el proyecto CORAH (Perú). Implementación de pilotos operativos en Pensilvania (Caldas) y Otanche (Boyacá). Validación de la erradicación manual como técnica viable."],
 ["2005–2011","Acción Social","Implementación a nivel nacional liderada por la Agencia Presidencial para la Acción Social. Validado mediante documento CONPES 3669 de 2010. Expansión del modelo a múltiples departamentos."],
 ["2011–2016","Consolidación Territorial","Gestión administrativa y operativa bajo la UACT y el Departamento Administrativo para la Prosperidad Social (DPS). Estandarización de perfiles, remuneración y protocolos."],
 ["2017–Hoy","Control Sector Defensa","Punto de inflexión: el Ministerio de Defensa ordena a la Policía Nacional (DIRAN) asumir el control total y la contratación logística directa de los GME."]
];
ev.forEach((e,i)=>{
  const x = 0.52 + i*3.13;
  const hot = i===3;
  L.card(S, { x, y:1.92, w:2.93, h:4.72, fill: hot ? "134A26" : "0C3018", line: hot ? C.lime : C.border, lw: hot ? 1.75 : 1 });
  L.badge(S, { x:x+0.22, y:2.14, w:1.28, h:0.36, t:e[0], fs:12 });
  L.th(S, e[1], { x:x+0.22, y:2.66, w:2.49, h:0.62, fontSize:14.5, color: hot ? C.limeHot : C.ink });
  L.tx(S, e[2], { x:x+0.22, y:3.36, w:2.49, h:3.00, fontSize:11, valign:"top" });
  if (i<3) S.addShape("line", { x:x+2.93, y:4.28, w:0.20, h:0, line:{ color:C.lime, width:2 } });
});
L.foot(S, "07", "Los GME son hoy una capacidad estatal consolidada, no un experimento operativo.");
S.addNotes("La institucionalización de los GME atraviesa cuatro etapas y culmina con el control del sector defensa en 2017.");

/* ── 8 · NÚCLEO TÁCTICO ──────────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "El Núcleo Táctico: Configuración del Grupo Móvil", "Cada GME es una unidad autosuficiente de 21 integrantes diseñada para operar más de 30 días fuera del lugar de residencia.");
L.card(S, { x:4.90, y:3.22, w:3.55, h:1.86, fill:C.lime, line:C.lime, r:0.10 });
S.addText("1 GME = 21", { x:5.02, y:3.38, w:3.31, h:0.62, fontFace:F.h, fontSize:30, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("INTEGRANTES", { x:5.02, y:4.00, w:3.31, h:0.30, fontFace:F.h, fontSize:13, bold:true, color:"17361F", align:"center", charSpacing:2, valign:"middle", margin:0 });
S.addText("Autosuficiencia táctica en terreno", { x:5.02, y:4.34, w:3.31, h:0.30, fontFace:F.b, fontSize:10.5, color:"1E4227", align:"center", valign:"middle", margin:0 });
const nt = [
 [0.52,1.90,"Jefe Zonal (1)","Líder del GME en terreno. Ejecución, monitoreo y medición técnica con GPS. Tecnólogo, técnico o 5 semestres en ingenierías, administración o topografía.","6,5 SMMLV","Requisito · Mínimo 2 años de experiencia en manejo de personal o con GME. Responsable del levantamiento del polígono y del registro diario del núcleo."],
 [8.82,1.90,"Enfermero (1)","Respuesta vital y primeros auxilios en zona. Enfermero o auxiliar certificado, enfermero de combate o paramédico.","3,5 SMMLV","Requisito · Mínimo 1 año demostrable. Porta el morral M-5 dotado con medicamentos y ejecuta la estabilización previa a la evacuación."],
 [0.52,4.46,"Capataz (1)","Administra, supervisa y distribuye las labores de campo bajo la línea del Jefe Zonal y en coordinación permanente con la Fuerza Pública.","2,4 SMMLV","Requisito · Experiencia comprobada en supervisión de cuadrillas. Enlace directo con el perímetro de seguridad durante toda la jornada."],
 [8.82,4.46,"Erradicadores (18)","Fuerza de trabajo. Perfil de alta resistencia física, aclimatación al clima extremo y experiencia comprobada en actividades agrícolas.","2,1 SMMLV","Requisito · Disponibilidad para desplazamientos difíciles y operaciones superiores a 30 días fuera del lugar de residencia."]
];
nt.forEach(n=>{
  L.card(S, { x:n[0], y:n[1], w:3.99, h:2.36, fill:"0C3018" });
  L.th(S, n[2], { x:n[0]+0.24, y:n[1]+0.20, w:2.55, h:0.34, fontSize:15, color:C.limeHot });
  S.addShape("roundRect", { x:n[0]+2.86, y:n[1]+0.22, w:0.92, h:0.30, rectRadius:0.06, fill:{color:"1B5E32"}, line:{color:C.border, width:0.75} });
  S.addText(n[4], { x:n[0]+2.86, y:n[1]+0.22, w:0.92, h:0.30, fontFace:F.h, fontSize:9.5, bold:true, color:C.lime, align:"center", valign:"middle", margin:0 });
  L.tx(S, n[3], { x:n[0]+0.24, y:n[1]+0.62, w:3.51, h:0.88, fontSize:11, valign:"top" });
  S.addShape("roundRect", { x:n[0]+0.24, y:n[1]+1.52, w:3.51, h:0.70, rectRadius:0.06, fill:{color:"0A2814"}, line:{color:C.borderSoft, width:0.75} });
  L.tx(S, n[5], { x:n[0]+0.38, y:n[1]+1.60, w:3.23, h:0.56, fontSize:9.5, valign:"top" });
});
L.foot(S, "08", "Composición mínima obligatoria — Anexo Técnico N.º 2, Agencia Logística de las Fuerzas Militares.");
S.addNotes("El GME de 21 integrantes: un jefe zonal, un enfermero, un capataz y dieciocho erradicadores.");

/* ── 9 · PERFILES Y REMUNERACIÓN ─────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Perfiles, Requisitos y Remuneración", "Estructura de cargos, condiciones de acceso y escala salarial expresada en salarios mínimos mensuales legales vigentes.");
const rows9 = [
 L.hdrRow(["Cargo","Cant.","Funciones principales","Perfil académico","Experiencia mínima","Remuneración"]),
 ["Jefe Zonal","1","Liderar el GME, ejecución, monitoreo y medición técnica con GPS","Tecnólogo, técnico o 5 semestres en ingenierías, administración o topografía","2 años en manejo de personal o con GME","6,5 SMMLV"],
 ["Enfermero","1","Primeros auxilios, estabilización y porte del botiquín M-5 con medicamentos","Enfermero o auxiliar certificado, enfermero de combate o paramédico","1 año demostrable","3,5 SMMLV"],
 ["Capataz","1","Administrar, supervisar y distribuir labores de campo","Formación técnica o experiencia equivalente en supervisión de cuadrillas","Supervisión de personal en campo","2,4 SMMLV"],
 ["Erradicador","18","Erradicación manual o mecánica de especies ilegales en terreno","Experiencia en actividades agrícolas; fortaleza física comprobada","Labores agrícolas y aclimatación","2,1 SMMLV"],
 ["Coordinador Regional","1 / 20 GME","Novedades de personal, suministros y planeación regional","Profesional en áreas administrativas o logísticas","Coordinación regional","A convenir"],
 ["Coordinador General","Mín. 2","Enlace y control permanente 24 h con la Policía Nacional","Profesional con disponibilidad permanente","Enlace institucional","A convenir"]
].map((r,i)=> i===0 ? r : r.map((c,j)=>({ text:c, options:{ fill:{color: j===0? "123D22" : "0B2A16"}, color: j===0 ? C.ink : C.muted, bold: j===0||j===5, align: (j===1||j===5)?"center":"left", fontFace: (j===0||j===5)?F.h:F.b } })));
S.addTable(rows9, Object.assign(L.tableStyle(9.5), { x:0.52, y:1.90, w:12.29, colW:[1.62,0.90,3.20,3.10,2.05,1.42], rowH:0.58 }));
L.card(S, { x:0.52, y:6.02, w:12.29, h:0.86, fill:"0A2814", line:C.lime });
L.th(S, "Requisitos documentales generales — todo el personal", { x:0.76, y:6.14, w:6.0, h:0.28, fontSize:12, color:C.limeHot });
L.tx(S, "Hoja de vida con soportes · Antecedentes de ley (Procuraduría, Contraloría, Policía Nacional) · Carnet de vacunación contra enfermedades tropicales · Concepto médico pre-ocupacional exhaustivo · Estudio de confiabilidad con verificación de antecedentes, financiera y visita domiciliaria.", { x:0.76, y:6.44, w:11.8, h:0.36, fontSize:10.5, valign:"top" });
L.foot(S, "09");
S.addNotes("Escala de perfiles y remuneración en SMMLV, con requisitos documentales comunes.");

/* ── 10 · ESTRUCTURA ADMINISTRATIVA ──────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Estructura Administrativa y Profesional de Soporte", "El equipo de retaguardia que sostiene la operación de campo: contratación masiva, cumplimiento normativo y enlace institucional 24 horas.");
const ad = [
 ["RH","Recursos Humanos","Reclutamiento, selección y gestión de personal. Administración contractual de miles de vinculaciones temporales por fase."],
 ["FC","Actividad Financiera y Contable","Manejo presupuestal y contabilidad del contrato. Procesamiento de liquidaciones, actas de inicio e informes de supervisión."],
 ["SST","Seguridad y Salud en el Trabajo","Profesional con licencia vigente. Investigación de accidentes, matrices de riesgo y vigilancia epidemiológica."],
 ["JUR","Derecho y Seguros","Gestión jurídica del contrato, amparo de pólizas y cumplimiento estricto de la Ley 80 de contratación estatal."],
 ["LOG","Actividad Logística","Cadena de suministros, transporte y mantenimiento. Adquisición, distribución y entrega in situ de víveres, herramientas y medicamentos."],
 ["COORD","Coordinación General","Mínimo dos coordinadores generales con seguimiento, enlace y control permanente 24 horas con la Policía Nacional."]
];
ad.forEach((a,i)=>{
  const col = i%2, row = Math.floor(i/2);
  const x = 0.52 + col*6.32, y = 1.92 + row*1.58;
  L.card(S, { x, y, w:6.06, h:1.42, fill:"0C3018" });
  L.badge(S, { x:x+0.24, y:y+0.24, w:0.86, h:0.36, t:a[0], fs:11 });
  L.th(S, a[1], { x:x+1.26, y:y+0.20, w:4.6, h:0.32, fontSize:14 });
  L.tx(S, a[2], { x:x+1.26, y:y+0.56, w:4.58, h:0.72, fontSize:10.5, valign:"top" });
});
L.card(S, { x:0.52, y:6.68, w:12.29, h:0.42, fill:"14522A", line:C.border, r:0.06 });
S.addText("Un coordinador regional por cada 20 grupos operativos  ·  Dos coordinadores generales con disponibilidad 24 horas  ·  Cumplimiento pleno de la Ley 80", { x:0.52, y:6.68, w:12.29, h:0.42, fontFace:F.b, fontSize:10.5, color:C.limeHot, align:"center", valign:"middle", margin:0 });
L.foot(S, "10");
S.addNotes("La estructura administrativa es lo que hace viable la contratación masiva por fase.");

/* ── 11 · ORGANIGRAMA ────────────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Organización Operativa y de Logística", "Cadena de mando dual —logística y operativa— que converge en el Jefe Zonal y la base operativa en terreno.");
function orgBox(x,y,w,h,t,style){
  const fills = { top:"1B5E32", mid:"123D22", base:"0C3018" };
  L.card(S, { x, y, w, h, fill: style==="lime" ? C.lime : fills[style]||fills.base, line: style==="lime" ? C.lime : C.border, r:0.06 });
  S.addText(t, { x:x+0.06, y, w:w-0.12, h, fontFace:F.h, fontSize: style==="top"?13.5:(style==="lime"?12.5:10.5), bold:true,
    color: style==="lime" ? C.dark : C.ink, align:"center", valign:"middle", margin:0 });
}
orgBox(4.72,1.86,3.90,0.48,"Gerente de Logística","top");
const l1 = ["Analista de Selección","Analista de Contratación","Analista de Abastecimientos","Contador","Asesor Jurídico"];
l1.forEach((t,i)=>{ orgBox(0.52+i*2.51, 2.72, 2.31, 0.52, t, "base"); S.addShape("line",{x:1.67+i*2.51,y:2.34,w:0,h:0.38,line:{color:C.borderSoft,width:1}}); });
S.addShape("line",{x:1.67,y:2.34,w:10.04,h:0,line:{color:C.borderSoft,width:1}});
S.addShape("line",{x:6.67,y:2.34,w:0,h:0.10,line:{color:C.borderSoft,width:1}});
orgBox(4.72,3.46,3.90,0.48,"Gerente Operativo","top");
S.addShape("line",{x:6.67,y:3.24,w:0,h:0.22,line:{color:C.borderSoft,width:1}});
const l2 = ["Analista de Blanco","Analista de Ejército","Analista de Armada","Analista de Fuerza Aérea","Coordinador Policial"];
l2.forEach((t,i)=>{ orgBox(0.52+i*2.51, 4.32, 2.31, 0.52, t, "base"); S.addShape("line",{x:1.67+i*2.51,y:3.94,w:0,h:0.38,line:{color:C.borderSoft,width:1}}); });
S.addShape("line",{x:1.67,y:3.94,w:10.04,h:0,line:{color:C.borderSoft,width:1}});
orgBox(4.02,5.06,5.30,0.48,"Coordinadores Zonales","mid");
S.addShape("line",{x:6.67,y:4.84,w:0,h:0.22,line:{color:C.borderSoft,width:1}});
orgBox(2.02,5.72,9.30,0.48,"Jefe Zonal","mid");
S.addShape("line",{x:6.67,y:5.54,w:0,h:0.18,line:{color:C.borderSoft,width:1}});
orgBox(0.52,6.38,12.29,0.52,"Base Operativa Final:  Capataces · Enfermeros · Grupo de Erradicadores (18 por GME)","lime");
S.addShape("line",{x:6.67,y:6.20,w:0,h:0.18,line:{color:C.borderSoft,width:1}});
L.foot(S, "11");
S.addNotes("Dos gerencias — logística y operativa — que convergen en los coordinadores zonales y el jefe zonal.");

/* ── 12 · ECOSISTEMA OPERACIONAL ─────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "El Ecosistema Operacional y de Seguridad", "Casi un policía por cada erradicador civil: la proporción que define la escala real de la operación logística.");
L.card(S, { x:0.52, y:1.86, w:5.05, h:4.96, fill:"0B2C16" });
S.addChart(p.ChartType.doughnut, [{
  name:"Fuerza Pública desplegada",
  labels:["CASEG — Compañías Antinarcóticos de Seguridad","EMCAR / DICAR — Escuadrones Móviles de Carabineros","UNADI — Unidad Móvil Antidisturbios"],
  values:[1458,480,280]
}], {
  x:0.68, y:2.02, w:4.73, h:3.30, holeSize:52,
  chartColors:["A8E063","3FA85C","1B5E32"], dataBorder:{ pt:1.25, color:"0B2C16" },
  showTitle:true, title:"Composición de los 2.224 efectivos policiales", titleColor:C.ink, titleFontFace:F.h, titleFontSize:12.5,
  showValue:true, dataLabelColor:C.dark, dataLabelFontFace:F.h, dataLabelFontSize:11, dataLabelFormatCode:"#,##0",
  showLegend:false, showPercent:false
});
[["CASEG","1.458","Soporte perimetral directo","A8E063"],["EMCAR / DICAR","480","Seguridad rural ampliada","3FA85C"],["UNADI","280","Control de masas y contención","1B5E32"]].forEach((d,i)=>{
  const y = 5.42 + i*0.44;
  S.addShape("roundRect", { x:0.76, y:y+0.07, w:0.20, h:0.20, rectRadius:0.04, fill:{color:d[3]}, line:{type:"none"} });
  L.th(S, d[0], { x:1.06, y, w:1.45, h:0.34, fontSize:10.5, valign:"middle" });
  S.addText(d[1], { x:2.46, y, w:0.72, h:0.34, fontFace:F.h, fontSize:11.5, bold:true, color:C.lime, align:"right", valign:"middle", margin:0 });
  L.tx(S, d[2], { x:3.30, y, w:2.05, h:0.34, fontSize:9.5, valign:"middle" });
});
L.card(S, { x:5.80, y:1.86, w:3.42, h:2.34, fill:C.lime, line:C.lime });
S.addText("~2.226", { x:5.96, y:2.06, w:3.10, h:0.66, fontFace:F.h, fontSize:34, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("El Núcleo Civil (GME)", { x:5.96, y:2.72, w:3.10, h:0.30, fontFace:F.h, fontSize:13, bold:true, color:"17361F", align:"center", valign:"middle", margin:0 });
S.addText("Hombres civiles en terreno desplegados en Caucasia, Tumaco, Villagarzón, San José, Cúcuta, Larandia y Condoto.", { x:5.96, y:3.06, w:3.10, h:0.94, fontFace:F.b, fontSize:10.5, color:"1E4227", align:"center", valign:"top", margin:0 });
L.card(S, { x:9.46, y:1.86, w:3.35, h:2.34, fill:"0C3018" });
S.addText("2.224", { x:9.62, y:2.06, w:3.03, h:0.66, fontFace:F.h, fontSize:34, bold:true, color:C.limeHot, align:"center", valign:"middle", margin:0 });
S.addText("La Fuerza Pública", { x:9.62, y:2.72, w:3.03, h:0.30, fontFace:F.h, fontSize:13, bold:true, color:C.ink, align:"center", valign:"middle", margin:0 });
S.addText("Efectivos policiales desplegados para protección in situ del perímetro de erradicación y desminado de áreas operativas.", { x:9.62, y:3.06, w:3.03, h:0.94, fontFace:F.b, fontSize:10.5, color:C.muted, align:"center", valign:"top", margin:0 });
L.card(S, { x:5.80, y:4.38, w:7.01, h:1.10, fill:"14522A", line:C.lime });
L.th(S, "Insight Operativo", { x:6.02, y:4.52, w:3.0, h:0.30, fontSize:13, color:C.limeHot });
L.tx(S, "La estructura requiere una proporción cercana a 1:1 entre erradicadores civiles y escolta policial armada. Sostener a 4.450 hombres en zonas hostiles es, ante todo, un problema logístico.", { x:6.02, y:4.84, w:6.57, h:0.56, fontSize:11.5, valign:"top" });
L.card(S, { x:5.80, y:5.66, w:7.01, h:1.16, fill:"0A2814" });
L.th(S, "Sinergia interinstitucional", { x:6.02, y:5.78, w:4.0, h:0.28, fontSize:12, color:C.lime });
L.tx(S, "Operador logístico civil: contratación y nómina (Ley 80), transporte, herramientas, alimentación, campamentos y EPP.   ·   Fuerza Pública (DIRAN / ALFM): seguridad del perímetro, desminado y abastecimiento militar.   ·   Convergencia táctica en la Coordinación Regional Transitoria (CRT).", { x:6.02, y:6.08, w:6.57, h:0.64, fontSize:10.5, valign:"top" });
L.foot(S, "12");
S.addNotes("Casi un policía por erradicador. La CRT es el punto de convergencia táctica.");

/* ── 13 · DESAFÍO ADMINISTRATIVO ─────────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "El Desafío Administrativo de la Contratación Directa", "Por qué la Policía Nacional no puede absorber internamente la carga contractual de la operación.");
L.card(S, { x:0.52, y:1.90, w:3.10, h:4.92, fill:C.lime, line:C.lime });
S.addText("Soportar logística y vitalmente a", { x:0.72, y:2.12, w:2.70, h:0.56, fontFace:F.h, fontSize:14, bold:true, color:"17361F", align:"center", valign:"middle", margin:0 });
S.addText("4.450", { x:0.72, y:2.72, w:2.70, h:0.96, fontFace:F.h, fontSize:52, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("hombres en terreno", { x:0.72, y:3.66, w:2.70, h:0.32, fontFace:F.h, fontSize:14, bold:true, color:"17361F", align:"center", valign:"middle", margin:0 });
S.addText("2.224 efectivos policiales\n+\n2.226 civiles GME", { x:0.72, y:4.06, w:2.70, h:0.86, fontFace:F.b, fontSize:11.5, color:"1E4227", align:"center", valign:"top", margin:0 });
S.addShape("roundRect", { x:0.72, y:5.02, w:2.70, h:1.62, rectRadius:0.08, fill:{color:"17361F"}, line:{type:"none"} });
S.addText("Carga contractual extrema", { x:0.86, y:5.16, w:2.42, h:0.28, fontFace:F.h, fontSize:11, bold:true, color:C.limeHot, align:"center", valign:"middle", margin:0 });
S.addText("Generación de 2.226 a 4.100 contratos de prestación de servicios individuales y temporales por CADA fase de 90 días.", { x:0.86, y:5.48, w:2.42, h:1.04, fontFace:F.b, fontSize:10.5, color:"D8ECD9", align:"center", valign:"top", margin:0 });
const dz = [
 ["Estudios previos","Estudios de Conveniencia y Oportunidad (ECO), adiciones y prórrogas masivas para cada ciclo operativo."],
 ["Liquidaciones","Procesamiento de liquidaciones, actas de inicio e informes de supervisión de miles de contratos simultáneos."],
 ["Transporte","Búsqueda y contratación de transporte intermunicipal múltiple hacia las Coordinaciones Regionales Transitorias."],
 ["Abastecimiento","Adquisición, distribución y entrega in situ de víveres diarios, herramientas, dotación y medicamentos."]
];
dz.forEach((d,i)=>{
  const col = i%2, row = Math.floor(i/2);
  const x = 3.86 + col*2.90, y = 1.90 + row*1.30;
  L.card(S, { x, y, w:2.74, h:1.16, fill:"0C3018" });
  L.th(S, d[0], { x:x+0.18, y:y+0.14, w:2.38, h:0.28, fontSize:12, color:C.limeHot });
  L.tx(S, d[1], { x:x+0.18, y:y+0.44, w:2.38, h:0.62, fontSize:10, valign:"top" });
});
L.card(S, { x:3.86, y:4.50, w:5.64, h:2.32, fill:"0A2814", line:C.lime });
L.th(S, "Riesgo estructural si la carga no se externaliza", { x:4.08, y:4.66, w:5.2, h:0.30, fontSize:13, color:C.limeHot });
L.bullets(S, [
 "Desvío de capacidad policial hacia tareas administrativas y no misionales.",
 "Retrasos logísticos que comprimen los tiempos efectivos de la fase (75 a 90 días).",
 "Exposición jurídica por volatilidad en la contratación temporal masiva.",
 "Discontinuidad en el abastecimiento de víveres, EPP y medicamentos en zona."
], { x:4.08, y:5.04, w:5.20, h:1.62, fs:11, gap:7 });
L.card(S, { x:9.74, y:1.90, w:3.07, h:4.92, fill:"14522A", line:C.lime });
S.addText("CONCLUSIÓN ESTRATÉGICA", { x:9.94, y:2.10, w:2.67, h:0.56, fontFace:F.h, fontSize:14, bold:true, color:C.limeHot, align:"center", charSpacing:1.2, valign:"middle", margin:0 });
S.addShape("line", { x:9.94, y:2.76, w:2.67, h:0, line:{ color:C.border, width:1 } });
S.addText("DIRAN requiere ineludiblemente un Operador Logístico Integral de gran escala, capaz de asumir la totalidad de la carga administrativa y de abastecimiento, liberando a la Policía Nacional para enfocar el 100% de su capacidad en la seguridad y la erradicación.", { x:9.94, y:2.96, w:2.67, h:2.30, fontFace:F.b, fontSize:12, color:C.ink, align:"center", valign:"top", margin:0 });
S.addShape("roundRect", { x:9.94, y:5.42, w:2.67, h:1.16, rectRadius:0.08, fill:{color:C.lime}, line:{type:"none"} });
S.addText("Consultores Security SAS\nOperador Logístico Integral", { x:10.04, y:5.42, w:2.47, h:1.16, fontFace:F.h, fontSize:12, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
L.foot(S, "13");
S.addNotes("La carga contractual es el argumento central para externalizar la logística.");

/* ── 14 · ALCANCE DEL CONTRATO ───────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Alcance Integral del Contrato Logístico", "Desglose de los módulos operativos externalizados según códigos de clasificación UNSPSC.");
const mod = [
 ["01","Recursos Humanos","80111700","Gestión integral de personal temporal. Reclutamiento exhaustivo, selección, contratación, nómina y administración contractual de los Grupos Móviles de Erradicación bajo Ley 80."],
 ["02","Logística de Movilidad","78111800","Soluciones de transporte de pasajeros intermunicipal hacia las CRT y despliegue pesado de transporte de carga por carretera, con cumplimiento estricto de MinTransporte."],
 ["03","Equipamiento y Bienestar","24100000","Provisión de equipos resistentes para acampar en exteriores, dotación completa de menaje y utensilios de cocina, y suministro ininterrumpido de víveres frescos."],
 ["04","Seguridad Industrial","46181500","Entrega de ropa de trabajo táctica, calzado de protección especializado y protectores certificados de cara, cabeza, visión y audición conforme a norma técnica."],
 ["05","Soporte Tecnológico","81111800","Manejo inteligente de la cadena de suministros, provisión de servicios de datos, medición GPS y acceso a software funcional específico de trazabilidad."]
];
mod.forEach((m,i)=>{
  const x = 0.52 + i*2.50;
  L.card(S, { x, y:1.90, w:2.34, h:4.28, fill:"0C3018" });
  L.badge(S, { x:x+0.20, y:2.10, w:0.46, h:0.34, t:m[0], fs:12 });
  L.th(S, m[1], { x:x+0.20, y:2.56, w:1.94, h:0.62, fontSize:13.5 });
  S.addShape("roundRect", { x:x+0.20, y:3.24, w:1.36, h:0.28, rectRadius:0.05, fill:{color:"17472A"}, line:{color:C.borderSoft, width:0.75} });
  S.addText(m[2], { x:x+0.20, y:3.24, w:1.36, h:0.28, fontFace:F.b, fontSize:9, color:C.lime, align:"center", valign:"middle", margin:0 });
  L.tx(S, m[3], { x:x+0.20, y:3.64, w:1.94, h:2.36, fontSize:10, valign:"top" });
});
L.card(S, { x:0.52, y:6.34, w:12.29, h:0.72, fill:"0A2814", line:C.lime });
L.tx(S, "Objeto contractual:  contratación de un tercero para la prestación del servicio de Grupos Móviles de Erradicación mediante una operación logística integral — proveer personal, alimentación, transporte, dotación y elementos de camping para la ejecución de erradicación forzosa en zonas focalizadas.", { x:0.76, y:6.34, w:11.81, h:0.72, fontSize:11, color:C.muted, valign:"middle" });
L.foot(S, "14");
S.addNotes("Cinco módulos UNSPSC cubren la totalidad del alcance externalizado.");

/* ── 15 · EPP Y ESPECIFICACIONES ─────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Especificaciones Técnicas Mínimas: EPP y Dotación", "Elementos de protección personal de obligatorio cumplimiento conforme al Anexo Técnico N.º 2 (ALFM – GME).");
const rows15 = [
 L.hdrRow(["Elemento","Especificación técnica mínima","Norma / referencia"]),
 ["Protección auditiva","Tapones cónicos en elastómero reutilizables y lavables, doble protección","NRR 24/4 dB"],
 ["Protección visual","Gafas monolente en policarbonato, resistentes al impacto","ANSI Z 87-2010"],
 ["Protección respiratoria","Respiradores N95 con carbón activado","N95 + carbón activado"],
 ["Guantes","Cuero vaqueta calibre 2.4 mm","NTC E-79"],
 ["Buzo y pantalón táctico","Dril Ripstop con acabado en permetrina 1.300 ± 300 mg/m², resistencia del 50% tras 10 lavados","Tratamiento con permetrina"],
 ["Calzado","Botas de caucho 100% impermeables con suela antideslizante","Certificación de seguridad"],
 ["Cascos y protección craneal","Casco de seguridad certificado para trabajo en exteriores","Norma técnica vigente"]
].map((r,i)=> i===0 ? r : r.map((c,j)=>({ text:c, options:{ fill:{color: j===0?"123D22":"0B2A16"}, color: j===0?C.ink:C.muted, bold:j===0, fontFace: j===0?F.h:F.b, align:j===2?"center":"left" } })));
S.addTable(rows15, Object.assign(L.tableStyle(10), { x:0.52, y:1.90, w:7.75, colW:[1.95,3.90,1.90], rowH:0.48 }));
L.card(S, { x:8.55, y:1.90, w:4.26, h:2.42, fill:"0C3018" });
L.th(S, "Requisitos de salud y seguros", { x:8.77, y:2.04, w:3.82, h:0.30, fontSize:13.5, color:C.limeHot });
L.bullets(S, ["Póliza de vida grupal por valor mínimo de $50.000.000 por trabajador, más servicios funerarios.","Carnet obligatorio de vacunación contra enfermedades tropicales.","Coberturas plenas de EPS y ARL vigentes durante toda la fase.","Concepto médico pre-ocupacional exhaustivo antes del despliegue."], { x:8.77, y:2.42, w:3.82, h:1.78, fs:10.5, gap:6 });
L.card(S, { x:8.55, y:4.48, w:4.26, h:2.42, fill:"0C3018" });
L.th(S, "Logística de transporte", { x:8.77, y:4.62, w:3.82, h:0.30, fontSize:13.5, color:C.limeHot });
L.bullets(S, ["Vehículos de pasajeros modelo 2015 o superior, con aire acondicionado, baño y asientos reclinables.","Dos conductores por vehículo como medida de seguridad vial.","Transporte de carga con antigüedad máxima de 5 años.","Cumplimiento estricto de la normativa MinTransporte."], { x:8.77, y:5.00, w:3.82, h:1.78, fs:10.5, gap:6 });
L.card(S, { x:0.52, y:5.88, w:7.75, h:1.02, fill:C.lime, line:C.lime });
S.addText("Tratamiento con permetrina", { x:0.74, y:5.98, w:7.31, h:0.28, fontFace:F.h, fontSize:13, bold:true, color:C.dark, valign:"middle", margin:0 });
S.addText("La dotación textil se entrega con acabado insecticida de 1.300 ± 300 mg/m² para prevenir enfermedades tropicales transmitidas por vectores durante jornadas superiores a 30 días en zona selvática. Debe conservar el 50% de su resistencia después de 10 lavados.", { x:0.74, y:6.26, w:7.31, h:0.54, fontFace:F.b, fontSize:10.5, color:"1E4227", valign:"top", margin:0 });
L.foot(S, "15", "Anexo Técnico N.º 2 — Agencia Logística de las Fuerzas Militares.");
S.addNotes("El EPP no es un accesorio: es la condición para operar más de 30 días en zona selvática.");

/* ── 16 · DOTACIÓN, ALIMENTACIÓN Y CAMPAÑA ───────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Logística de Campaña, Alimentación y Movilidad", "Las tres cadenas de suministro que sostienen la permanencia del GME en zona durante toda la fase operativa.");
const lg = [
 ["EPP","Elementos de Protección Personal","Dotación de alta especificación entregada al 100% del personal antes del despliegue.",
  ["Tapones auditivos cónicos reutilizables (NRR 24/4 dB).","Protección visual monolente en policarbonato.","Cascos y botas de seguridad certificadas.","Guantes en cuero vaqueta calibre 2.4 mm.","Reposición programada durante la fase."]],
 ["CAMP","Logística de Campaña y Bienestar","Condiciones dignas garantizadas para jornadas prolongadas superiores a 30 días.",
  ["Equipos resistentes de camping para exteriores.","Menaje completo y utensilios de cocina.","Suministro ininterrumpido de víveres frescos.","Herramientas de trabajo pesado.","Medicamentos y morral M-5 por GME."]],
 ["MOV","Plataforma de Transporte Terrestre","Movilización segura de personal y carga hacia y desde las CRT.",
  ["Cumplimiento estricto de la normativa MinTransporte.","Flota de pasajeros modelo 2015 o superior.","Aire acondicionado, baño y asientos reclinables.","Dos conductores por vehículo.","Carga con máximo 5 años de antigüedad."]]
];
lg.forEach((g,i)=>{
  const x = 0.52 + i*4.17;
  L.card(S, { x, y:1.90, w:3.97, h:4.40, fill:"0C3018" });
  L.badge(S, { x:x+0.24, y:2.10, w:0.92, h:0.36, t:g[0], fs:11 });
  L.th(S, g[1], { x:x+0.24, y:2.60, w:3.49, h:0.60, fontSize:15 });
  L.tx(S, g[2], { x:x+0.24, y:3.24, w:3.49, h:0.52, fontSize:10.5, color:C.limeHot, valign:"top" });
  L.bullets(S, g[3], { x:x+0.24, y:3.84, w:3.49, h:2.30, fs:10.5, gap:6 });
});
L.card(S, { x:0.52, y:6.46, w:12.29, h:0.60, fill:C.lime, line:C.lime });
S.addText("Requisito indispensable  ·  Flota vehicular con modelo no inferior a 5 años de antigüedad  ·  Suministro ininterrumpido en zona  ·  El bienestar logístico garantiza la matemática del éxito operativo", { x:0.52, y:6.46, w:12.29, h:0.60, fontFace:F.h, fontSize:12, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
L.foot(S, "16");
S.addNotes("Tres cadenas de suministro: EPP, campaña y movilidad.");

/* ── 17 · RUTA DE INGRESO SEGURO ─────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Seguridad y Salud en el Trabajo: Ruta de Ingreso Seguro", "Ningún integrante entra a zona sin completar los tres pasos obligatorios de habilitación.");
const rt = [
 ["Paso 1","Valoración Médica Integral","Art. 348 CST · Resolución 2346",
  ["Determinación de aptitud física y mental pre-contratación.","Exámenes obligatorios: optometría, audiometría y cuadro hemático.","Examen físico osteomuscular completo.","Concepto médico pre-ocupacional exhaustivo.","Carnet de vacunación contra enfermedades tropicales."]],
 ["Paso 2","Inducción Exhaustiva","Prevención de riesgos",
  ["Seguridad industrial, higiene y ergonomía aplicada al terreno.","Protocolos de manipulación segura de alimentos en campamento.","Identificación de riesgos específicos por zona operativa.","Uso correcto y mantenimiento del EPP entregado.","Procedimientos de emergencia y evacuación."]],
 ["Paso 3","Claridad Contractual","Cobertura y funciones",
  ["Explicación detallada de las funciones a desarrollar.","Alcances y coberturas plenas de EPS y ARL.","Póliza de vida grupal mínimo $50.000.000 por trabajador.","Manejo de información confidencial y reserva operacional.","Estudio de confiabilidad: antecedentes, financiera y visita domiciliaria."]]
];
rt.forEach((r,i)=>{
  const x = 0.52 + i*4.30;
  L.card(S, { x, y:1.92, w:3.72, h:0.78, fill:C.lime, line:C.lime });
  S.addText(r[0], { x:x+0.20, y:2.00, w:3.32, h:0.30, fontFace:F.h, fontSize:11, bold:true, color:"17361F", margin:0, valign:"middle" });
  S.addText(r[1], { x:x+0.20, y:2.28, w:3.32, h:0.34, fontFace:F.h, fontSize:15, bold:true, color:C.dark, margin:0, valign:"middle" });
  L.card(S, { x, y:2.90, w:3.72, h:3.66, fill:"0C3018" });
  L.tx(S, r[2], { x:x+0.20, y:3.04, w:3.32, h:0.30, fontSize:10.5, color:C.limeHot, valign:"middle" });
  L.bullets(S, r[3], { x:x+0.20, y:3.42, w:3.32, h:3.00, fs:11, gap:7 });
  if (i<2) S.addShape("rightArrow", { x:x+3.82, y:4.30, w:0.38, h:0.30, fill:{color:C.lime}, line:{type:"none"} });
});
L.foot(S, "17", "Marco normativo: Código Sustantivo del Trabajo Art. 348 · Resolución 2346 de 2007 · Decreto 1072 de 2015 · Resolución 0312 de 2019.");
S.addNotes("Tres pasos obligatorios antes de que cualquier persona entre a zona.");

/* ── 18 · APTITUD FÍSICA: ESTÁNDAR DE INGRESO ────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Aptitud Física: Estándar de Ingreso y Batería de Valoración", "El perfil del erradicador exige alta resistencia física y aclimatación al clima extremo: la batería mide esa exigencia antes de firmar el contrato.");
const rows18 = [
 L.hdrRow(["Prueba","Capacidad evaluada","Erradicador · Capataz","Jefe Zonal · Enfermero","Riesgo ocupacional que controla"]),
 ["Marcha con carga","Resistencia aeróbica bajo peso","8 km con 15 kg en ≤ 90 min","6 km con 10 kg en ≤ 75 min","Fatiga acumulada en operaciones superiores a 30 días"],
 ["Esfuerzo submáximo (Rockport 1,6 km)","VO₂ máx estimado","≥ 35 ml/kg/min","≥ 32 ml/kg/min","Evento cardiovascular en zona sin evacuación inmediata"],
 ["Dinamometría de prensión manual","Fuerza de agarre sostenida","≥ 38 kgf (H) · ≥ 24 kgf (M)","≥ 32 kgf (H) · ≥ 20 kgf (M)","Lesión de mano y antebrazo por uso de machete y azadón"],
 ["Levantamiento y transporte de carga","Fuerza lumbar y técnica","20 kg × 20 m · 5 repeticiones","15 kg × 20 m · 3 repeticiones","Lumbalgia y hernia discal — riesgo biomecánico GTC 45"],
 ["Movilidad lumbo-pélvica y tamizaje osteomuscular","Flexibilidad y hallazgo previo","≥ 20 cm · sin hallazgo incapacitante","≥ 18 cm · sin hallazgo incapacitante","Desórdenes musculoesqueléticos por postura sostenida"],
 ["Composición corporal (IMC y perímetro abdominal)","Riesgo cardiometabólico","IMC 18,5 – 29,9 · perímetro < 94 cm (H) / < 90 cm (M)","IMC 18,5 – 29,9 · perímetro < 94 cm (H) / < 90 cm (M)","Golpe de calor y descompensación en clima extremo"]
].map((r,i)=> i===0 ? r : r.map((c,j)=>({ text:c, options:{ fill:{color: j===0? "123D22" : "0B2A16"}, color: j===0 ? C.ink : (j===2||j===3 ? C.lime : C.muted), bold: j===0||j===2||j===3, fontFace: (j===0||j===2||j===3)?F.h:F.b, align: (j===2||j===3)?"center":"left" } })));
S.addTable(rows18, Object.assign(L.tableStyle(8.5), { x:0.52, y:1.86, w:12.29, colW:[2.10,2.05,2.65,2.65,2.84], rowH:0.55 }));
const ap = [
 ["Condición de aprobación","Se exige aprobar la totalidad de las pruebas. Un resultado por debajo del umbral no excluye de forma automática: activa un ciclo de acondicionamiento dirigido y una revaloración antes del cierre de la contratación de la fase."],
 ["Prueba adicional · Enfermero","Arrastre y transporte de lesionado de 70 kg en 50 m con apoyo de un segundo integrante, más ascenso de camilla en pendiente portando el morral M-5. Verifica la capacidad real de estabilización previa a la evacuación."],
 ["Revaloración y registro","Revaloración obligatoria al inicio de cada fase de 75–90 días y control intermedio al día 45 a cargo del enfermero del GME. Todo resultado se incorpora a la historia ocupacional y al PVE osteomuscular."]
];
ap.forEach((d,i)=>{
  const x = 0.52 + i*4.17;
  L.card(S, { x, y:5.88, w:3.97, h:1.06, fill:"0A2814", line:C.lime });
  L.th(S, d[0], { x:x+0.20, y:5.96, w:3.57, h:0.28, fontSize:11.5, color:C.limeHot });
  L.tx(S, d[1], { x:x+0.20, y:6.26, w:3.57, h:0.60, fontSize:9, valign:"top" });
});
L.foot(S, "18", "Estándar mínimo propuesto por el operador logístico — complementario, no sustitutivo, del concepto médico pre-ocupacional del Paso 1.");
S.addNotes("La batería física traduce el requisito de alta resistencia del perfil en umbrales medibles y auditables, diferenciados por cargo.");

/* ── 19 · PROGRAMA DE ACONDICIONAMIENTO ──────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Programa de Acondicionamiento Previo al Despliegue", "Dieciocho días de habilitación física ejecutados en paralelo con la inducción del Paso 2, antes de que el GME entre a zona.");
const pt = [
 ["01","Días 1 – 3","Valoración y Clasificación",
  ["Batería física completa y lectura conjunta con el concepto médico pre-ocupacional.","Clasificación en tres grupos de carga según resultado inicial.","Apertura de historia ocupacional y registro de patología previa en el PVE."]],
 ["02","Días 4 – 10","Base Aeróbica y Control Postural",
  ["Cinco sesiones semanales de 60 minutos dirigidas por profesional en actividad física.","Marcha progresiva de 4 a 8 km sin carga en terreno ondulado.","Fortalecimiento de core y cadena posterior; higiene postural y técnica de levantamiento."]],
 ["03","Días 11 – 15","Fuerza Específica y Carga Progresiva",
  ["Introducción de carga de 8 a 15 kg con la dotación real de campaña.","Gesto técnico de machete y azadón con control de repetición y rotación de miembro dominante.","Circuito de fuerza-resistencia tres veces por semana; hidratación y reposición de electrolitos."]],
 ["04","Días 16 – 18","Aclimatación y Marcha Táctica",
  ["Sesiones en horario y condiciones climáticas equivalentes a la zona de despliegue.","Marcha final de 8 km con 15 kg y EPP completo.","Simulacro de evacuación de lesionado y revaloración de cierre con certificado de habilitación."]]
];
pt.forEach((g,i)=>{
  const x = 0.52 + i*3.13;
  L.card(S, { x, y:1.90, w:2.93, h:3.16, fill:"0C3018" });
  L.badge(S, { x:x+0.20, y:2.08, w:0.46, h:0.34, t:g[0], fs:12 });
  L.tx(S, g[1], { x:x+0.78, y:2.08, w:1.95, h:0.34, fontSize:10.5, color:C.limeHot, valign:"middle" });
  L.th(S, g[2], { x:x+0.20, y:2.54, w:2.53, h:0.60, fontSize:13.5 });
  L.bullets(S, g[3], { x:x+0.20, y:3.20, w:2.53, h:1.72, fs:9.5, gap:5 });
  if (i<3) S.addShape("rightArrow", { x:x+3.00, y:3.32, w:0.26, h:0.24, fill:{color:C.lime}, line:{type:"none"} });
});
L.card(S, { x:0.52, y:5.18, w:12.29, h:1.18, fill:"0A2814", line:C.lime });
L.th(S, "Mantenimiento de la condición física durante la fase operativa", { x:0.74, y:5.26, w:6.0, h:0.28, fontSize:12.5, color:C.limeHot });
[["Calentamiento pre-operacional","Diez minutos de movilidad articular y activación de cadena posterior, integrados a la charla pre-operacional diaria del SG-SST."],
 ["Pausas activas y recuperación","Dos pausas activas por jornada (Ley 1355 de 2009, Art. 5) y estiramiento post-jornada dirigido por el enfermero del GME."],
 ["Alerta temprana","Reporte de molestia incipiente al PVE antes de que se vuelva incapacidad, con reasignación temporal de tarea sin pérdida salarial."]].forEach((d,i)=>{
  const x = 0.74 + i*4.06;
  L.th(S, d[0], { x, y:5.58, w:3.82, h:0.26, fontSize:10.5 });
  L.tx(S, d[1], { x, y:5.86, w:3.82, h:0.46, fontSize:9.5, valign:"top" });
});
L.card(S, { x:0.52, y:6.46, w:12.29, h:0.48, fill:C.lime, line:C.lime });
S.addText("Meta del programa  ·  cero días-hombre perdidos por lesión osteomuscular evitable durante la fase operativa", { x:0.52, y:6.46, w:12.29, h:0.48, fontFace:F.h, fontSize:11, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
L.foot(S, "19", "En la bitácora del Núcleo 2001-131 ninguno de los seis días sin avance obedeció a lesión del personal: el programa busca sostener esa cifra en cero.");
S.addNotes("Dieciocho días de acondicionamiento antes del despliegue y mantenimiento diario en terreno. El rendimiento de 2,1 hectáreas por GME/día depende de que el personal llegue y se mantenga apto.");

/* ── 20 · SG-SST EN TERRENO ──────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Mantenimiento del SG-SST en Terreno", "Decreto 1072 de 2015 y Resolución 0312 de 2019 — el sistema no se acredita en oficina, se sostiene en campo.");
const sg = [
 [0.52,1.92,5.85,2.22,"Control de Peligros en Tiempo Real",["Matriz PRAV (GTC 45): actualización continua de identificación de Peligros, Riesgos, Amenazas y Vulnerabilidades por zona.","Planes de emergencia diseñados bajo parámetros de la Policía Nacional para cada Coordinación Regional.","Reevaluación de la matriz ante cada cambio de núcleo o vereda de operación."]],
 [6.96,1.92,5.85,2.22,"Vigilancia y Prevención",["Programa de Vigilancia Epidemiológica (PVE) adaptado al análisis de riesgos de cada territorio.","Charlas pre-operacionales: capacitación diaria en campo antes del inicio de labores.","Promoción permanente de la salud física y mental del personal desplegado."]],
 [0.52,4.34,5.85,2.22,"Respuesta a Incidentes",["Investigación rigurosa de todo incidente o accidente de trabajo ocurrido en zona.","Reporte mensual firmado por experto con licencia SG-SST vigente (Resolución 1401 de 2007).","Enfermero con morral M-5 dotado por cada GME para estabilización y primeros auxilios."]],
 [6.96,4.34,5.85,2.22,"Riesgos Específicos del Terreno",["Topografía extrema, clima adverso y desplazamientos difíciles superiores a 30 días.","Exposición a vectores tropicales mitigada con dotación tratada con permetrina.","Áreas con presencia de artefactos explosivos: desminado previo a cargo de la Fuerza Pública."]]
];
sg.forEach((g,i)=>{
  L.card(S, { x:g[0], y:g[1], w:g[2], h:g[3], fill:"0C3018" });
  L.badge(S, { x:g[0]+0.24, y:g[1]+0.22, w:0.46, h:0.34, t:"0"+(i+1), fs:12 });
  L.th(S, g[4], { x:g[0]+0.86, y:g[1]+0.22, w:4.70, h:0.34, fontSize:15, color:C.limeHot, valign:"middle" });
  L.bullets(S, g[5], { x:g[0]+0.24, y:g[1]+0.72, w:5.37, h:1.36, fs:11, gap:6 });
});
L.foot(S, "20", "Cero tolerancia al riesgo: humanización del trabajo manual con estándares médicos y de protección superiores a la norma.");
S.addNotes("El SG-SST se sostiene con matriz PRAV, vigilancia epidemiológica, respuesta a incidentes y control de riesgos del terreno.");

/* ── 21 · METAS DE PRODUCCIÓN ────────────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Metas de Producción: El Retorno de la Eficiencia Logística", "El rendimiento operativo es una función directa del bienestar y el abastecimiento del personal en terreno.");
L.card(S, { x:0.52, y:1.90, w:12.29, h:1.86, fill:C.lime, line:C.lime });
S.addText("1 GME × Día", { x:0.90, y:2.30, w:3.20, h:0.94, fontFace:F.h, fontSize:28, bold:true, color:"17361F", align:"center", valign:"middle", margin:0 });
S.addText("=", { x:4.20, y:2.30, w:0.80, h:0.94, fontFace:F.h, fontSize:38, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("2,1", { x:5.05, y:2.20, w:2.30, h:1.14, fontFace:F.h, fontSize:62, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("Hectáreas\nErradicadas", { x:7.45, y:2.30, w:3.10, h:0.94, fontFace:F.h, fontSize:24, bold:true, color:C.dark, valign:"middle", margin:0 });
S.addShape("roundRect", { x:10.70, y:2.24, w:1.92, h:1.10, rectRadius:0.08, fill:{color:"17361F"}, line:{type:"none"} });
S.addText("157,5 ha", { x:10.70, y:2.34, w:1.92, h:0.44, fontFace:F.h, fontSize:19, bold:true, color:C.limeHot, align:"center", valign:"middle", margin:0 });
S.addText("por fase de operación", { x:10.70, y:2.78, w:1.92, h:0.44, fontFace:F.b, fontSize:9.5, color:"D8ECD9", align:"center", valign:"top", margin:0 });
const mp = [
 ["446","GME desplegados en 2019","Despliegue histórico de referencia a nivel nacional."],
 ["9.373","hombres movilizados","Personal civil vinculado en el ciclo operativo anual."],
 ["44.673","hectáreas Modalidad II","Resultado acumulado de erradicación manual forzada."],
 ["75–90","días por fase","Duración del ciclo operativo de cada despliegue."]
];
mp.forEach((d,i)=>{
  const x = 0.52 + i*3.13;
  L.card(S, { x, y:3.96, w:2.93, h:1.62, fill:"0C3018" });
  S.addText(d[0], { x:x+0.18, y:4.12, w:2.57, h:0.56, fontFace:F.h, fontSize:26, bold:true, color:C.limeHot, margin:0, valign:"middle" });
  L.th(S, d[1], { x:x+0.18, y:4.70, w:2.57, h:0.28, fontSize:11.5 });
  L.tx(S, d[2], { x:x+0.18, y:5.00, w:2.57, h:0.48, fontSize:9.5, valign:"top" });
});
L.card(S, { x:0.52, y:5.78, w:12.29, h:1.24, fill:"0A2814", line:C.lime });
L.th(S, "Mecanismo de validación de resultados", { x:0.76, y:5.90, w:5.5, h:0.30, fontSize:13, color:C.limeHot });
L.tx(S, "Los resultados son medidos, auditados y validados satelitalmente por entidades independientes:  SIMCI — Sistema Integrado de Monitoreo de Cultivos Ilícitos (Oficina de Naciones Unidas contra la Droga y el Delito, UNODC)  ·  SIIMA — Sistema Integrado de Monitoreo Antinarcóticos (DIRAN).  La medición en terreno se realiza con GPS por el Jefe Zonal de cada grupo y se consolida en el registro diario del núcleo.", { x:0.76, y:6.22, w:11.81, h:0.70, fontSize:11, valign:"top" });
L.foot(S, "21");
S.addNotes("2,1 hectáreas por GME por día. 157,5 por fase. Validado por SIMCI y SIIMA.");

/* ── 22 · REGISTRO DE CAMPO ──────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Registro de Campo: Núcleo 2001-131", "Bitácora diaria de erradicación — Jefe Zonal Juan Germán Belalcázar Arciniegas · marzo de 2020 · veredas El Portal, Buenos Aires y La Florida.");
const reg = [
 ["01-03-20","—","0°16'01\"","76°31'34\"","0,0000","11,7705","El Portal","Mal tiempo · bloqueo parcial"],
 ["02-03-20","20","0°14'39\"","76°34'23\"","1,4632","12,6337","El Portal","Se aprovecha ausencia de campesinos"],
 ["03-03-20","21","0°17'56\"","76°30'23\"","1,1120","13,7457","Buenos Aires","Se aprovecha ausencia de campesinos"],
 ["04-03-20","22","0°15'46\"","76°31'22\"","1,1439","14,8896","El Portal","Se erradica sin novedad"],
 ["05-03-20","23","0°16'26\"","76°31'07\"","0,5054","15,3950","El Portal","Se aprovecha oportunidad"],
 ["05-03-20","24","0°16'20\"","76°31'06\"","1,1686","16,5638","El Portal","Aprovecha ausencia de presencia campesina"],
 ["06-03-20","—","0°16'15\"","76°42'54\"","—","16,5638","La Florida","Erradica el otro grupo N.E."],
 ["07-03-20","25","0°15'34\"","76°31'24\"","0,2396","16,8032","El Portal","Hoy se presentó bloqueo"],
 ["08-03-20","—","0°14'48\"","76°28'32\"","—","16,8032","El Portal","Tormenta eléctrica"],
 ["09-03-20","26","0°15'34\"","76°31'34\"","0,8435","17,6467","La Florida","Tormenta eléctrica"],
 ["09-03-20","27","0°15'38\"","76°31'19\"","1,0010","18,6477","La Florida","Sin novedad"],
 ["09-03-20","28","0°15'39\"","76°31'16\"","0,2085","18,8562","La Florida","Sin novedad"],
 ["10-03-20","—","0°15'06\"","76°30'22\"","—","18,8562","La Florida","Erradica Núcleo 2001-132"],
 ["11-03-20","29","0°15'18\"","76°31'12\"","1,4008","20,2570","La Florida","Continúa presencia campesina"],
 ["11-03-20","30","0°15'22\"","76°31'14\"","0,8579","21,1149","La Florida","Bloqueo parcial"],
 ["12-03-20","31","0°15'19\"","76°31'08\"","0,4569","21,5718","La Florida","Bloqueo parcial"],
 ["13-03-20","—","0°16'05\"","76°31'09\"","—","21,5718","La Florida","Tormenta eléctrica"],
 ["14-03-20","—","0°16'05\"","76°31'09\"","—","21,5718","La Florida","Espera relevo de pelotón"]
];
const rows20 = [L.hdrRow(["Fecha","Lote","Coordenada N","Coordenada W","Has erradicadas","Total acumulado","Vereda","Observaciones"])]
 .concat(reg.map((r,i)=> r.map((c,j)=>({ text:c, options:{
   fill:{ color: i%2 ? "0B2A16" : "0E3520" },
   color: j===5 ? C.lime : (j===4 ? C.ink : C.muted),
   bold: j===5||j===4, fontFace: (j>=4&&j<=5)?F.h:F.b,
   align: (j===1||j===4||j===5)?"center":"left" } })) ));
S.addTable(rows20, Object.assign(L.tableStyle(8.5), { x:0.52, y:1.86, w:8.86, colW:[0.94,0.54,1.16,1.16,1.06,1.10,1.06,1.84], rowH:0.245, margin:[1,4,1,4] }));
L.card(S, { x:9.60, y:1.86, w:3.21, h:1.54, fill:C.lime, line:C.lime });
S.addText("21,5718", { x:9.76, y:2.02, w:2.89, h:0.62, fontFace:F.h, fontSize:33, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
S.addText("hectáreas acumuladas", { x:9.76, y:2.62, w:2.89, h:0.28, fontFace:F.h, fontSize:12, bold:true, color:"17361F", align:"center", valign:"middle", margin:0 });
S.addText("Núcleo 2001-131 · 14 días de operación continua", { x:9.76, y:2.92, w:2.89, h:0.42, fontFace:F.b, fontSize:10, color:"1E4227", align:"center", valign:"top", margin:0 });
[["12","lotes erradicados"],["9,8013","ha netas del periodo"],["6","días sin avance"],["3","veredas intervenidas"]].forEach((d,i)=>{
  const col=i%2, row=Math.floor(i/2);
  const x = 9.60 + col*1.63, y = 3.54 + row*0.88;
  L.card(S, { x, y, w:1.58, h:0.84, fill:"0C3018", r:0.06 });
  S.addText(d[0], { x:x+0.08, y:y+0.08, w:1.42, h:0.34, fontFace:F.h, fontSize:16, bold:true, color:C.limeHot, align:"center", valign:"middle", margin:0 });
  S.addText(d[1], { x:x+0.08, y:y+0.44, w:1.42, h:0.32, fontFace:F.b, fontSize:8.5, color:C.muted, align:"center", valign:"top", margin:0 });
});
L.card(S, { x:9.60, y:5.36, w:3.21, h:1.54, fill:"0A2814", line:C.lime });
L.th(S, "Factores de interrupción", { x:9.78, y:5.46, w:2.85, h:0.28, fontSize:11.5, color:C.limeHot });
L.bullets(S, ["Bloqueos parciales de comunidad.","Tormentas eléctricas y clima adverso.","Espera de relevo de pelotón.","Presencia campesina en el área."], { x:9.78, y:5.78, w:2.85, h:1.02, fs:9.5, gap:3 });
L.foot(S, "22", "Jefe Zonal Juan Germán Belalcázar Arciniegas — bitácora fuente de la medición reportada a DIRAN.");
S.addNotes("Bitácora real del núcleo 2001-131: 18 registros, 12 lotes, 21,5718 hectáreas acumuladas.");

/* ── 23 · MEDICIÓN GPS ───────────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Medición GPS, Trazabilidad y Cadena de Evidencia", "Cada lote erradicado se levanta en campo con GPS, se cierra como polígono y se reporta con coordenadas, área y error de medición.");
S.addImage({ path:"assets/photo_patrulla.png", x:0.52, y:1.90, w:3.30, h:4.80, sizing:{ type:"cover", w:3.30, h:4.80 } });
L.card(S, { x:4.06, y:1.90, w:4.30, h:3.30, fill:"0C3018" });
L.th(S, "Levantamiento del polígono", { x:4.28, y:2.04, w:3.86, h:0.30, fontSize:14, color:C.limeHot });
[["Puntos capturados","10"],["Área calculada","4,8731 Has"],["Error de medición","0,6 metros"],["Latitud","1°24'55\".9008"],["Longitud","-78°32'13\".1826"],["Fotografías georreferenciadas","F1 · F2 · F4"]].forEach((d,i)=>{
  const y = 2.44 + i*0.355;
  L.tx(S, d[0], { x:4.28, y, w:2.30, h:0.30, fontSize:10.5, valign:"middle" });
  S.addText(d[1], { x:6.50, y, w:1.64, h:0.30, fontFace:F.h, fontSize:11, bold:true, color:C.lime, align:"right", valign:"middle", margin:0 });
});
L.tx(S, "El Jefe Zonal recorre el perímetro del lote marcando vértices consecutivos; el sistema cierra el polígono y calcula el área con precisión submétrica.", { x:4.28, y:4.66, w:3.86, h:0.44, fontSize:9.5, color:C.dim, valign:"top" });
L.card(S, { x:8.60, y:1.90, w:4.21, h:3.30, fill:"0C3018" });
L.th(S, "Cadena de evidencia", { x:8.82, y:2.04, w:3.77, h:0.30, fontSize:14, color:C.limeHot });
L.bullets(S, [
 "Captura del polígono en terreno por el Jefe Zonal con GPS diferencial.",
 "Registro fotográfico georreferenciado de cada lote intervenido.",
 "Consignación diaria en la bitácora del núcleo con fecha, lote, coordenadas, hectáreas y vereda.",
 "Consolidación por Coordinación Regional Transitoria.",
 "Contraste satelital independiente por SIMCI (UNODC) y SIIMA (DIRAN)."
], { x:8.82, y:2.44, w:3.77, h:2.62, fs:10.5, gap:6 });
L.card(S, { x:4.06, y:5.36, w:8.75, h:1.34, fill:"14522A", line:C.lime });
L.th(S, "Por qué importa la trazabilidad", { x:4.28, y:5.46, w:5.0, h:0.28, fontSize:13, color:C.limeHot });
L.tx(S, "La medición en terreno es el soporte del pago por resultado y del reporte oficial de hectáreas erradicadas. Un registro completo —coordenadas, área, error y evidencia fotográfica— permite auditar cada lote de forma independiente y elimina la discrecionalidad en la liquidación de la fase operativa.", { x:4.28, y:5.76, w:8.31, h:0.80, fontSize:11.5, valign:"top" });
L.foot(S, "23", "Registro fotográfico de operación en terreno — Grupo Móvil de Erradicación con acompañamiento de la Fuerza Pública.");
S.addNotes("El polígono GPS con error submétrico es la base del pago por resultado.");

/* ── 24 · PRESUPUESTO ────────────────────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Presupuesto y Marco Financiero del Contrato", "Valor total de contratación aprobado, incluidos los impuestos de ley.");
L.card(S, { x:0.52, y:1.86, w:12.29, h:1.66, fill:C.lime, line:C.lime });
S.addText("VALOR TOTAL DE CONTRATACIÓN APROBADO (INCLUIDOS IMPUESTOS)", { x:0.72, y:2.00, w:11.89, h:0.32, fontFace:F.h, fontSize:13, bold:true, color:"17361F", align:"center", charSpacing:1.2, valign:"middle", margin:0 });
S.addText("$29.619.800.000,00 COP", { x:0.72, y:2.36, w:11.89, h:0.94, fontFace:F.h, fontSize:54, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
[["Vigencia Fiscal 2020","$26.319.800.000,00","Recurso asignado: R10","88,9%"],
 ["Vigencia Futura 2021","$3.300.000.000,00","Aprobado formalmente por el Ministerio de Hacienda — Comunicación 2-2020-022296","11,1%"]].forEach((d,i)=>{
  const x = 0.52 + i*4.17;
  L.card(S, { x, y:3.72, w:3.97, h:2.22, fill:"0C3018" });
  L.th(S, d[0], { x:x+0.22, y:3.88, w:3.53, h:0.32, fontSize:14 });
  S.addText(d[1], { x:x+0.22, y:4.24, w:3.53, h:0.54, fontFace:F.h, fontSize:20, bold:true, color:C.limeHot, margin:0, valign:"middle" });
  S.addShape("roundRect", { x:x+0.22, y:4.86, w:0.90, h:0.28, rectRadius:0.05, fill:{color:"17472A"}, line:{color:C.borderSoft, width:0.75} });
  S.addText(d[3], { x:x+0.22, y:4.86, w:0.90, h:0.28, fontFace:F.h, fontSize:10, bold:true, color:C.lime, align:"center", valign:"middle", margin:0 });
  L.tx(S, d[2], { x:x+0.22, y:5.24, w:3.53, h:0.60, fontSize:10, valign:"top" });
});
L.card(S, { x:8.86, y:3.72, w:3.95, h:2.22, fill:"0A2814", line:C.lime });
L.th(S, "Destinación del rubro", { x:9.08, y:3.88, w:3.51, h:0.30, fontSize:13.5, color:C.limeHot });
L.tx(S, "El rubro total cubre exclusivamente el ítem \"Otros servicios profesionales y técnicos\", destinado a apalancar la operación logística integral de los Grupos Móviles de Erradicación: contratación de personal, alimentación, transporte, dotación, EPP y elementos de camping.", { x:9.08, y:4.24, w:3.51, h:1.56, fontSize:11, valign:"top" });
L.card(S, { x:0.52, y:6.10, w:12.29, h:0.90, fill:"0C3018" });
[["$6.656","COP por hombre/día aproximado sobre 4.450 hombres"],["2.226 – 4.100","contratos individuales por fase de 90 días"],["75 – 90","días de duración de cada fase operativa"],["157,5 ha","rendimiento mínimo por GME y por fase"]].forEach((d,i)=>{
  const x = 0.72 + i*3.05;
  S.addText(d[0], { x, y:6.20, w:2.85, h:0.34, fontFace:F.h, fontSize:15, bold:true, color:C.limeHot, margin:0, valign:"middle" });
  L.tx(S, d[1], { x, y:6.54, w:2.85, h:0.36, fontSize:9.5, valign:"top" });
});
L.foot(S, "24");
S.addNotes("Presupuesto: 29.619,8 millones COP entre vigencia 2020 y vigencia futura 2021.");

/* ── 25 · MATRIZ DE RIESGOS ──────────────────────────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Matriz de Riesgos y Estrategias de Mitigación", "Tres frentes de exposición y el control asociado a cada uno.");
const rk = [
 ["Riesgos Operativos","Topografía extrema, clima adverso, lesiones y logística en áreas remotas con presencia de artefactos explosivos y bloqueos comunitarios.",
  "SG-SST riguroso con matriz PRAV actualizada, enfermero táctico con morral M-5 por cada GME, flota vehicular con menos de 5 años de antigüedad y red de abastecimiento ininterrumpida.","Alto"],
 ["Riesgos Jurídicos","Volatilidad en la contratación temporal masiva: entre 2.226 y 4.100 contratos individuales por cada fase de 90 días, con liquidaciones, prórrogas y adiciones simultáneas.",
  "Arquitectura administrativa robusta con asesor jurídico dedicado y analistas de contratación, garantizando cumplimiento pleno de la Ley 80 y amparo de pólizas vigentes.","Medio-Alto"],
 ["Riesgos Económicos","Retrasos logísticos que impacten los tiempos efectivos de operación de la fase (75 a 90 días) y comprometan el rendimiento mínimo comprometido por GME.",
  "Solidez financiera con $29.619,8 millones gestionados eficientemente y sincronización total con la Fuerza Pública a través de la Coordinación Regional Transitoria (CRT).","Medio"]
];
rk.forEach((r,i)=>{
  const x = 0.52 + i*4.17;
  L.card(S, { x, y:1.90, w:3.97, h:4.94, fill:"0C3018" });
  L.th(S, r[0], { x:x+0.24, y:2.06, w:2.55, h:0.34, fontSize:15, color:C.ink, valign:"middle" });
  S.addShape("roundRect", { x:x+2.83, y:2.08, w:0.92, h:0.30, rectRadius:0.06, fill:{color:"17472A"}, line:{color:C.borderSoft, width:0.75} });
  S.addText(r[3], { x:x+2.83, y:2.08, w:0.92, h:0.30, fontFace:F.h, fontSize:9, bold:true, color:C.limeHot, align:"center", valign:"middle", margin:0 });
  S.addText("Factor", { x:x+0.24, y:2.52, w:3.49, h:0.26, fontFace:F.h, fontSize:10.5, bold:true, color:C.lime, margin:0, valign:"middle" });
  L.tx(S, r[1], { x:x+0.24, y:2.80, w:3.49, h:1.42, fontSize:11, valign:"top" });
  S.addShape("roundRect", { x:x+0.24, y:4.30, w:3.49, h:2.34, rectRadius:0.08, fill:{color:C.lime}, line:{type:"none"} });
  S.addText("Mitigación", { x:x+0.42, y:4.44, w:3.13, h:0.28, fontFace:F.h, fontSize:11, bold:true, color:C.dark, margin:0, valign:"middle" });
  S.addText(r[2], { x:x+0.42, y:4.76, w:3.13, h:1.74, fontFace:F.b, fontSize:11, color:"17361F", margin:0, valign:"top" });
});
L.foot(S, "25", "Todo riesgo identificado cuenta con un control asignado, un responsable y un mecanismo de verificación documentado.");
S.addNotes("Riesgos operativos, jurídicos y económicos, cada uno con su mitigación.");

/* ── 26 · FASE II: SUSTITUCIÓN ───────────────────────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Fase II — Programa Integral de Sustitución Productiva", "Erradicación voluntaria, restauración ambiental y sistemas agroforestales inteligentes en la subregión de Tumaco, Nariño.");
const sv = [["5 años","duración del programa"],["6","municipios de cobertura"],["10.000","familias beneficiarias"],["20.000 ha","área objetivo"],["$855.000","millones COP estimados"]];
sv.forEach((d,i)=>{
  const x = 0.52 + i*2.50;
  L.card(S, { x, y:1.86, w:2.34, h:1.24, fill:C.lime, line:C.lime });
  S.addText(d[0], { x:x+0.12, y:1.98, w:2.10, h:0.52, fontFace:F.h, fontSize:21, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
  S.addText(d[1], { x:x+0.12, y:2.50, w:2.10, h:0.46, fontFace:F.b, fontSize:10, color:"1E4227", align:"center", valign:"top", margin:0 });
});
L.card(S, { x:0.52, y:3.28, w:3.97, h:3.54, fill:"0C3018" });
L.th(S, "Cobertura territorial", { x:0.74, y:3.42, w:3.53, h:0.30, fontSize:14, color:C.limeHot });
L.bullets(S, ["Tumaco","Roberto Payán","Barbacoas","Magüí Payán","Francisco Pizarro","Mosquera"], { x:0.74, y:3.78, w:3.53, h:1.42, fs:11.5, gap:5 });
L.th(S, "Diagnóstico territorial", { x:0.74, y:5.26, w:3.53, h:0.28, fontSize:12.5, color:C.lime });
L.tx(S, "Componente físico (clima, precipitación, geología, hidrología) · edáfico (fertilidad, textura, carbono, pH, CIC) · ambiental (cobertura vegetal, corredores biológicos, humedales, manglares, áreas protegidas) · social (educación, ingresos, tenencia, género, juventud rural) · económico (costos, comercialización, infraestructura).", { x:0.74, y:5.56, w:3.53, h:1.14, fontSize:9.5, valign:"top" });
L.card(S, { x:4.69, y:3.28, w:3.97, h:3.54, fill:"0C3018" });
L.th(S, "Metodología en seis fases", { x:4.91, y:3.42, w:3.53, h:0.30, fontSize:14, color:C.limeHot });
[["1","Caracterización de predios participantes"],["2","Acuerdos voluntarios de sustitución"],["3","Transición productiva y apoyo económico"],["4","Establecimiento de sistemas productivos"],["5","Consolidación comercial y cadenas de valor"],["6","Evaluación, seguimiento y transferencia"]].forEach((d,i)=>{
  const y = 3.82 + i*0.48;
  S.addShape("roundRect", { x:4.91, y, w:0.34, h:0.30, rectRadius:0.06, fill:{color:C.lime}, line:{type:"none"} });
  S.addText(d[0], { x:4.91, y, w:0.34, h:0.30, fontFace:F.h, fontSize:10.5, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
  L.tx(S, d[1], { x:5.37, y, w:3.07, h:0.30, fontSize:10.5, valign:"middle" });
});
L.card(S, { x:8.86, y:3.28, w:3.95, h:3.54, fill:"0C3018" });
L.th(S, "Apoyo económico por familia", { x:9.08, y:3.42, w:3.51, h:0.30, fontSize:14, color:C.limeHot });
[["Apoyo mensual al ingreso (12 meses)","$1.500.000"],["Kit de seguridad alimentaria","$3.000.000"],["Insumos agrícolas","$8.000.000"],["Herramientas","$2.000.000"],["Asistencia técnica (3 años)","$6.000.000"],["Agricultura digital","$2.000.000"],["Seguro agrícola","$1.500.000"],["Capacitación","$1.000.000"]].forEach((d,i)=>{
  const y = 3.80 + i*0.325;
  L.tx(S, d[0], { x:9.08, y, w:2.34, h:0.30, fontSize:10, valign:"middle" });
  S.addText(d[1], { x:11.32, y, w:1.27, h:0.30, fontFace:F.h, fontSize:10, bold:true, color:C.lime, align:"right", valign:"middle", margin:0 });
});
L.tx(S, "Condicionado al cumplimiento de los acuerdos y al avance verificado.", { x:9.08, y:6.42, w:3.51, h:0.34, fontSize:8.5, color:C.dim, valign:"middle" });
L.foot(S, "26");
S.addNotes("La Fase II convierte la erradicación en transición productiva: 10.000 familias, 20.000 hectáreas, 5 años.");

/* ── 27 · MODELO PRODUCTIVO Y AGRICULTURA DIGITAL ────────── */
S = p.addSlide(); L.base(S);
L.head(S, "Modelo Agroforestal y Agricultura Digital", "Sistemas productivos diversificados que reducen el riesgo económico, más la capa tecnológica que hace medible y trazable el programa.");
L.card(S, { x:0.52, y:1.90, w:6.06, h:4.92, fill:"0C3018" });
L.th(S, "Sistemas agroforestales propuestos (SAF)", { x:0.76, y:2.04, w:5.58, h:0.30, fontSize:14.5, color:C.limeHot });
[["SAF 1","Cacao + Plátano + Maderables","Sombrío escalonado con ingreso temprano por plátano y capitalización de largo plazo en maderables."],
 ["SAF 2","Coco + Cacao","Aprovecha la aptitud costera del Pacífico nariñense con doble ventana de comercialización."],
 ["SAF 3","Palma de aceite + Corredores biológicos + Restauración","Solo en áreas con aptitud agroecológica y sin afectar ecosistemas sensibles."],
 ["SAF 4","Cacao + Borojó + Chontaduro","Especies del Pacífico de alto valor con demanda en mercados diferenciados."],
 ["SAF 5","Cacao + Arazá + Especies nativas","Diversificación amazónica y del Pacífico con enfoque de conservación."]].forEach((d,i)=>{
  const y = 2.46 + i*0.86;
  L.card(S, { x:0.76, y, w:5.58, h:0.76, fill:"0A2814", line:C.borderSoft, r:0.06 });
  S.addShape("roundRect", { x:0.90, y:y+0.12, w:0.62, h:0.28, rectRadius:0.05, fill:{color:C.lime}, line:{type:"none"} });
  S.addText(d[0], { x:0.90, y:y+0.12, w:0.62, h:0.28, fontFace:F.h, fontSize:9.5, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
  L.th(S, d[1], { x:1.62, y:y+0.08, w:4.58, h:0.28, fontSize:11.5, valign:"middle" });
  L.tx(S, d[2], { x:1.62, y:y+0.36, w:4.58, h:0.34, fontSize:9.5, valign:"top" });
});
L.card(S, { x:6.76, y:1.90, w:6.05, h:4.92, fill:"0C3018" });
L.th(S, "Agricultura digital por núcleo productivo", { x:7.00, y:2.04, w:5.57, h:0.30, fontSize:14.5, color:C.limeHot });
const tech = ["Dron RGB para monitoreo","Dron multiespectral de vigor","GPS diferencial (RTK)","Estación meteorológica automática","Sensores de humedad del suelo","Sensores de conductividad eléctrica","Sensores de temperatura del suelo","Medidores de radiación solar","Plataforma SIG en la nube","Aplicación móvil de asistencia técnica","Trazabilidad con códigos QR","IA para detección de enfermedades","Imágenes satelitales de coberturas","Modelos predictivos de productividad"];
tech.forEach((t,i)=>{
  const col = i%2, row = Math.floor(i/2);
  const x = 7.00 + col*2.82, y = 2.46 + row*0.42;
  S.addShape("roundRect", { x, y, w:2.72, h:0.36, rectRadius:0.06, fill:{color:"0A2814"}, line:{color:C.borderSoft, width:0.75} });
  S.addShape("roundRect", { x:x+0.10, y:y+0.13, w:0.10, h:0.10, rectRadius:0.02, fill:{color:C.lime}, line:{type:"none"} });
  S.addText(t, { x:x+0.28, y, w:2.36, h:0.36, fontFace:F.b, fontSize:9.5, color:C.muted, valign:"middle", margin:0 });
});
L.tx(S, "Estas herramientas se orientan al monitoreo, la gestión agronómica y la transparencia del programa, evitando tecnologías con impactos ambientales negativos. La trazabilidad QR habilita el acceso a mercados diferenciados que valoran la sostenibilidad.", { x:7.00, y:5.66, w:5.57, h:0.96, fontSize:10.5, valign:"top" });
L.foot(S, "27");
S.addNotes("Cinco sistemas agroforestales y catorce herramientas de agricultura digital por núcleo.");

/* ── 28 · PRESUPUESTO SUSTITUCIÓN Y CRONOGRAMA ───────────── */
S = p.addSlide(); L.base(S, "bg_deep.png");
L.head(S, "Presupuesto del Programa de Sustitución y Cronograma", "Distribución del presupuesto global del proyecto piloto (miles de millones COP) y hoja de ruta a cinco años.");
L.card(S, { x:0.52, y:1.86, w:7.45, h:3.36, fill:"0B2C16" });
S.addChart(p.ChartType.bar, [{
  name:"Valor estimado (miles de millones COP)",
  labels:["Establecimiento de cultivos","Apoyo económico a familias","Restauración de suelos","Centros de acopio","Agricultura digital","Comercialización","Diagnóstico territorial","Administración","Monitoreo y evaluación"],
  values:[320,180,80,70,60,45,40,35,25]
}], {
  x:0.66, y:1.98, w:7.17, h:3.12, barDir:"bar",
  chartColors:["A8E063","8FD24F","6FBF44","4FAE4A","3FA85C","349B52","2A8E48","20813E","1B5E32"],
  showTitle:true, title:"Presupuesto global del proyecto piloto — total $855.000 millones COP", titleColor:C.ink, titleFontFace:F.h, titleFontSize:12,
  showValue:true, dataLabelPosition:"outEnd", dataLabelColor:C.muted, dataLabelFontFace:F.b, dataLabelFontSize:9,
  showLegend:false, barGapWidthPct:35, valAxisMaxVal:360, valAxisMinVal:0,
  catAxisLabelColor:C.muted, catAxisLabelFontFace:F.b, catAxisLabelFontSize:9.5,
  valAxisLabelColor:C.dim, valAxisLabelFontFace:F.b, valAxisLabelFontSize:8.5,
  valGridLine:{ color:"1E4A2A", size:0.75 }, catGridLine:{ style:"none" },
  valAxisLineColor:"1E4A2A", catAxisLineColor:"1E4A2A"
});
L.card(S, { x:8.25, y:1.86, w:4.56, h:3.36, fill:"0C3018" });
L.th(S, "Productos finales del proyecto", { x:8.47, y:2.00, w:4.12, h:0.30, fontSize:13.5, color:C.limeHot });
L.bullets(S, [
 "Diagnóstico territorial detallado y línea base socioeconómica y ambiental.",
 "Diseño de los sistemas agroforestales y programa de restauración de suelos.",
 "Modelo de agricultura digital y programa de fortalecimiento comunitario.",
 "Plan de comercialización nacional e internacional.",
 "Modelo financiero a 15 años y flujo de caja para cacao, coco y palma.",
 "Evaluación económica: VPN, TIR y relación beneficio-costo.",
 "Matriz de riesgos, marco lógico con indicadores y manual de operación."
], { x:8.47, y:2.38, w:4.12, h:2.70, fs:10, gap:6 });
const cr = [
 ["Año 1","Diagnóstico, acuerdos voluntarios, preparación del terreno y establecimiento inicial."],
 ["Año 2","Expansión de sistemas agroforestales y fortalecimiento organizacional."],
 ["Año 3","Consolidación productiva, infraestructura y comercialización."],
 ["Año 4","Incremento de la productividad, certificaciones y acceso a mercados."],
 ["Año 5","Evaluación, sostenibilidad financiera y transferencia a organizaciones locales."]
];
cr.forEach((d,i)=>{
  const x = 0.52 + i*2.50;
  L.card(S, { x, y:5.42, w:2.34, h:1.46, fill:"0C3018" });
  S.addShape("roundRect", { x:x+0.18, y:5.58, w:0.86, h:0.30, rectRadius:0.06, fill:{color:C.lime}, line:{type:"none"} });
  S.addText(d[0], { x:x+0.18, y:5.58, w:0.86, h:0.30, fontFace:F.h, fontSize:10.5, bold:true, color:C.dark, align:"center", valign:"middle", margin:0 });
  L.tx(S, d[1], { x:x+0.18, y:5.98, w:1.98, h:0.80, fontSize:10, valign:"top" });
  if (i<4) S.addShape("rightArrow", { x:x+2.38, y:6.02, w:0.28, h:0.26, fill:{color:C.lime}, line:{type:"none"} });
});
L.foot(S, "28");
S.addNotes("El presupuesto del piloto asciende a 855.000 millones COP, concentrado en establecimiento de cultivos y apoyo a familias.");

/* ── 29 · CIERRE ─────────────────────────────────────────── */
S = p.addSlide(); L.base(S, "bg_close.png");
S.addText("CONSULTORES SECURITY SAS", { x:0.62, y:0.34, w:6.0, h:0.32, fontFace:F.h, fontSize:12, bold:true, color:C.lime, charSpacing:2.4, margin:0, valign:"middle" });
S.addText("Garantía de Ejecución Estratégica", { x:0.62, y:0.74, w:9.0, h:0.62, fontFace:F.h, fontSize:30, bold:true, color:C.ink, margin:0, valign:"middle" });
S.addText("CONSULTORES\nSECURITY SAS", { x:0.72, y:2.40, w:6.0, h:1.90, fontFace:F.h, fontSize:46, bold:true, color:C.ink, lineSpacing:50, margin:0, valign:"top" });
S.addText("Operaciones Logísticas de Alto Impacto", { x:0.76, y:4.36, w:6.0, h:0.44, fontFace:F.h, fontSize:20, bold:true, color:C.limeHot, margin:0, valign:"middle" });
S.addText("Erradicación manual forzada · Sustitución productiva sostenible · Logística integral en zonas de alta complejidad", { x:0.76, y:4.86, w:5.7, h:0.72, fontFace:F.b, fontSize:12.5, color:C.muted, margin:0, valign:"top" });
const gz = [
 ["Capacidad Logística de Escala Macro","Arquitectura comprobada para soportar y movilizar miles de hombres en las zonas más complejas del país, con abastecimiento ininterrumpido de víveres, dotación y transporte."],
 ["Cero Tolerancia al Riesgo (SST)","Humanización del trabajo manual con estándares médicos y de protección personal superiores a la norma: valoración integral, EPP certificado, pólizas y SG-SST vivo en terreno."],
 ["Eficiencia Operativa Comprobada","Sincronización precisa entre el engranaje civil y la Fuerza Pública para asegurar las metas del Estado colombiano, con resultados auditados satelitalmente por SIMCI y SIIMA."]
];
gz.forEach((g,i)=>{
  const y = 1.72 + i*1.72;
  L.card(S, { x:7.10, y, w:5.71, h:1.52, fill:"0B2A16", line:C.border });
  S.addShape("roundRect", { x:7.10, y, w:5.71, h:0.44, rectRadius:0.08, fill:{color:"1B5E32"}, line:{type:"none"} });
  S.addText(g[0], { x:7.32, y, w:5.27, h:0.44, fontFace:F.h, fontSize:13.5, bold:true, color:C.ink, valign:"middle", margin:0 });
  L.tx(S, g[1], { x:7.32, y:y+0.54, w:5.27, h:0.86, fontSize:10.5, valign:"top" });
});
L.card(S, { x:0.72, y:5.86, w:5.74, h:0.98, fill:C.lime, line:C.lime });
S.addText("Consultores Security SAS  ·  Operador Logístico Integral\nPropuesta técnica y financiera — DIRAN · ALFM · Fuerza Pública", { x:0.92, y:5.86, w:5.34, h:0.98, fontFace:F.h, fontSize:12, bold:true, color:C.dark, valign:"middle", margin:0 });
S.addNotes("Cierre: capacidad logística, cero tolerancia al riesgo y eficiencia operativa comprobada.");

p.writeFile({ fileName:"CONSULTORES_SECURITY_SAS_Propuesta_Erradicacion.pptx" })
 .then(f=>console.log("ESCRITO:", f));
