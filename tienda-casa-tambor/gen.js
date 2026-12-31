const {chromium}=require('playwright');const fs=require('fs');const A=require('./art');const {C}=A;
const f=w=>fs.readFileSync(`node_modules/@fontsource/jost/files/jost-latin-${w}-normal.woff2`).toString('base64');
const css=[400,500,600].map(w=>`@font-face{font-family:J;font-weight:${w};src:url(data:font/woff2;base64,${f(w)})}`).join('')+'*{margin:0}body{font-family:J}';
const S=l=>l.map(p=>p[0]=='o'?`<ellipse cx="${p[1]+p[3]/2}" cy="${p[2]+p[4]/2}" rx="${p[3]/2}" ry="${p[4]/2}" fill="${p[5]}"/>`:`<rect x="${p[1]}" y="${p[2]}" width="${p[3]}" height="${p[4]}" rx="${p[6]||0}" fill="${p[5]}"/>`).join('');
const T=(x,y,t,s,c=C.ink,w=600,a='start')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" font-weight="${w}" text-anchor="${a}" letter-spacing="${s>60?-s*.025:0}">${t}</text>`;
const pg=(w,h,bg,i)=>[`<svg width="${w}" height="${h}" style="display:block;background:${bg}" font-family="J">${i}</svg>`,w,h];
const pile=(cx,by,r)=>[[0,-2],[0,-1],[0,0],[0,1],[0,2],[1,-1.5],[1,-.5],[1,.5],[1,1.5],[2,-1],[2,0],[2,1],[3,-.5],[3,.5],[4,0]].flatMap(([l,o])=>A.tab(cx+o*r*2.08,by-r-l*r*1.8,r));
const j={
'pack60':pg(1200,1200,C.aqua,S([['o',130,130,940,940,'#D3EEEB'],...pile(600,900,72)])),
'contenido60':pg(1200,1200,C.pale,T(70,210,'60',220)+T(345,210,'pastillas',84)+S([...Array(60).keys()].flatMap(i=>A.tab(118+(i%10)*107,390+Math.floor(i/10)*126,44)))),
'uso60':pg(1200,1200,C.ink,S([...A.washer(270,190,660)])+T(600,1080,'Siempre con la lavadora vacía.',60,C.white,600,'middle'))};
(async()=>{const b=await chromium.launch();fs.mkdirSync('out',{recursive:true});for(const [k,[h,w,he]] of Object.entries(j)){const p=await b.newPage({viewport:{width:w,height:he}});await p.setContent(`<style>${css}</style>${h}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`out/${k}.jpg`,type:'jpeg',quality:90})}
const p=await b.newPage({viewport:{width:1240,height:1240}});await p.setContent(Object.keys(j).map(k=>`<img style="width:600px;float:left;margin:5px" src="data:image/jpeg;base64,${fs.readFileSync(`out/${k}.jpg`).toString('base64')}">`).join(''));await p.screenshot({path:'sheet.png'});await b.close()})();
