(() => {
"use strict";
const D2R = Math.PI/180;
const $ = id => document.getElementById(id);

/* ---------- Datos fijos ---------- */
const CITIES = [
  ["Bogotá, Colombia",4.7110,-74.0721,"America/Bogota"],["Medellín, Colombia",6.2442,-75.5812,"America/Bogota"],
  ["Cali, Colombia",3.4516,-76.5320,"America/Bogota"],["Barranquilla, Colombia",10.9685,-74.7813,"America/Bogota"],
  ["Cartagena, Colombia",10.3910,-75.4794,"America/Bogota"],["Bucaramanga, Colombia",7.1193,-73.1227,"America/Bogota"],
  ["Pereira, Colombia",4.8133,-75.6961,"America/Bogota"],["Santa Marta, Colombia",11.2408,-74.1990,"America/Bogota"],
  ["Ciudad de México, México",19.4326,-99.1332,"America/Mexico_City"],["Guadalajara, México",20.6597,-103.3496,"America/Mexico_City"],
  ["Monterrey, México",25.6866,-100.3161,"America/Monterrey"],["Cancún, México",21.1619,-86.8515,"America/Cancun"],
  ["Buenos Aires, Argentina",-34.6037,-58.3816,"America/Argentina/Buenos_Aires"],["Córdoba, Argentina",-31.4201,-64.1888,"America/Argentina/Cordoba"],
  ["Santiago, Chile",-33.4489,-70.6693,"America/Santiago"],["Lima, Perú",-12.0464,-77.0428,"America/Lima"],
  ["Quito, Ecuador",-0.1807,-78.4678,"America/Guayaquil"],["Guayaquil, Ecuador",-2.1710,-79.9224,"America/Guayaquil"],
  ["Caracas, Venezuela",10.4806,-66.9036,"America/Caracas"],["Montevideo, Uruguay",-34.9011,-56.1645,"America/Montevideo"],
  ["Asunción, Paraguay",-25.2637,-57.5759,"America/Asuncion"],["La Paz, Bolivia",-16.4897,-68.1193,"America/La_Paz"],
  ["Santa Cruz, Bolivia",-17.7833,-63.1821,"America/La_Paz"],["Ciudad de Panamá, Panamá",8.9824,-79.5199,"America/Panama"],
  ["San José, Costa Rica",9.9281,-84.0907,"America/Costa_Rica"],["Ciudad de Guatemala, Guatemala",14.6349,-90.5069,"America/Guatemala"],
  ["San Salvador, El Salvador",13.6929,-89.2182,"America/El_Salvador"],["Tegucigalpa, Honduras",14.0723,-87.1921,"America/Tegucigalpa"],
  ["Managua, Nicaragua",12.1150,-86.2362,"America/Managua"],["Santo Domingo, Rep. Dominicana",18.4861,-69.9312,"America/Santo_Domingo"],
  ["San Juan, Puerto Rico",18.4655,-66.1057,"America/Puerto_Rico"],["La Habana, Cuba",23.1136,-82.3666,"America/Havana"],
  ["São Paulo, Brasil",-23.5505,-46.6333,"America/Sao_Paulo"],["Río de Janeiro, Brasil",-22.9068,-43.1729,"America/Sao_Paulo"],
  ["Madrid, España",40.4168,-3.7038,"Europe/Madrid"],["Barcelona, España",41.3874,2.1686,"Europe/Madrid"],
  ["Sevilla, España",37.3891,-5.9845,"Europe/Madrid"],["Valencia, España",39.4699,-0.3763,"Europe/Madrid"],
  ["Miami, EE. UU.",25.7617,-80.1918,"America/New_York"],["Nueva York, EE. UU.",40.7128,-74.0060,"America/New_York"],
  ["Houston, EE. UU.",29.7604,-95.3698,"America/Chicago"],["Los Ángeles, EE. UU.",34.0522,-118.2437,"America/Los_Angeles"],
  ["Toronto, Canadá",43.6532,-79.3832,"America/Toronto"],["Londres, Reino Unido",51.5074,-0.1278,"Europe/London"],
  ["París, Francia",48.8566,2.3522,"Europe/Paris"],["Roma, Italia",41.9028,12.4964,"Europe/Rome"],
  ["Berlín, Alemania",52.5200,13.4050,"Europe/Berlin"],["Lisboa, Portugal",38.7223,-9.1393,"Europe/Lisbon"],
  ["Tokio, Japón",35.6762,139.6503,"Asia/Tokyo"],["Sídney, Australia",-33.8688,151.2093,"Australia/Sydney"]
];

/* Paletas: póster, fondo del mapa, estrellas, líneas, texto */
const THEMES = [
  {id:"noche",  name:"Medianoche", poster:"#222842", map:"#2b3049", star:"#ffffff", line:"rgba(255,255,255,.42)", text:"#f2efe7", mw:"255,255,255"},
  {id:"papel",  name:"Papel y tinta", poster:"#f6f3ee", map:"#121b30", star:"#ffffff", line:"rgba(255,255,255,.4)", text:"#1a2033", mw:"255,255,255"},
  {id:"carbon", name:"Carbón", poster:"#121315", map:"#121315", star:"#f4f4f4", line:"rgba(255,255,255,.38)", text:"#ececec", mw:"255,255,255"},
  {id:"bosque", name:"Bosque", poster:"#132620", map:"#132620", star:"#f2e7c9", line:"rgba(242,231,201,.4)", text:"#f2e7c9", mw:"242,231,201"},
  {id:"vino",   name:"Vino", poster:"#3a1420", map:"#3a1420", star:"#f8e6d8", line:"rgba(248,230,216,.4)", text:"#f8e6d8", mw:"248,230,216"},
  {id:"blanco", name:"Blanco", poster:"#ffffff", map:"#ffffff", star:"#141a2b", line:"rgba(20,26,43,.45)", text:"#141a2b", mw:"20,26,43"}
];

/* ---------- Estado ---------- */
const S = {
  date:"2024-02-14", time:"00:00", manual:false, lat:4.711, lon:-74.0721, utc:-5,
  loc:{name:"Bogotá", country:"Colombia", lat:4.711, lon:-74.0721, tz:"America/Bogota"},
  title:"La noche en que nos conocimos", message:"Bajo este cielo empezó todo lo que somos.", place:"Bogotá",
  showTime:false, showCoords:false, showTitle:false, titleSize:1, textSize:1, msgSize:1, theme:"noche", shape:"circle", font:"serif",
  lines:true, names:false, milky:true, grid:true, compass:true, ring:true, frame:true, realColor:false, starSize:1,
  size:"30x40", res:4800, fmt:"png"
};
let SKY = null;

/* ---------- Astronomía ---------- */
function tzOffsetMin(tz, ms){
  const f = new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit"});
  const p = {}; for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
  return (Date.UTC(+p.year, +p.month-1, +p.day, +p.hour % 24, +p.minute, +p.second) - ms) / 60000;
}
function moment(){
  const [y,mo,d] = (S.date || "2024-02-14").split("-").map(Number);
  const [h,mi] = (S.time || "00:00").split(":").map(Number);
  const wall = Date.UTC(y, mo-1, d, h||0, mi||0);
  const custom = S.manual;
  let ms, off;
  if (custom){ off = S.utc*60; ms = wall - off*60000; }
  else {
    const tz = S.loc.tz;
    off = tzOffsetMin(tz, wall); ms = wall - off*60000;
    off = tzOffsetMin(tz, ms); ms = wall - off*60000;
  }
  const lat = custom ? S.lat : S.loc.lat;
  const lon = custom ? S.lon : S.loc.lon;
  const dd = ms/86400000 + 2440587.5 - 2451545.0;
  const T = dd/36525;
  const gmst = ((280.46061837 + 360.98564736629*dd + 0.000387933*T*T) % 360 + 360) % 360;
  const lst = ((gmst + lon) % 360 + 360) % 360;
  return {ms, off, lat, lon, lst};
}
function makeProj(m, cx, cy, R){
  const sp = Math.sin(m.lat*D2R), cp = Math.cos(m.lat*D2R);
  return (ra, dec) => {
    const H = (m.lst - ra)*D2R, de = dec*D2R;
    const sd = Math.sin(de), cd = Math.cos(de), cH = Math.cos(H);
    const sa = sd*sp + cd*cp*cH;
    const alt = Math.asin(Math.max(-1, Math.min(1, sa)))/D2R;
    const az = Math.atan2(-cd*Math.sin(H), sd*cp - cd*sp*cH);
    const z = Math.min(150, 90 - alt);
    const r = R*Math.tan(z/2*D2R);
    return [cx - r*Math.sin(az), cy - r*Math.cos(az), alt];
  };
}
function bvColor(bv){
  const t = Math.max(-0.4, Math.min(2, bv));
  const stops = [[-0.4,[155,176,255]],[0,[202,216,255]],[0.4,[248,247,255]],[0.8,[255,244,232]],[1.2,[255,221,180]],[2,[255,180,120]]];
  for (let i=1;i<stops.length;i++) if (t <= stops[i][0]){
    const [a,ca] = stops[i-1], [b,cb] = stops[i], k = (t-a)/(b-a);
    return `rgb(${ca.map((v,j)=>Math.round(v+(cb[j]-v)*k)).join(",")})`;
  }
  return "rgb(255,180,120)";
}

/* ---------- Formato ---------- */
function dms(v, pos, neg){
  const a = Math.abs(v), d = Math.floor(a), mf = (a-d)*60, m = Math.floor(mf), s = Math.round((mf-m)*60);
  const [D,M,Sx] = s === 60 ? (m+1 === 60 ? [d+1,0,0] : [d,m+1,0]) : [d,m,s];
  return `${D}°${String(M).padStart(2,"0")}′${String(Sx).padStart(2,"0")}″${v >= 0 ? pos : neg}`;
}
function dateLine(){
  const [y,mo,d] = (S.date || "2024-02-14").split("-").map(Number);
  const txt = new Intl.DateTimeFormat("es",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(y,mo-1,d)));
  return S.showTime && S.time ? `${txt} · ${S.time}` : txt;
}

/* ---------- Render del póster ---------- */
function heartPath(ctx, cx, cy, R){
  const s = R*1.13/16;
  ctx.beginPath();
  for (let i=0;i<=200;i++){
    const t = i/200*Math.PI*2;
    const x = 16*Math.pow(Math.sin(t),3);
    const y = 13*Math.cos(t) - 5*Math.cos(2*t) - 2*Math.cos(3*t) - Math.cos(4*t);
    const px = cx + x*s, py = cy - (y+2.5)*s;
    i ? ctx.lineTo(px,py) : ctx.moveTo(px,py);
  }
  ctx.closePath();
}
function shapePath(ctx, cx, cy, R){
  if (S.shape === "heart") heartPath(ctx, cx, cy, R);
  else { ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI*2); }
}
function fontSpec(role, px){
  const F = S.font;
  if (role === "title") return F === "sans" ? `400 ${px*0.82}px Jost, sans-serif` : F === "script" ? `${px*1.25}px "Pinyon Script", cursive` : `600 ${px}px "Cormorant Garamond", Georgia, serif`;
  if (role === "msg") return F === "sans" ? `300 ${px}px Jost, sans-serif` : F === "script" ? `${px*1.4}px "Pinyon Script", cursive` : `italic 500 ${px*1.12}px "Cormorant Garamond", Georgia, serif`;
  if (role === "label") return `400 ${px}px Jost, sans-serif`;
  return `400 ${px}px "DM Mono", ui-monospace, monospace`;
}
function setSpacing(ctx, v){ if ("letterSpacing" in ctx) ctx.letterSpacing = v + "px"; }
function wrap(ctx, text, maxW, maxLines){
  const words = text.trim().split(/\s+/).filter(Boolean), lines = [];
  let cur = "";
  for (const w of words){
    const t = cur ? cur + " " + w : w;
    if (ctx.measureText(t).width > maxW && cur){ lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  return lines.slice(0, maxLines);
}

function render(ctx, W, H){
  const th = THEMES.find(t => t.id === S.theme) || THEMES[0];
  ctx.save();
  ctx.fillStyle = th.poster; ctx.fillRect(0,0,W,H);
  if (S.frame){
    const lw = W*0.0095, ins = W*0.026 + lw/2;
    ctx.strokeStyle = th.text; ctx.lineWidth = lw; ctx.lineJoin = "miter";
    ctx.strokeRect(ins, ins, W - ins*2, H - ins*2);
  }
  const withCompass = S.compass && S.shape === "circle";
  const outer = W*0.37, R = withCompass ? outer/1.19 : outer, cx = W/2, cy = W*0.11 + outer;
  const visible = { n:0 };
  if (SKY){
    const m = moment();
    const P = makeProj(m, cx, cy, R);
    // Fondo del mapa
    ctx.save();
    shapePath(ctx, cx, cy, R);
    ctx.fillStyle = th.map; ctx.fill();
    ctx.clip();
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R*1.1);
    const light = th.id === "blanco";
    g.addColorStop(0, light ? "rgba(20,26,43,0)" : "rgba(255,255,255,.06)"); g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g; ctx.fillRect(cx-R*1.3, cy-R*1.3, R*2.6, R*2.6);

    // Vía Láctea
    if (S.milky){
      for (const k of ["ol1","ol2","ol3","ol4","ol5"]){
        ctx.beginPath();
        for (const ring of SKY.mw[k] || []){
          ring.forEach(([ra,de],i) => { const [x,y] = P(ra,de); i ? ctx.lineTo(x,y) : ctx.moveTo(x,y); });
          ctx.closePath();
        }
        ctx.fillStyle = `rgba(${th.mw},${light ? .035 : .045})`; ctx.fill("evenodd");
      }
    }
    // Cuadrícula celeste (gira con las estrellas): ascensión recta cada 15° (1 h) y declinación cada 10°
    if (S.grid){
      ctx.strokeStyle = th.line; ctx.globalAlpha = .5; ctx.lineWidth = W*0.0009;
      ctx.beginPath();
      const poly = pts => { let on = false;
        for (const [ra,de] of pts){ const [x,y,alt] = P(ra,de); if (alt < -50){ on = false; continue; } on ? ctx.lineTo(x,y) : ctx.moveTo(x,y); on = true; } };
      for (let de = -80; de <= 80; de += 10){ const pts = []; for (let ra = 0; ra <= 360; ra += 2) pts.push([ra,de]); poly(pts); }
      for (let ra = 0; ra < 360; ra += 15){ const pts = []; for (let de = -80; de <= 80; de += 2) pts.push([ra,de]); poly(pts); }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    // Líneas de constelaciones
    if (S.lines){
      ctx.strokeStyle = th.line; ctx.lineWidth = W*0.0012; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath();
      for (const id in SKY.lines) for (const seg of SKY.lines[id]){
        let on = false;
        for (const [ra,de] of seg){ const [x,y,alt] = P(ra,de); if (alt < -40){ on=false; continue; } on ? ctx.lineTo(x,y) : ctx.moveTo(x,y); on = true; }
      }
      ctx.stroke();
    }
    // Estrellas (más tenues primero)
    const k = R*0.0147*S.starSize;
    for (let i = SKY.stars.length-1; i >= 0; i--){
      const [ra,de,mag,bv] = SKY.stars[i];
      const [x,y,alt] = P(ra,de);
      if (alt < -35) continue;
      if (alt >= 0) visible.n++;
      // misma escala que d3-celestial (tamaño 3, exponente -0,2): las débiles se ven, las brillantes no se inflan
      const r = k*Math.exp(-0.2*(mag + 2));
      const col = S.realColor && !light ? bvColor(bv) : th.star;
      if (mag < 1 && !light){
        const gl = ctx.createRadialGradient(x,y,0,x,y,r*2.4);
        gl.addColorStop(0, "rgba(255,255,255,.18)"); gl.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x,y,r*2.4,0,Math.PI*2); ctx.fill();
      }
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    }
    // Nombres
    if (S.names){
      // las 88 constelaciones, con su nombre oficial (como en los mapas en inglés)
      ctx.fillStyle = th.star; ctx.globalAlpha = .85; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `500 ${R*0.026}px Jost, sans-serif`; setSpacing(ctx, R*0.001);
      for (const id in SKY.names){
        const n = SKY.names[id]; const [x,y,alt] = P(n.c[0], n.c[1]);
        if (alt < 1) continue;
        ctx.fillText(n.la || n.es, x, y);
      }
      ctx.globalAlpha = 1; setSpacing(ctx, 0);
    }
    ctx.restore();
    if (withCompass) drawCompass(ctx, cx, cy, R, th);
    // Borde
    else if (S.ring){
      ctx.strokeStyle = th.id === "papel" ? th.text : th.star; ctx.globalAlpha = .8; ctx.lineWidth = W*0.0022;
      if (S.shape === "heart") { heartPath(ctx, cx, cy, R*1.035); ctx.stroke(); }
      else { ctx.beginPath(); ctx.arc(cx, cy, R*1.035, 0, Math.PI*2); ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
  }

  // Textos
  ctx.fillStyle = th.text; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  let y = cy + (withCompass ? outer : R*1.035) + W*0.085 + (S.shape === "heart" ? W*0.03 : 0);
  const avail = H - y - W*0.07;
  const base = Math.min(W*0.066, avail*0.2);
  const fs = base*S.titleSize, ts = base*S.textSize;
  if (S.showTitle && S.title.trim()){
    ctx.font = fontSpec("title", fs);
    setSpacing(ctx, S.font === "sans" ? fs*0.08 : 0);
    const t = S.font === "sans" ? S.title.toUpperCase() : S.title;
    const lines = wrap(ctx, t, W*0.82, 2);
    for (const l of lines){ y += fs*1.0; ctx.fillText(l, W/2, y); y += fs*0.12; }
    setSpacing(ctx, 0);
  }
  if (S.message.trim()){
    const ms = base*0.5*S.msgSize; ctx.font = fontSpec("msg", ms); y += ms*0.6;
    for (const l of wrap(ctx, S.message, W*0.7, 3)){ y += ms*1.45; ctx.fillText(l, W/2, y); }
  }
  // separador
  y += ts*0.55;
  ctx.globalAlpha = .55; ctx.fillRect(W/2 - W*0.03, y, W*0.06, Math.max(1, W*0.0012)); ctx.globalAlpha = 1;
  const ls = ts*0.27;
  ctx.font = fontSpec("label", ls); setSpacing(ctx, ls*0.32);
  // Frase, lugar y fecha: mismo formato de letra, una línea cada uno
  const pl = S.place.trim();
  const block = ["El cielo estrellado", "sobre" + (pl ? " " + pl.charAt(0).toLocaleUpperCase("es") + pl.slice(1) : ""), dateLine()];
  setSpacing(ctx, ls*0.06); ctx.globalAlpha = .85;
  const maxW = W*0.8;
  block.forEach((t, i) => {
    y += i ? ls*1.7 : ls*2.3;
    // si un lugar largo no cabe, se reduce la letra de esa línea (hasta 65 %) y, si aún no cabe, pasa a dos líneas
    let size = ls*1.05; ctx.font = fontSpec("label", size);
    const wdt = ctx.measureText(t).width;
    if (wdt > maxW){ size = Math.max(ls*1.05*0.65, size*maxW/wdt); ctx.font = fontSpec("label", size); }
    const lines = ctx.measureText(t).width > maxW ? wrap(ctx, t, maxW, 2) : [t];
    lines.forEach((l, j) => { if (j) y += size*1.5; ctx.fillText(l, W/2, y); });
  });
  ctx.globalAlpha = 1;
  if (S.showCoords){
    const m = moment();
    ctx.font = fontSpec("mono", ls*0.92); setSpacing(ctx, ls*0.12); ctx.globalAlpha = .8;
    y += ls*1.75; ctx.fillText(`${dms(m.lat,"N","S")}   ${dms(m.lon,"E","O")}`, W/2, y);
    ctx.globalAlpha = 1;
  }
  setSpacing(ctx, 0);
  ctx.restore();
  return visible.n;
}

/* ---------- Brújula: escala de grados y rumbos alrededor del mapa ---------- */
const RUMBOS = ["NORTH","NNE","NE","ENE","EAST","ESE","SE","SSE","SOUTH","SSW","SW","WSW","WEST","WNW","NW","NNW"];
function drawCompass(ctx, cx, cy, R, th){
  const col = th.text;
  const pt = (az, rr) => [cx - rr*Math.sin(az*D2R), cy - rr*Math.cos(az*D2R)];
  ctx.save();
  ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = "butt";
  const ring = (rr, lw) => { ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI*2); ctx.stroke(); };
  // Escalera de grados
  const a = R*1.012, b = R*1.04;
  ring(R*1.004, R*0.006); ring(a, R*0.0022); ring(b, R*0.0022);
  ctx.lineWidth = R*0.0018; ctx.beginPath();
  for (let d = 0; d < 360; d++){
    const end = d % 10 === 0 ? R*1.058 : d % 5 === 0 ? R*1.047 : b;
    const [x1,y1] = pt(d, a), [x2,y2] = pt(d, end); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
  }
  ctx.stroke();
  // Números cada 10°
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.font = `400 ${R*0.024}px Jost, sans-serif`; setSpacing(ctx, R*0.002);
  for (let d = 0; d < 360; d += 10){
    const [x,y] = pt(d, R*1.078);
    ctx.save(); ctx.translate(x,y); ctx.rotate(-d*D2R); ctx.fillText(String(d), 0, 0); ctx.restore();
  }
  ring(R*1.098, R*0.0022);
  // Arco grueso interrumpido por los rumbos
  const rArc = R*1.122, rLab = R*1.158, gapDeg = 0.8;
  ctx.lineWidth = R*0.011;
  for (let i = 0; i < 16; i++){
    // cada tramo va centrado bajo su rumbo; el corte queda a mitad de camino entre dos rumbos
    const az1 = i*22.5 - 11.25 + gapDeg, az2 = i*22.5 + 11.25 - gapDeg;
    // acimut az -> ángulo canvas: theta = -90° - az
    ctx.beginPath(); ctx.arc(cx, cy, rArc, (-90 - az2)*D2R, (-90 - az1)*D2R); ctx.stroke();
  }
  ctx.font = `500 ${R*0.034}px Jost, sans-serif`; setSpacing(ctx, R*0.006);
  RUMBOS.forEach((t, i) => {
    const az = i*22.5, [x,y] = pt(az, rLab);
    ctx.save(); ctx.translate(x,y); ctx.rotate(-az*D2R); ctx.fillText(t, 0, 0); ctx.restore();
  });
  setSpacing(ctx, 0);
  ctx.restore();
}

/* ---------- Vista previa ---------- */
const canvas = $("poster"), frameBox = $("frameBox");
/* Formatos: "30x40" en cm o "8x10in" en pulgadas; w y h siempre en cm */
function dims(){
  const inch = S.size.endsWith("in");
  const [a,b] = S.size.replace("in","").split("x").map(Number);
  const f = inch ? 2.54 : 1;
  return {w:a*f, h:b*f, ar:a/b, inch, label: inch ? `${a} × ${b} in` : `${String(a).replace(".",",")} × ${String(b).replace(".",",")} cm`};
}
const FMT_INFO = {
  png:"PNG: máxima calidad, sin pérdida. Ideal para imprenta o para editar.",
  jpg:"JPG: archivo mucho más liviano. Ideal para enviar por WhatsApp o redes.",
  pdf:"PDF al tamaño real del póster, listo para llevar a imprimir."
};
let raf = 0;
function schedule(){ cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
function draw(){
  const {w,h,ar} = dims();
  const bw = frameBox.clientWidth, bh = frameBox.clientHeight;
  let cssH = bh, cssW = cssH*ar;
  if (cssW > bw){ cssW = bw; cssH = cssW/ar; }
  if (cssW < 10) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px";
  canvas.width = Math.round(cssW*dpr); canvas.height = Math.round(cssH*dpr);
  const n = render(canvas.getContext("2d"), canvas.width, canvas.height);
  $("mSize").textContent = dims().label;
  $("mStars").textContent = SKY ? `${n.toLocaleString("es")} estrellas sobre el horizonte` : "";
  info();
}
function info(){
  const m = moment();
  const utc = new Date(m.ms).toISOString().slice(0,16).replace("T"," ");
  const lstH = m.lst/15, hh = Math.floor(lstH), mm = Math.floor((lstH-hh)*60);
  const o = m.off/60, oS = (o >= 0 ? "+" : "−") + String(Math.abs(o)).replace(".",",");
  $("astro").textContent = `UTC ${utc} (UTC${oS}) · tiempo sidéreo local ${hh} h ${String(mm).padStart(2,"0")} min`;
  const {h} = dims();
  const ppi = Math.round(S.res / (h/2.54));
  const ar = dims().ar;
  $("dpi").textContent = `${Math.round(S.res*ar)} × ${S.res} px · ≈ ${ppi} ppp a tamaño real${ppi < 150 ? " (baja para imprimir)" : ""}`;
  $("fmtHint").textContent = FMT_INFO[S.fmt];
  $("dl").textContent = `Descargar ${S.fmt.toUpperCase()}`;
}
new ResizeObserver(schedule).observe(frameBox);

/* ---------- Controles ---------- */
/* Datos: en la versión para PC vienen precargados en sky.js / cities.js (funciona con doble clic); en la web se piden al servidor */
function loadData(file, key){
  if (window[key]) return Promise.resolve(window[key]);
  return fetch(file).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
}
/* Buscador de lugares: base GeoNames (cities.json); mientras carga, la lista corta CITIES */
const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const ALIAS = {"nueva york":"new york city","ny":"new york city","londres":"london","ciudad de mexico":"mexico city","cdmx":"mexico city","df":"mexico city",
  "la habana":"havana","habana":"havana","ciudad de panama":"panama city","panama":"panama city","ciudad de guatemala":"guatemala city","guatemala":"guatemala city",
  "roma":"rome","berlin":"berlin","lisboa":"lisbon","tokio":"tokyo","sidney":"sydney","moscu":"moscow","pekin":"beijing","munich":"munich","bruselas":"brussels",
  "viena":"vienna","atenas":"athens","estambul":"istanbul","el cairo":"cairo","filadelfia":"philadelphia","nueva orleans":"new orleans","los angeles":"los angeles",
  "san pablo":"sao paulo","ginebra":"geneva","florencia":"florence","venecia":"venice","milan":"milan","napoles":"naples","edimburgo":"edinburgh","varsovia":"warsaw",
  "praga":"prague","estocolmo":"stockholm","copenhague":"copenhagen","bogota dc":"bogota","santa fe de bogota":"bogota","cartagena de indias":"cartagena"};
let regionName = cc => cc;
try { const dn = new Intl.DisplayNames(["es"], {type:"region"}); regionName = cc => { try { return dn.of(cc) || cc; } catch { return cc; } }; } catch {}
let DB = CITIES.map(c => { const [n, co] = c[0].split(", "); return {n, k:norm(n), country:co || "", kc:norm(co || ""), lat:c[1], lon:c[2], tz:c[3]}; });
/* Acepta "Lima, Perú", "Perú, Lima", "lima peru" o solo "Perú" (usa la ciudad más poblada del país) */
const isCountry = s => !!s && DB.some(r => r.kc === s || norm(r.cc || "") === s);
const inCountry = (r, c) => !c || r.kc === c || r.kc.startsWith(c) || norm(r.cc || "") === c;
function findPlace(q){
  const parts = q.split(",").map(s => norm(s)).filter(Boolean);
  if (!parts.length) return null;
  const cands = [];
  if (parts.length > 1){
    parts.forEach((p, i) => cands.push([p, parts.filter((_, j) => j !== i).join(" ")]));
  } else {
    const t = parts[0].split(" ");
    cands.push([parts[0], ""]);
    for (let k = t.length - 1; k >= 1; k--){
      cands.push([t.slice(0, k).join(" "), t.slice(k).join(" ")]);
      cands.push([t.slice(k).join(" "), t.slice(0, k).join(" ")]);
    }
  }
  const valid = cands.map(([c, k]) => [ALIAS[c] || c, k]).filter(([c, k]) => !k || isCountry(k));
  const whole = parts.join(" ");
  if (!ALIAS[whole] && isCountry(whole)) return DB.find(r => inCountry(r, whole));
  for (const [c, k] of valid){ const r = DB.find(r => r.k === c && inCountry(r, k)); if (r) return r; }
  for (const [c, k] of valid){ const r = DB.find(r => r.k.startsWith(c) && inCountry(r, k)); if (r) return r; }
  return null;
}
function suggest(q){
  const parts = q.split(",").map(s => norm(s)).filter(Boolean);
  if (parts.length > 1 && isCountry(parts[0])) parts.reverse();
  const c = ALIAS[parts[0]] || parts[0];
  const list = $("placeList"); list.textContent = ""; SUG.clear();
  if (!c || c.length < 2) return;
  const seen = new Set();
  for (const r of DB){
    if (!r.k.startsWith(c)) continue;
    const label = r.country ? `${esName(r)}, ${r.country}` : esName(r);
    if (!SUG.has(label)) SUG.set(label, r);
    if (seen.has(label)) continue; seen.add(label);
    const o = document.createElement("option"); o.value = label; list.appendChild(o);
    if (seen.size >= 8) break;
  }
}
function fmtDeg(v, p, n){ return `${Math.abs(v).toFixed(2).replace(".", ",")}° ${v >= 0 ? p : n}`; }
/* Nombres en español para las ciudades que GeoNames trae en inglés */
const ES_NAMES = {"mexico city":"Ciudad de México","new york city":"Nueva York","london":"Londres","havana":"La Habana","panama city":"Ciudad de Panamá",
  "guatemala city":"Ciudad de Guatemala","rome":"Roma","lisbon":"Lisboa","tokyo":"Tokio","sydney":"Sídney","moscow":"Moscú","beijing":"Pekín",
  "brussels":"Bruselas","vienna":"Viena","athens":"Atenas","istanbul":"Estambul","cairo":"El Cairo","philadelphia":"Filadelfia","new orleans":"Nueva Orleans",
  "geneva":"Ginebra","florence":"Florencia","venice":"Venecia","milan":"Milán","naples":"Nápoles","edinburgh":"Edimburgo","warsaw":"Varsovia",
  "prague":"Praga","stockholm":"Estocolmo","copenhagen":"Copenhague","paris":"París","berlin":"Berlín","munich":"Múnich","los angeles":"Los Ángeles"};
const esName = r => ES_NAMES[r.k] || r.n;
const SUG = new Map();   // etiqueta sugerida -> ciudad
let pinned = null;       // ciudad elegida de la lista (se mantiene mientras no se edite el nombre)
function resolvePlace(){
  const hint = $("locHint");
  if (S.manual){ hint.textContent = "El cielo se calcula con tus coordenadas."; return; }
  if (pinned && norm(S.place) !== norm(esName(pinned))) pinned = null;
  const r = pinned || findPlace(S.place);
  if (r) S.loc = {name:esName(r), country:r.country, lat:r.lat, lon:r.lon, tz:r.tz};
  const where = `${S.loc.name}${S.loc.country ? ", " + S.loc.country : ""} · ${fmtDeg(S.loc.lat,"N","S")}, ${fmtDeg(S.loc.lon,"E","O")}`;
  hint.textContent = r || !S.place.trim() ? `Cielo calculado para ${where}`
    : `No encontramos «${S.place.trim()}». Se mantiene ${where}. Prueba con el nombre de la ciudad más cercana o usa coordenadas propias.`;
}
$("place").addEventListener("input", e => {
  const picked = SUG.get(e.target.value);
  if (picked){
    // elegida de la lista: en el campo y en el póster queda solo el nombre de la ciudad
    pinned = picked; e.target.value = esName(picked);
    $("placeList").textContent = ""; SUG.clear();
  }
  S.place = e.target.value;
  if (!picked) suggest(S.place);
  resolvePlace(); schedule();
});
$("manual").addEventListener("change", e => {
  S.manual = e.target.checked; $("customBox").hidden = !S.manual;
  if (S.manual){ S.lat = S.loc.lat; S.lon = S.loc.lon; $("lat").value = S.lat; $("lon").value = S.lon;
    S.utc = Math.round(tzOffsetMin(S.loc.tz, Date.now())/30)/2; $("utc").value = S.utc; }
  resolvePlace(); schedule();
});
loadData("cities.json", "FIRMAMENTO_CITIES").then(d => {
  DB = d.c.map(([n, cc, lat, lon, tzi]) => ({n, cc, k:norm(n), country:regionName(cc), kc:norm(regionName(cc)), lat, lon, tz:d.tz[tzi]}));
  resolvePlace(); schedule();
}).catch(() => {});
resolvePlace();
for (const id of ["date","time","title","message"]) $(id).addEventListener("input", e => { S[id] = e.target.value; schedule(); });
for (const id of ["lat","lon","utc"]) $(id).addEventListener("input", e => {
  const v = parseFloat(e.target.value); if (!isFinite(v)) return;
  const lim = id === "lat" ? 90 : id === "lon" ? 180 : 14;
  S[id] = Math.max(-lim, Math.min(lim, v)); schedule();
});
for (const id of ["showTime","showCoords","lines","names","milky","grid","compass","ring","frame","realColor"]) $(id).addEventListener("change", e => { S[id] = e.target.checked; schedule(); });
$("starSize").addEventListener("input", e => { S.starSize = +e.target.value; schedule(); });
$("titleSize").addEventListener("input", e => { S.titleSize = +e.target.value; schedule(); });
$("textSize").addEventListener("input", e => { S.textSize = +e.target.value; schedule(); });
$("msgSize").addEventListener("input", e => { S.msgSize = +e.target.value; schedule(); });
$("showTitle").addEventListener("change", e => { S.showTitle = e.target.checked; $("titleBox").hidden = !S.showTitle; schedule(); });
$("size").addEventListener("change", e => { S.size = e.target.value; schedule(); });
$("res").addEventListener("change", e => { S.res = +e.target.value; info(); });
function seg(id, key){
  const box = $(id);
  const sync = () => box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === S[key])));
  box.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; S[key] = b.dataset.v; sync(); schedule(); });
  sync();
}
seg("shape","shape"); seg("font","font"); seg("fmt","fmt");

