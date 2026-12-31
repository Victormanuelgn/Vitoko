// Ilustraciones propias de Casa Tambor, hechas solo con rectangulos y circulos.
const C={ink:'#0C3B40',mid:'#16565C',aqua:'#BFE5E1',pale:'#E9F6F4',sun:'#FFC94D',white:'#FFFFFF',grey:'#D5E3E3',rub:'#4A6468',coral:'#F2795C'};
// r: [tipo,x,y,w,h,color,radio]
const washer=(x,y,s)=>{const u=s/100,R=(a,b,w,h,c,r=0)=>['r',x+a*u,y+b*u,w*u,h*u,c,r*u],O=(cx,cy,r,c)=>['o',x+(cx-r)*u,y+(cy-r)*u,2*r*u,2*r*u,c];
 return [R(0,0,100,116,C.white,6),R(0,0,100,22,C.pale,6),R(0,16,100,6,C.pale),R(0,22,100,1.2,C.grey),R(7,6,28,10,C.white,2),R(12,10.2,18,1.6,C.grey,.8),O(82,11,6,C.sun),R(81.2,6,1.6,5,C.ink,.8),O(62,11,2,C.grey),O(68.5,11,2,C.grey),
 O(50,68,34,C.grey),O(50,68,31,C.rub),O(50,68,25,C.mid),O(50,68,21,C.aqua),
 ...[0,60,120,180,240,300].map(a=>O(50+13*Math.cos(a*Math.PI/180),68+13*Math.sin(a*Math.PI/180),1.7,C.mid)),O(50,68,1.7,C.mid),O(39,57,4,C.white),R(5,109,16,2,C.grey,1)]};
const tab=(cx,cy,r)=>[['o',cx-r,cy-r+r*.22,2*r,2*r,'#8CCBC6'],['o',cx-r,cy-r,2*r,2*r,C.white],['o',cx-r*.62,cy-r*.62,r*1.24,r*1.24,C.aqua]];
const brush=(x,y,s)=>{const u=s/100;return [['r',x,y,16*u,62*u,C.sun,8*u],['o',x+5*u,y+5*u,6*u,6*u,C.ink],['r',x-3*u,y+58*u,22*u,20*u,C.sun,4*u],...[0,1,2,3,4].map(i=>['r',x-2*u+i*4.2*u,y+77*u,3.2*u,17*u,C.ink,1*u])]};
const cloth=(x,y,s)=>{const u=s/100;return [['r',x,y+20*u,84*u,44*u,'#D8614A',5*u],['r',x,y+10*u,84*u,44*u,C.coral,5*u],['r',x,y,84*u,44*u,'#F79A82',5*u],['r',x+6*u,y+36*u,72*u,2*u,C.white,1*u]]};
const guide=(x,y,s)=>{const u=s/100;return [['r',x,y,62*u,84*u,C.white,3*u],['r',x+8*u,y+10*u,34*u,6*u,C.ink,1*u],...[0,1,2,3].flatMap(r=>[0,1,2].map(c=>['r',x+(8+c*17)*u,y+(26+r*13)*u,12*u,9*u,(r*3+c<1)?C.sun:C.grey,2*u]))]};
const kit=(x,y,s)=>{const u=s/100;return [...guide(x+4*u,y+0*u,74*u),...brush(x+70*u,y+0*u,66*u),...cloth(x+0*u,y+66*u,50*u),...[70,82,94].flatMap(b=>[59,71,83,95].map(a=>[a,b])).flatMap(([a,b])=>tab(x+a*u,y+b*u,5*u))]};
module.exports={C,washer,tab,brush,cloth,guide,kit};
