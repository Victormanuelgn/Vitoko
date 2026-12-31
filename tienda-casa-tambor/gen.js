const {chromium}=require('playwright');const fs=require('fs');const A=require('./art');const {C}=A;
const f=w=>fs.readFileSync(`node_modules/@fontsource/jost/files/jost-latin-${w}-normal.woff2`).toString('base64');
const css=[400,500,600].map(w=>`@font-face{font-family:J;font-weight:${w};src:url(data:font/woff2;base64,${f(w)})}`).join('')+'*{margin:0}body{font-family:J}';
const S=l=>l.map(p=>p[0]=='o'?`<ellipse cx="${p[1]+p[3]/2}" cy="${p[2]+p[4]/2}" rx="${p[3]/2}" ry="${p[4]/2}" fill="${p[5]}"/>`:`<rect x="${p[1]}" y="${p[2]}" width="${p[3]}" height="${p[4]}" rx="${p[6]||0}" fill="${p[5]}"/>`).join('');
const T=(x,y,t,s,c=C.ink,w=600,a='start')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-weight="${w}" text-anchor="${a}" letter-spacing="${s>60?-s*.025:0}">${t}</text>`;
const pg=(w,h,bg,i)=>[`<svg width="${w}" height="${h}" style="display:block;background:${bg}" font-family="J">${i}</svg>`,w,h];
const j={
'kit':pg(1200,1200,C.aqua,S([['o',130,130,940,940,'#D3EEEB'],...A.kit(270,250,660)])),
'duo':pg(1200,1200,'#FFE3A0',S([['o',130,130,940,940,'#FFEDC2'],...A.kit(110,360,470),...A.kit(640,360,470)])),
'contenido':pg(1200,1200,C.pale,T(70,130,'Qué trae el kit',84)+S([...[350,450].flatMap(y=>[110,200,290,380,470,560].flatMap(x=>A.tab(x,y,38))),...A.brush(760,270,270),...A.cloth(74,720,330),...A.guide(752,690,300)])+T(70,610,'Pastillas para el tambor',42)+T(720,610,'Cepillo para la goma',42)+T(70,1040,'Paño de microfibra',42)+T(720,1040,'Guía con calendario',42)),
'uso':pg(1200,1200,C.ink,S([...A.washer(270,190,660)])+T(600,1080,'Primero el tambor. Después, la goma.',56,C.white,600,'middle'))};
(async()=>{const b=await chromium.launch();fs.mkdirSync('out',{recursive:true});for(const [k,[h,w,he]] of Object.entries(j)){const p=await b.newPage({viewport:{width:w,height:he}});await p.setContent(`<style>${css}</style>${h}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`out/${k}.jpg`,type:'jpeg',quality:90})}
const p=await b.newPage({viewport:{width:1240,height:1240}});await p.setContent(Object.keys(j).map(k=>`<img style="width:600px;float:left;margin:5px" src="data:image/jpeg;base64,${fs.readFileSync(`out/${k}.jpg`).toString('base64')}">`).join(''));await p.screenshot({path:'sheet.png'});await b.close()})();