const tBox = $("themes");
function themeThumbs(){
  tBox.querySelectorAll(".sw").forEach(b => {
    const th = THEMES.find(t => t.id === b.dataset.id), c = b.querySelector("canvas");
    c.width = 72; c.height = 96; const x = c.getContext("2d");
    x.fillStyle = th.poster; x.fillRect(0,0,72,96);
    x.fillStyle = th.map; x.beginPath(); x.arc(36,36,25,0,Math.PI*2); x.fill();
    x.fillStyle = th.star;
    [[30,26,1.3],[44,30,1],[38,42,1.6],[26,40,.9],[46,46,1.1],[34,52,.8],[22,30,.7]].forEach(([a,b2,r]) => { x.beginPath(); x.arc(a,b2,r,0,Math.PI*2); x.fill(); });
    x.fillStyle = th.text; x.fillRect(20,70,32,3); x.globalAlpha=.6; x.fillRect(26,78,20,2); x.globalAlpha=1;
    if (th.poster === "#ffffff" || th.poster === "#f6f3ee"){ x.strokeStyle="rgba(0,0,0,.12)"; x.strokeRect(.5,.5,71,95); }
  });
}
THEMES.forEach(th => {
  const b = document.createElement("button"); b.type = "button"; b.className = "sw"; b.dataset.id = th.id;
  b.appendChild(document.createElement("canvas")); const s = document.createElement("span"); s.textContent = th.name; b.appendChild(s);
  b.addEventListener("click", () => { S.theme = th.id; syncThemes(); schedule(); });
  tBox.appendChild(b);
});
function syncThemes(){ tBox.querySelectorAll(".sw").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === S.theme))); }
syncThemes(); themeThumbs();

