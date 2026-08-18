const A = "assets/";
const C = {
  ink:"FFFFFF", muted:"BCD4C3", dim:"93AF9C",
  lime:"A8E063", limeHot:"C2F04E", green:"2E9E4F",
  card:"0F3620", card2:"0B2A18", deep:"061A0E",
  border:"31703F", borderSoft:"245230", white:"FFFFFF", dark:"05170C"
};
const F = { h:"Arial", b:"Calibri" };
const SW = 13.333, SH = 7.5;

function base(s, bg){ s.background = { path: A + (bg||"bg_dark.png") }; }

function scrim(s, o){
  s.addShape("rect", { x:o.x, y:o.y, w:o.w, h:o.h, fill:{color:o.color||C.deep, transparency:o.t===undefined?25:o.t}, line:{type:"none"} });
}

// Brand lockup + title present on EVERY slide
function head(s, title, sub){
  s.addText("CONSULTORES SECURITY SAS", {
    x:0.52, y:0.26, w:5.6, h:0.30, fontFace:F.h, fontSize:12, bold:true,
    color:C.lime, charSpacing:2.4, margin:0, valign:"middle"
  });
  if (title){
    s.addText(title, {
      x:0.52, y:0.60, w:12.3, h:0.70, fontFace:F.h, fontSize:30, bold:true,
      color:C.ink, margin:0, valign:"middle"
    });
  }
  if (sub){
    s.addText(sub, {
      x:0.52, y:1.30, w:12.3, h:0.34, fontFace:F.b, fontSize:13.5,
      color:C.muted, margin:0, valign:"middle"
    });
  }
}

function foot(s, n, note){
  if (note) s.addText(note, { x:0.52, y:7.02, w:9.6, h:0.30, fontFace:F.b, fontSize:9.5, color:C.dim, margin:0, valign:"middle" });
  s.addText("CONSULTORES SECURITY SAS  ·  " + n, { x:10.0, y:7.02, w:2.82, h:0.30, fontFace:F.b, fontSize:9.5,
    color:C.dim, align:"right", margin:0, valign:"middle" });
}

function card(s, o){
  s.addShape("roundRect", {
    x:o.x, y:o.y, w:o.w, h:o.h, rectRadius:o.r===undefined?0.08:o.r,
    fill:{ color:o.fill||C.card }, line:{ color:o.line||C.border, width:o.lw===undefined?1:o.lw }
  });
}

// the repeating motif: a lime rounded badge holding a short label/number
function badge(s, o){
  s.addShape("roundRect", {
    x:o.x, y:o.y, w:o.w||0.46, h:o.h||0.34, rectRadius:0.07,
    fill:{ color:o.fill||C.lime }, line:{type:"none"}
  });
  s.addText(String(o.t), {
    x:o.x, y:o.y, w:o.w||0.46, h:o.h||0.34, fontFace:F.h, fontSize:o.fs||14, bold:true,
    color:o.tc||C.dark, align:"center", valign:"middle", margin:0
  });
}

function tx(s, t, o){ s.addText(t, Object.assign({ fontFace:F.b, color:C.muted, margin:0 }, o)); }
function th(s, t, o){ s.addText(t, Object.assign({ fontFace:F.h, color:C.ink, bold:true, margin:0 }, o)); }

// bulleted body inside a card
function bullets(s, items, o){
  const runs = items.map((it,i)=>({
    text: it, options:{ bullet:{ code:"25AA" }, breakLine: i<items.length-1, paraSpaceAfter: o.gap===undefined?5:o.gap }
  }));
  s.addText(runs, Object.assign({ fontFace:F.b, fontSize:o.fs||11.5, color:C.muted, margin:0, valign:"top" }, o));
}

function tableStyle(fs){
  return {
    fontFace:F.b, fontSize:fs, color:C.muted, border:[
      {type:"solid", color:C.borderSoft, pt:0.75},{type:"solid", color:C.borderSoft, pt:0.75},
      {type:"solid", color:C.borderSoft, pt:0.75},{type:"solid", color:C.borderSoft, pt:0.75}
    ], valign:"middle", margin:[3,5,3,5], autoPage:false
  };
}
function hdrRow(cells){
  return cells.map(c=>({ text:c, options:{ fill:{color:"17472A"}, color:C.limeHot, bold:true, fontFace:F.h, fontSize:10.5, align:"center" } }));
}
module.exports = { A,C,F,SW,SH, base, scrim, head, foot, card, badge, tx, th, bullets, tableStyle, hdrRow };