/* ---------- Descarga ---------- */
let toastT = 0;
function toast(msg){
  let t = document.querySelector(".toast");
  if (!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, 3800);
}
function fileName(){
  const slug = (S.title || "mapa-estelar").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40) || "mapa-estelar";
  return `${slug}-${S.size.replace(".",",")}${dims().inch ? "" : "cm"}.${S.fmt}`;
}
function showFallback(blob){
  if (S.fmt === "pdf"){ toast("Esta vista no permite guardar el PDF. Elige PNG o JPG y guárdalo desde la imagen."); return; }
  const url = URL.createObjectURL(blob);
  const m = document.createElement("div"); m.className = "modal";
  const box = document.createElement("div"); box.className = "box";
  const p = document.createElement("p"); p.style.margin = "0";
  p.textContent = "Tu póster está listo. Haz clic derecho sobre la imagen (o mantenla pulsada en el móvil) y elige «Guardar imagen».";
  const img = document.createElement("img"); img.src = url; img.alt = "Póster terminado";
  const close = document.createElement("button"); close.className = "btn ghost"; close.type = "button"; close.textContent = "Cerrar";
  close.addEventListener("click", () => { m.remove(); URL.revokeObjectURL(url); });
  box.append(p, img, close); m.appendChild(box); document.body.appendChild(m); close.focus();
}
let jsPDFLoad = null;
function loadJsPDF(){
  if (window.jspdf) return Promise.resolve(window.jspdf.jsPDF);
  return jsPDFLoad || (jsPDFLoad = new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s.onload = () => window.jspdf ? res(window.jspdf.jsPDF) : rej(new Error("jspdf"));
    s.onerror = () => { jsPDFLoad = null; rej(new Error("jspdf")); };
    document.head.appendChild(s);
  }));
}
async function buildFile(c){
  if (S.fmt === "png") return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("toBlob")), "image/png"));
  if (S.fmt === "jpg") return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("toBlob")), "image/jpeg", 0.92));
  const JsPDF = await loadJsPDF();
  const {w, h} = dims();
  const doc = new JsPDF({orientation:"portrait", unit:"mm", format:[w*10, h*10], compress:true});
  doc.addImage(c.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, w*10, h*10);
  return doc.output("blob");
}
let downloadsNS = null;
window.claude?.use?.("downloads").then(d => { downloadsNS = d; }).catch(() => {});
async function download(){
  if (!SKY){ toast("Espera a que cargue el catálogo de estrellas."); return; }
  const btns = [$("dl"), $("dlTop")]; btns.forEach(b => { b.disabled = true; });
  const prev = `Descargar ${S.fmt.toUpperCase()}`; $("dl").textContent = "Generando…";
  try {
    await document.fonts.ready;
    const {ar} = dims(); const H = S.res, W = Math.round(H*ar);
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    render(c.getContext("2d"), W, H);
    if (S.fmt === "jpg" || S.fmt === "pdf"){
      // JPG y PDF no tienen transparencia: se asegura el fondo del póster
      const x = c.getContext("2d"); x.globalCompositeOperation = "destination-over";
      x.fillStyle = (THEMES.find(t => t.id === S.theme) || THEMES[0]).poster; x.fillRect(0, 0, W, H);
    }
    let blob;
    try { blob = await buildFile(c); }
    catch (e){ if (S.fmt === "pdf"){ toast("No se pudo preparar el PDF. Revisa tu conexión o descarga en PNG."); return; } throw e; }
    if (downloadsNS){
      try { await downloadsNS.save({filename:fileName(), data:blob}); toast("Póster descargado."); }
      catch (e){
        if (e && e.code === "declined") toast("Descarga cancelada.");
        else if (e && e.code === "rate_limited") toast("Ya hay una descarga pendiente. Inténtalo en unos segundos.");
        else showFallback(blob);
      }
    } else if (!window.claude){
      // fuera de Claude (archivo en el PC o sitio propio): descarga directa
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = fileName(); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000); toast("Póster descargado.");
    } else showFallback(blob);
  } catch (e){
    toast("No se pudo generar el archivo a esta resolución. Prueba con una resolución menor.");
  } finally {
    btns.forEach(b => { b.disabled = false; }); $("dl").textContent = prev;
  }
}
$("dl").addEventListener("click", download);
$("dlTop").addEventListener("click", download);

/* ---------- Carga ---------- */
schedule();
document.fonts.ready.then(schedule);
["600 20px 'Cormorant Garamond'","italic 500 20px 'Cormorant Garamond'","300 20px Jost","400 20px Jost","500 20px Jost","20px 'Pinyon Script'","20px 'DM Mono'"]
  .forEach(f => document.fonts.load(f).then(schedule).catch(() => {}));
loadData("sky.json", "FIRMAMENTO_SKY").then(d => {
  SKY = d; $("status").hidden = true; schedule();
}).catch(() => { $("status").textContent = "No se pudo cargar el catálogo de estrellas. Recarga la página."; });
})();
