// ---------- embedded images ----------
async function loadTex(prog){const keys=[['day',1],['night',0],['clouds',0],['water',0],['moon',1],['moonbump',0],['mercury',1],['venus',1],['mars',1],['jupiter',1],['saturn',1],['uranus',1],['neptune',1]];let n=0;
 for(const[k,srgb]of keys){const im=new Image();im.src=TEXSRC[k];await im.decode();const t=new T.Texture(im);t.encoding=srgb?T.sRGBEncoding:T.LinearEncoding;t.wrapS=T.RepeatWrapping;t.anisotropy=8;t.needsUpdate=true;TX[k]=t;TX[k+'I']=im;prog(10+Math.round((++n)*3.8));await tick()}
 // moon relief = real elevation + thousands of small procedural craters
 const c=canvas(2048,1024),g=c.getContext('2d');g.drawImage(TX.moonbumpI,0,0,2048,1024);const st=canvas(64,64),sg=st.getContext('2d'),gr=sg.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.55,'rgba(0,0,0,.3)');gr.addColorStop(.8,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');sg.fillStyle=gr;sg.fillRect(0,0,64,64);
 seed=77;for(let i=0;i<5200;i++){const y=60+rnd()*904,x=rnd()*2048,r=2.5+Math.pow(rnd(),4)*16,sx=1/Math.max(.35,Math.cos((y/1024-.5)*Math.PI));g.globalAlpha=.35+rnd()*.5;g.drawImage(st,x-r*sx,y-r,r*2*sx,r*2)}
 TX.moonB=new T.CanvasTexture(c);TX.moonB.wrapS=T.RepeatWrapping;TX.moonB.anisotropy=8}

function mkEnv(pm,fn){const g=new T.SphereGeometry(10,48,24),p=g.attributes.position,c=new Float32Array(p.count*3),v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const k=fn(v);c[i*3]=k[0];c[i*3+1]=k[1];c[i*3+2]=k[2]}
 g.setAttribute('color',new T.BufferAttribute(c,3));const s=new T.Scene();s.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false})));const t=pm.fromScene(s,.02).texture;g.dispose();return t}

function build(){
 // environment maps for reflections
 try{const pm=new T.PMREMGenerator(ren),lobe=(v,d,s,k)=>Math.exp(-(1-v.dot(d))*s)*k;
  const sd=V(-.19,.55,.81).normalize(),md=V(.8,.27,.35).normalize(),dd=V(.6,.6,.5).normalize();
  W.envSpace=mkEnv(pm,v=>{const s=lobe(v,sd,22,7),e=Math.pow(Math.max(0,-v.y),1.5);return[.012+s+e*.1,.014+s*.95+e*.2,.02+s*.85+e*.42]});
  W.envMoon=mkEnv(pm,v=>{const s=lobe(v,md,22,7),gnd=ss(.05,-.25,v.y)*.42;return[.004+s+gnd,.004+s*.95+gnd*.97,.006+s*.85+gnd*.92]});
  W.envDay=mkEnv(pm,v=>{const s=lobe(v,dd,20,5),h=Math.max(0,v.y),gd=ss(0,-.3,v.y);return[lerp(lerp(1.1,.22,Math.pow(h,.5)),.28,gd)+s,lerp(lerp(1.2,.45,Math.pow(h,.5)),.3,gd)+s*.95,lerp(lerp(1.35,1.0,Math.pow(h,.5)),.26,gd)+s*.8]});pm.dispose()}catch(e){}
 // stars
 {const n=5200,p=new Float32Array(n*3),c=new Float32Array(n*3),s=new Float32Array(n);seed=99;for(let i=0;i<n;i++){const u=rnd()*2-1,a=rnd()*6.283,r=Math.sqrt(1-u*u);p[i*3]=r*Math.cos(a)*60000;p[i*3+1]=u*60000;p[i*3+2]=r*Math.sin(a)*60000;
   const m=Math.pow(rnd(),6),b=.35+m*5,t=rnd();c[i*3]=b*(t<.2?.7:1);c[i*3+1]=b*(t<.2?.82:t>.8?.85:1);c[i*3+2]=b*(t>.8?.6:1);s[i]=1.3+m*2.6}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('cl',new T.BufferAttribute(c,3));g.setAttribute('sz',new T.BufferAttribute(s,1));
  W.stars=new T.Points(g,smat({uniforms:{op:{value:1},pr:{value:1}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
   vertexShader:LDV+'attribute vec3 cl;attribute float sz;uniform float pr;varying vec3 vC;void main(){vC=cl;gl_PointSize=sz*pr;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);'+LDV2+'}',
   fragmentShader:LDF+'uniform float op;varying vec3 vC;void main(){'+LDF2+'float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*op*smoothstep(.5,.1,d),1.);'+OUT+'}'}));W.stars.renderOrder=-9;W.stars.frustumCulled=false;scene.add(W.stars)}
 // milky way
 {const gN=V(.35,.8,-.48).normalize(),gC=V(.7,-.1,.7).normalize(),c=canvas(1024,512),g=c.getContext('2d'),im=g.createImageData(1024,512),d=im.data;
  for(let j=0;j<512;j++){const lat=(.5-(j+.5)/512)*Math.PI,cl=Math.cos(lat),y=Math.sin(lat);for(let i=0;i<1024;i++){const lo=(i+.5)/1024*6.2832,x=-cl*Math.cos(lo),z=cl*Math.sin(lo),b=x*gN.x+y*gN.y+z*gN.z,band=Math.exp(-b*b/.035),ctr=.5+.5*(x*gC.x+y*gC.y+z*gC.z);
   const n=fbm(x*3+5,y*3,z*3,5),dust=ss(.42,.6,fbm(x*7,y*7+3,z*7,4)),v=band*(.25+ctr*.9)*(.35+n*1.3)*(1-dust*.75*band)+Math.pow(n,4)*.25,k=(j*1024+i)*4;
   d[k]=clamp(v*(150+ctr*90),0,255);d[k+1]=clamp(v*(140+ctr*50),0,255);d[k+2]=clamp(v*(175-ctr*40),0,255);d[k+3]=255}}
  g.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;
  W.milky=new T.Mesh(new T.SphereGeometry(70000,48,24),new T.MeshBasicMaterial({map:t,side:T.BackSide,depthWrite:false,depthTest:false,fog:false,color:C(0xffffff,.55)}));W.milky.renderOrder=-11;W.milky.frustumCulled=false;scene.add(W.milky)}
 // daytime sky dome
 W.sky=new T.Mesh(new T.SphereGeometry(50000,32,16),new T.ShaderMaterial({uniforms:{top:{value:new T.Color()},bot:{value:new T.Color()},sunDir:U.sun,sk:{value:1}},side:T.BackSide,depthWrite:false,depthTest:false,
  vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 top,bot,sunDir;uniform float sk;varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=mix(bot,top,pow(clamp(d.y,0.,1.),.5));float s=max(dot(d,sunDir),0.);c+=vec3(1.,.9,.7)*(pow(s,900.)*16.+pow(s,60.)*.45+pow(s,6.)*.15)*sk;gl_FragColor=vec4(c,1.);'+OUT+'}'}));
 W.sky.renderOrder=-10;W.sky.frustumCulled=false;scene.add(W.sky);
 // sun
 {const t=ctex(256,256,(g,w)=>{const r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.06,'rgba(255,255,255,1)');r.addColorStop(.12,'rgba(255,255,255,.35)');r.addColorStop(.4,'rgba(255,255,255,.06)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,w);
   g.translate(128,128);for(let i=0;i<8;i++){g.rotate(Math.PI/4);const l=g.createLinearGradient(0,0,126,0);l.addColorStop(0,'rgba(255,255,255,.5)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.beginPath();g.moveTo(0,-2.2);g.lineTo(i%2?80:126,0);g.lineTo(0,2.2);g.fill()}});
  W.sunS=new T.Sprite(new T.SpriteMaterial({map:t,color:new T.Color(14,12.5,10),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));W.sunS.scale.set(11000,11000,1);scene.add(W.sunS)}
 W.sunDir=V(-.19,.55,.81).normalize();
 // Earth
 const es=W.earthSet=new T.Group();scene.add(es);
 W.earthM=smat({uniforms:{day:{value:TX.day},night:{value:TX.night},clouds:{value:TX.clouds},water:{value:TX.water},sunDir:U.sun,ct:{value:0}},
  vertexShader:LDV+'varying vec2 vUv;varying vec3 vN,vW;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;'+LDV2+'}',
  fragmentShader:LDF+GLN+`uniform sampler2D day,night,clouds,water;uniform vec3 sunDir;uniform float ct;varying vec2 vUv;varying vec3 vN,vW;void main(){`+LDF2+`
vec3 N=normalize(vN),Vd=normalize(cameraPosition-vW),L=sunDir;float ndl=dot(N,L),dayf=smoothstep(-.1,.25,ndl);
vec3 alb=texture2D(day,vUv).rgb;float dt=fb(vUv*vec2(1800.,900.));alb*=.9+.2*dt;
vec2 cu=vUv+vec2(ct,0.);float cl=texture2D(clouds,cu).r;cl=clamp(cl*(.75+.6*fb(cu*vec2(900.,450.)))*1.15,0.,1.);float sh=texture2D(clouds,cu+vec2(.0025,.0012)).r;
float wat=texture2D(water,vUv).r;vec3 H=normalize(L+Vd);float nh=max(dot(N,H),0.);float sp=(pow(nh,140.)*5.+pow(nh,18.)*.22)*wat*(1.-cl);
vec3 col=mix(alb*(1.-sh*.4),vec3(1.),cl);vec3 lit=col*max(ndl,0.)*1.75+sp*vec3(1.,.93,.78)*step(0.,ndl);
float nl=smoothstep(.14,.55,texture2D(night,vUv).r);vec3 city=vec3(1.,.66,.3)*nl*1.6*(1.-dayf)*(1.-cl*.7);
float fr=pow(1.-max(dot(N,Vd),0.),2.6);vec3 atm=mix(vec3(.22,.48,1.),vec3(1.,.45,.2),smoothstep(.22,-.02,ndl));lit+=atm*fr*(.03+dayf*1.1);
gl_FragColor=vec4(lit+city+col*.006,1.);`+OUT+'}'});
 W.spin=new T.Group();W.earth=new T.Mesh(new T.SphereGeometry(800,128,64),W.earthM);W.spin.add(W.earth);
 W.atmo=new T.Mesh(new T.SphereGeometry(820,96,48),smat({uniforms:{sunDir:U.sun},transparent:true,blending:T.AdditiveBlending,side:T.BackSide,depthWrite:false,
  vertexShader:LDV+'varying vec3 vN,vW;void main(){vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;'+LDV2+'}',
  fragmentShader:LDF+'uniform vec3 sunDir;varying vec3 vN,vW;void main(){'+LDF2+'vec3 N=normalize(vN);float f=-dot(N,normalize(cameraPosition-vW));float i=pow(clamp(f/.215,0.,1.),2.2);float d=dot(N,sunDir);vec3 c=mix(vec3(1.,.45,.2),vec3(.22,.5,1.),smoothstep(-.02,.12,d));gl_FragColor=vec4(c*i*(.015+smoothstep(-.1,.2,d)*1.5),1.);'+OUT+'}'}));
 es.add(W.spin,W.atmo);
 // Moon
 W.M=V(7000,0,-2500);const ms=W.moonSet=new T.Group();ms.position.copy(W.M);scene.add(ms);W.mspin=new T.Group();ms.add(W.mspin);
 W.moon=new T.Mesh(new T.SphereGeometry(220,128,64),new T.MeshStandardMaterial({map:TX.moon,bumpMap:TX.moonB,bumpScale:1.6,roughness:1,metalness:0,envMapIntensity:0,color:C(0xffffff,1.1)}));W.mspin.add(W.moon);
 buildTraj();buildPad();buildVehicles();buildSurface();buildOcean();buildSolar();
 W.lmC=V(0,3.5,0);W.occ=[[W.earthSet,V(),800],[W.moonSet,W.M,220],[W.surf,W.lmC,3.3],[W.sol,V(),100]];
 W.groups=[W.pad,W.earthSet,W.moonSet,W.surf,W.ocean,W.stackG,W.orbG,W.freeG,W.travel,W.sky,W.sunS,W.milky,W.stars,W.sol,W.gal];
}
const vis=(...a)=>{for(const o of W.groups)o.visible=a.includes(o)};

// ---------- global trajectory (figure 8) ----------
function buildTraj(){const D=W.M.clone().normalize(),Pp=V(-D.z,0,D.x),ML=W.M.length(),AB=(a,b)=>D.clone().multiplyScalar(a).addScaledVector(Pp,b);W.AB=AB;W.D=D;W.Pp=Pp;W.ab=[];
 const o=[],ab=(a,b)=>{W.abL.push([a,b]);return AB(a,b)};W.abL=[];
 for(let th=Math.PI/2;th<=7*Math.PI/2+.01;th+=Math.PI/9)o.push(ab(Math.cos(th)*960,Math.sin(th)*960));const nOrb=o.length-1;
 for(const[a,b]of[[1300,-1080],[2800,-930],[4300,-560],[5600,-130],[6500,110],[7000,215]])o.push(ab(a,b));const nTL=o.length;
 for(let ph=Math.PI/2+.6;ph>=-2.5*Math.PI-.01;ph-=Math.PI/6)o.push(ab(ML+300*Math.cos(ph),300*Math.sin(ph)));o.push(ab(ML,-300));
 const abO=W.abL;W.abL=[];const r=[ab(ML,-300)];for(const[a,b]of[[6700,-335],[5600,-210],[4300,150],[2800,620],[1400,930],[500,985],[120,900],[-150,786]])r.push(ab(a,b));const abR=W.abL;
 const len=(p,n)=>{let s=0;for(let i=1;i<=n;i++)s+=p[i].distanceTo(p[i-1]);return s};
 W.OUT=new T.CatmullRomCurve3(o,false,'centripetal');W.RET=new T.CatmullRomCurve3(r,false,'centripetal');W.OUT.arcLengthDivisions=W.RET.arcLengthDivisions=600;
 const tot=len(o,o.length-1);W.uOrb=len(o,nOrb)/tot;W.uTL=len(o,nTL)/tot;W.abO=abO;W.abR=abR;
 const tube=(cv,col,seg)=>new T.Mesh(new T.TubeGeometry(cv,seg,13,6,false),smat({uniforms:{pg:{value:1},col:{value:C(col,2.4)},time:U.time,nd:{value:seg/4}},transparent:true,
  vertexShader:LDV+'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);'+LDV2+'}',
  fragmentShader:LDF+'uniform float pg,time,nd;uniform vec3 col;varying vec2 vUv;void main(){'+LDF2+'if(vUv.x>pg)discard;float d=smoothstep(.35,.5,abs(fract(vUv.x*nd-time*.9)-.5));float hd=exp(-(pg-vUv.x)*90.)*step(pg,.999);gl_FragColor=vec4(col*(.3+.7*d)+col*hd*3.,1.);'+OUT+'}'}));
 W.tubeO=tube(W.OUT,0x58d4ff,520);W.tubeR=tube(W.RET,0xff8a3d,300);
 W.travel=new T.Group();W.travel.add(W.tubeO,W.tubeR);scene.add(W.travel);
 W.mship=new T.Group();W.travel.add(W.mship);W.mglow=glow(0xffd36b,300,1.5);W.travel.add(W.mglow)}

// ---------- Saturn V parts (meters) ----------
function rocketTex(w,h,f){return ctex(w,h,(g,W_,H)=>{g.fillStyle='#efeeea';g.fillRect(0,0,W_,H);g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=2;for(let x=0;x<W_;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}f(g,W_,H);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=3;for(const y of[.002,.33,.66,.998]){g.beginPath();g.moveTo(0,H*y);g.lineTo(W_,H*y);g.stroke()}})}
function vtext(g,txt,x,y,maxLen,size,col){g.save();g.translate(x,y);g.rotate(-Math.PI/2);fit(g,txt,maxLen,size);g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,0);g.restore()}
function rocketTextures(){
 TX.s1=rocketTex(1024,2048,(g,w,h)=>{g.fillStyle='#141418';g.fillRect(0,h*.93,w,h*.07);g.fillRect(0,h*.62,w*.25,h*.31);g.fillRect(w*.5,h*.62,w*.25,h*.31);g.fillRect(0,h*.015,w,h*.012);g.fillRect(0,h*.3,w,h*.01);vtext(g,'CAMELIA · ALICIA · OCÉANE',w*.875,h*.45,h*.8,150,'#1b2a6b')});
 TX.s2=rocketTex(1024,1024,(g,w,h)=>{g.fillStyle='#141418';g.fillRect(0,h*.8,w,h*.2);g.fillRect(0,0,w,h*.025);vtext(g,'APOLLO 11',w*.875,h*.4,h*.62,150,'#c0392b')});
 TX.s4=rocketTex(1024,1024,(g,w,h)=>{g.fillStyle='#141418';g.fillRect(0,h*.62,w,h*.38);g.fillStyle='#efeeea';g.fillRect(w*.75,h*.62,w*.25,h*.2)});
 TX.sm=ctex(1024,512,(g,w,h)=>{g.fillStyle='#b9bdc4';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle=i%2?'#e9ebee':'#d2d5da';g.fillRect(i*128+8,h*.1,112,h*.8);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.strokeRect(i*128+8,h*.1,112,h*.8)}
  g.fillStyle='#1b2a6b';g.fillRect(w*.75+8,h*.34,w*.25-16,h*.32);fit(g,'OCÉANE',w*.2,110);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('OCÉANE',w*.875,h*.51)});
 const fc=canvas(256,256),fg=fc.getContext('2d');fg.fillStyle='#808080';fg.fillRect(0,0,256,256);seed=4;for(let i=0;i<260;i++){const v=60+rnd()*140;fg.fillStyle=`rgb(${v},${v},${v})`;fg.beginPath();const x=rnd()*256,y=rnd()*256;fg.moveTo(x,y);for(let k=0;k<4;k++)fg.lineTo(x+(rnd()-.5)*46,y+(rnd()-.5)*46);fg.fill()}
 TX.foilN=normalFrom(fc,2.2);TX.foilN.repeat.set(3,2);
 TX.fabN=normalFrom(pixTex(64,64,(u,v,d,k)=>{const x=u*64,y=v*64,w=128+70*Math.sin(x*Math.PI/2)*Math.sin(y*Math.PI/2)+(h3(x|0,y|0,3)-.5)*60;d[k]=d[k+1]=d[k+2]=w;d[k+3]=255}),1.4);TX.fabN.repeat.set(5,5);
 TX.patch=new T.CanvasTexture(drawPatch(256));TX.patch.encoding=T.sRGBEncoding;TX.patch.anisotropy=8}
const foilM=()=>mat(0xd9a233,{metalness:.9,roughness:.32,normalMap:TX.foilN,normalScale:new T.Vector2(1.1,1.1),envMapIntensity:1.5});
function makeS1(){const g=new T.Group(),wm=mat(0xffffff,{map:TX.s1,roughness:.45,metalness:.05});g.add(cyl(5.05,5.05,42,wm,6,48));g.add(cyl(5.05,5.5,2.2,mat(0x18181c),4,48));
 g.engines=[[0,0],[2.9,2.9],[-2.9,2.9],[2.9,-2.9],[-2.9,-2.9]];for(const[x,z]of g.engines){const b=bell(.75,1.8,5,bellM());b.position.set(x,5,z);g.add(b);g.add(at(cyl(.9,.75,1,mat(0x55555c,{metalness:.8}),5,12),x,5.5,z))}
 const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(3,-.6);sh.lineTo(3,1.4);sh.lineTo(0,7);sh.closePath();const fg=new T.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:false});fg.translate(0,0,-.17);
 const fm=mat(0x18181c);for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,f=new T.Mesh(fg,fm);f.position.set(Math.cos(a)*5,2.5,Math.sin(a)*5);f.rotation.y=-a;g.add(f);
  const fa=cyl(.5,1.5,7,mat(0xeeeeee),2);fa.position.x=Math.cos(a)*4.6;fa.position.z=Math.sin(a)*4.6;g.add(fa)}
 return g}
function makeS2(){const g=new T.Group();g.add(cyl(5.05,5.05,25,mat(0xffffff,{map:TX.s2,roughness:.45}),0,48));for(const[x,z]of[[0,0],[2.4,2.4],[-2.4,2.4],[2.4,-2.4],[-2.4,-2.4]]){const b=bell(.5,1.1,2.6,bellM());b.position.set(x,.4,z);g.add(b)}return g}
function makeS4B(){const g=new T.Group(),wm=mat(0xf0efe9,{roughness:.45});g.add(cyl(3.3,5.05,4,mat(0x1d1d22),0,48));g.add(cyl(3.3,3.3,14.5,mat(0xffffff,{map:TX.s4,roughness:.45}),4,48));g.add(cyl(3.3,3.3,.9,mat(0xc8c8c2,{metalness:.5}),18.5,48));
 const b=bell(.5,1.15,3.2,bellM());b.position.y=1;g.add(b);g.fl=plume(1.0,22,1,3.2);g.fl.position.y=-2.2;g.add(g.fl);
 const sla=new T.Group();sla.position.y=19.4;g.add(sla);sla.add(cyl(3.0,3.3,1.2,wm,0,48));
 const pm=mat(0xe8e8e2,{side:T.DoubleSide,roughness:.5});g.petals=[];
 for(let i=0;i<4;i++){const th=i*Math.PI/2,c=th+Math.PI/4,rd=V(Math.sin(c),0,Math.cos(c));const geo=new T.CylinderGeometry(1.96,3.0,7.3,12,1,true,th,Math.PI/2);
  const pv=new T.Group();pv.position.copy(rd).multiplyScalar(3.0);pv.position.y=1.2;const me=new T.Mesh(geo,pm);me.position.copy(rd).multiplyScalar(-3.0);me.position.y=3.65;pv.add(me);sla.add(pv);
  g.petals.push({pv,rd,ax:V(0,1,0).cross(rd).normalize(),base:pv.position.clone()})}
 return g}
function makeCSM(les){const g=new T.Group();g.sm=new T.Group();g.add(g.sm);const rm=mat(0x9a9da4,{metalness:.7,roughness:.4});
 g.sm.add(cyl(1.96,1.96,7.5,mat(0xffffff,{map:TX.sm,metalness:.65,roughness:.3,envMapIntensity:1.2}),0,48));g.sm.add(cyl(1.5,1.96,.5,rm,-.5,32));
 const b=bell(.45,1.3,3.2,bellM());b.position.y=-.3;g.sm.add(b);g.fl=plume(1.25,20,1,3);g.fl.position.y=-3.6;g.sm.add(g.fl);
 for(let i=0;i<4;i++){const a=i*Math.PI/2+.3,q=new T.Group();q.position.set(Math.cos(a)*2.02,6.2,Math.sin(a)*2.02);q.rotation.y=-a;q.add(box(.25,.5,.5,rm,0,0,0));for(const[y,z]of[[.35,0],[-.35,0],[0,.35],[0,-.35]]){const n=cyl(.05,.11,.22,rm,0,8);n.rotation.z=-Math.PI/2;n.position.set(.2,y,z);q.add(n)}g.sm.add(q)}
 const dish=new T.Group();dish.add(strut(V(0,0,0),V(0,-.4,1.9),.05,rm));for(const[x,y]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]]){const dm=new T.Mesh(new T.SphereGeometry(.55,14,6,0,6.3,0,.9),mat(0xeeeeee,{side:T.DoubleSide,metalness:.4}));dm.rotation.x=Math.PI/2;dm.position.set(x,y-.4,2.25);dish.add(dm)}dish.position.set(0,.6,-1.96);dish.rotation.y=Math.PI;g.sm.add(dish);
 g.cm=new T.Group();g.add(g.cm);g.cm.add(cyl(.35,1.96,3.2,mat(0xdfe3e8,{metalness:.95,roughness:.22,envMapIntensity:1.4}),7.5,48));g.cm.add(cyl(.22,.3,.3,rm,10.7,12));
 for(const a of[-.5,.5]){const w=box(.34,.3,.04,mat(0x05080f,{roughness:.1,metalness:.9}),Math.sin(a)*1.22,9.2,Math.cos(a)*1.22);w.rotation.set(-.52,a,0,'YXZ');g.cm.add(w)}
 if(les){g.les=new T.Group();g.add(g.les);g.les.add(cyl(.45,2.02,3.3,mat(0xf5f5f0,{roughness:.4}),7.45,48));const lm=mat(0xb02a1e);
  for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;g.les.add(strut(V(Math.cos(a)*.5,10.6,Math.sin(a)*.5),V(Math.cos(a)*.25,14,Math.sin(a)*.25),.06,lm));g.les.add(strut(V(Math.cos(a)*.5,10.6,Math.sin(a)*.5),V(Math.cos(a+1.57)*.25,14,Math.sin(a+1.57)*.25),.04,lm))}
  g.les.add(cyl(.33,.33,4.2,mat(0xf0f0f0),14,16));g.les.add(cyl(.05,.33,1.2,lm,18.2,16))}
 return g}
function makeLM(){const g=new T.Group(),foil=foilM(),grey=mat(0xc4c8cc,{metalness:.75,roughness:.38}),dark=mat(0x22242a,{metalness:.5,roughness:.5}),legm=mat(0xc9c9c2,{metalness:.8,roughness:.35});
 const de=g.descent=new T.Group();g.add(de);de.add(cyl(2.1,2.1,1.7,foil,1.4,8));de.add(cyl(2.14,2.14,.12,dark,3.0,8));de.add(cyl(2.14,2.14,.1,dark,1.4,8));const bl=bell(.3,.85,1.15,bellM());bl.position.y=1.42;de.add(bl);
 g.dfl=plume(.7,7,1,2.6);g.dfl.position.y=.35;de.add(g.dfl);de.add(box(1.1,.08,.9,grey,0,3.05,2.45));
 const legs=g.legs=new T.Group();de.add(legs);
 for(let i=0;i<4;i++){const a=i*Math.PI/2,d=V(Math.sin(a),0,Math.cos(a)),p=V(d.z,0,-d.x);const top=d.clone().multiplyScalar(2).setY(2.6),foot=d.clone().multiplyScalar(4.1).setY(.3),mid=d.clone().multiplyScalar(3.26).setY(1.25);
  legs.add(strut(top,foot,.1,foil));legs.add(strut(d.clone().multiplyScalar(1.9).setY(1.5).addScaledVector(p,.9),mid,.05,legm));legs.add(strut(d.clone().multiplyScalar(1.9).setY(1.5).addScaledVector(p,-.9),mid,.05,legm));
  const fp=cyl(.44,.52,.16,foil,0,16);fp.position.x=d.x*4.15;fp.position.z=d.z*4.15;legs.add(fp);
  if(i===0){for(const s of[-.3,.3])legs.add(strut(V(s,2.95,2.35),V(s,.5,4.0),.03,legm));for(let k=1;k<8;k++){const t=k/8;legs.add(box(.6,.04,.06,legm,0,lerp(2.95,.5,t),lerp(2.35,4.0,t)))}}}
 const as=g.ascent=new T.Group();as.position.y=3.1;g.add(as);
 as.add(box(2.6,2.2,2.3,grey,0,1.3,.2));as.add(box(2.2,1.7,.5,mat(0xa9aeb5,{metalness:.75,roughness:.4}),0,1.5,1.45));as.add(box(2,1.4,1.2,dark,0,1.2,-1.5));as.add(box(2.1,.35,1.3,foil,0,.35,-1.5));as.add(box(2.7,.3,2.4,foil,0,.2,.2));
 const tri=new T.Shape();tri.moveTo(-.28,-.22);tri.lineTo(.28,-.22);tri.lineTo(0,.3);tri.closePath();for(const s of[-1,1]){const w=new T.Mesh(new T.ShapeGeometry(tri),mat(0x05080f,{roughness:.08,metalness:.9}));w.position.set(s*.55,1.85,1.71);w.rotation.z=s*.35;as.add(w)}
 as.add(box(.8,.8,.02,mat(0x5a5f66,{metalness:.6}),0,1.05,1.71));
 for(const s of[-1,1])as.add(ball(.58,foil,s*1.55,.9,-.2));
 as.add(cyl(.55,.55,.6,grey,2.4,16));const rd=new T.Mesh(new T.SphereGeometry(.4,14,8,0,6.3,0,1),mat(0xeeeeee,{side:T.DoubleSide,metalness:.5}));rd.position.set(.9,2.75,1.1);rd.rotation.x=1.2;as.add(rd);as.add(strut(V(.9,2.4,1),V(.9,2.75,1.1),.04,legm));
 as.add(strut(V(-.9,2.4,-.6),V(-1.1,3.5,-.8),.025,legm));
 for(const[x,z]of[[1.42,1.2],[-1.42,1.2],[1.42,-.9],[-1.42,-.9]]){as.add(box(.3,.3,.3,dark,x,2.1,z));for(const[dx,dy]of[[.2,0],[0,.2],[0,-.2]]){const n=cyl(.04,.09,.16,legm,0,6);n.position.set(x+Math.sign(x)*dx,2.1+dy-.08,z);as.add(n)}}
 const np=new T.Mesh(new T.PlaneGeometry(2.3,.4),new T.MeshStandardMaterial({map:ctex(1024,180,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);fit(c,'CAMELIA & ALICIA',w-60,120);c.fillStyle='#1b2a6b';c.textAlign='center';c.textBaseline='middle';c.fillText('CAMELIA & ALICIA',w/2,h/2+6)}),roughness:.6}));np.position.set(0,.46,1.36);as.add(np);
 const ab=bell(.2,.45,.5,bellM());as.add(ab);g.afl=plume(.4,5,1,2.4);g.afl.position.y=-.4;as.add(g.afl);
 return g}
// ---------- launch pad ----------
function buildPad(){const p=W.pad=new T.Group();scene.add(p);
 const gt=new T.CanvasTexture(pixTex(512,512,(u,v,d,k)=>{const n=fbm(u*5,v*5,1.5,5),m=fbm(u*26,v*26,7,3),wet=ss(.57,.6,n),dry=ss(.44,.36,n);let r=lerp(52,84,m),g=lerp(84,112,m),b=lerp(40,52,m);r=lerp(r,138,dry*.6);g=lerp(g,128,dry*.6);b=lerp(b,88,dry*.6);d[k]=lerp(r,30,wet);d[k+1]=lerp(g,70,wet);d[k+2]=lerp(b,104,wet);d[k+3]=255}));
 gt.encoding=T.sRGBEncoding;gt.wrapS=gt.wrapT=T.MirroredRepeatWrapping;gt.repeat.set(20,20);gt.anisotropy=8;
 const gr=new T.Mesh(new T.PlaneGeometry(60000,60000),mat(0xffffff,{map:gt,roughness:.95,envMapIntensity:.3}));gr.rotation.x=-Math.PI/2;gr.position.y=-12;gr.receiveShadow=true;p.add(gr);
 const sea=new T.Mesh(new T.PlaneGeometry(120000,50000),mat(0x0d3a66,{roughness:.18,metalness:.2,envMapIntensity:1.1}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-11.6,-33000);p.add(sea);
 const ct=ctex(512,512,(g,w)=>{g.fillStyle='#a3a199';g.fillRect(0,0,w,w);seed=18;for(let i=0;i<1400;i++){const v=120+rnd()*70;g.fillStyle=`rgba(${v},${v},${v-6},.25)`;g.fillRect(rnd()*w,rnd()*w,2+rnd()*30,2+rnd()*10)}g.strokeStyle='rgba(60,60,60,.35)';g.lineWidth=2;for(let i=0;i<w;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,w);g.moveTo(0,i);g.lineTo(w,i);g.stroke()}});ct.wrapS=ct.wrapT=T.RepeatWrapping;ct.repeat.set(6,6);
 const con=mat(0xffffff,{map:ct,roughness:.9,envMapIntensity:.3});const hill=cyl(150,210,6,con,-12,8);hill.rotation.y=Math.PI/8;p.add(hill);p.add(box(52,6,44,mat(0x7d7b76,{roughness:.8}),0,-3,0));p.add(box(330,.4,22,mat(0x2a2826,{roughness:1}),0,-6,0));
 const road=box(60,.5,2300,mat(0xb9a988,{roughness:1,envMapIntensity:.2}),0,-11.7,0);road.position.set(-520,-11.7,-900);road.rotation.y=Math.atan2(-900+150,-1750)+0;road.rotation.y=.47;p.add(road);
 const red=mat(0xb5301f,{roughness:.55,metalness:.3}),beams=[],bm=(a,b,t=.7)=>beams.push([a,b,t]),tw=W.tower=new T.Group();tw.position.x=-26;p.add(tw);
 for(const[x,z]of[[-6,-6],[6,-6],[-6,6],[6,6]])bm(V(x,0,z),V(x,124,z),1.2);
 for(let y=0;y<124;y+=7.75){const c=[V(-6,y,-6),V(6,y,-6),V(6,y,6),V(-6,y,6)];for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4];bm(a.clone().setY(y+7.75),b.clone().setY(y+7.75),.55);bm(a,b.clone().setY(y+7.75),.4)}}
 bm(V(-10,126,0),V(24,126,0),2.2);bm(V(0,124,0),V(0,134,0),1.5);bm(V(0,134,0),V(22,127,0),.4);bm(V(0,134,0),V(-9,127,0),.4);
 const im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),red,beams.length),m4=new T.Matrix4(),qq=new T.Quaternion();beams.forEach(([a,b,t],i)=>{const d=b.clone().sub(a),l=d.length();qq.setFromUnitVectors(V(0,1,0),d.normalize());m4.compose(a.clone().add(b).multiplyScalar(.5),qq,V(t,l,t));im.setMatrixAt(i,m4)});im.castShadow=im.receiveShadow=true;tw.add(im);
 for(let y=15.5;y<124;y+=15.5)tw.add(box(12.6,.4,12.6,mat(0x55585e,{roughness:.8}),0,y,0));
 W.arms=[];for(const[y,l]of[[28,15],[56,15],[80,17],[94,18],[108,19]]){const a=new T.Group();a.position.set(6,y,0);a.add(box(l,2.2,2.8,mat(0x8f959c,{metalness:.5}),l/2,0,0));a.add(box(l,.3,3.2,red,l/2,1.3,0));tw.add(a);W.arms.push(a)}
 const vt=ctex(256,256,(g,w)=>{g.fillStyle='#e6e4dc';g.fillRect(0,0,w,w);g.fillStyle='rgba(0,0,0,.08)';for(let i=0;i<w;i+=8)g.fillRect(i,0,2,w);g.fillStyle='#1b2540';for(const x of[40,104,168])g.fillRect(x,70,34,186)});
 p.add(box(200,160,150,mat(0xffffff,{map:vt,roughness:.7}),-1400,68,-2700));p.add(box(120,50,90,mat(0xd8d6ce),-1560,13,-2600));
 // clouds
 const cts=[1,2,3].map(s=>{const t=new T.CanvasTexture(pixTex(256,128,(u,v,d,k)=>{const x=u*2-1,y=v*2-1,n=fbm(u*4+s*9,v*3,s*3.7,5),a=clamp((1-Math.pow(Math.abs(x),2.4)-Math.pow(Math.abs(y),2)*1.2)*1.5+(n-.5)*2.2-.35,0,1),sh=clamp(.72+(.5-v)*.5+(n-.5)*.4,0,1)*255;d[k]=sh;d[k+1]=sh;d[k+2]=Math.min(255,sh+8);d[k+3]=a*255}));t.encoding=T.sRGBEncoding;return t});
 const cl=W.cloudsG=new T.Group();p.add(cl);seed=31;for(let i=0;i<60;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cts[i%3],transparent:true,depthWrite:false,opacity:.95,color:C(0xffffff,1.25)}));const far=i>=36,sc=far?2600+rnd()*2600:600+rnd()*900,a=rnd()*6.28,d=far?7000+rnd()*14000:500+rnd()*2300;s.scale.set(sc,sc*.5,1);s.position.set(Math.cos(a)*d,far?1500+rnd()*1500:1150+rnd()*420,Math.sin(a)*d-(far?3000:0));cl.add(s)}
 W.saturn=new T.Group();W.saturn.rotation.y=Math.PI/4;p.add(W.saturn);W.s1=makeS1();W.saturn.add(W.s1);const s2=makeS2();s2.position.y=48;W.saturn.add(s2);const s4=makeS4B();s4.position.y=73;W.saturn.add(s4);const c=makeCSM(true);c.position.y=73+27.9;W.saturn.add(c);
 W.fl1=plume(4.4,95,0,2.1);W.fl1.position.y=1;W.saturn.add(W.fl1);shadowAll(W.saturn)}

// ---------- space vehicles ----------
function buildVehicles(){W.stackG=new T.Group();W.orbG=new T.Group();W.freeG=new T.Group();scene.add(W.stackG,W.orbG,W.freeG);
 W.vS2=makeS2();W.vS4=makeS4B();W.vS4.position.y=25;W.csm=makeCSM(false);W.lm=makeLM();
 W.lblO=label('OCÉANE','#a99bff');setH(W.lblO,3.6);W.lblCA=label('CAMELIA & ALICIA','#ff7eb6');setH(W.lblCA,3.6);W.orbG.add(W.lblO,W.lblCA);
 const mc=makeCSM(false),ml=makeLM();ml.position.y=0;mc.rotation.x=Math.PI;mc.position.y=LM_TOP+CSM_LEN;const mi=new T.Group();mi.add(mc,ml);mi.position.z=-8;mi.rotation.x=Math.PI/2;W.mship.add(mi);W.mship.scale.setScalar(26);W.mLM=ml;
 const cm=W.cap=new T.Group();cm.add(cyl(.35,1.96,3.2,mat(0xdfe3e8,{metalness:.95,roughness:.25,envMapIntensity:1.3}),0,40));cm.add(cyl(1.96,1.8,.35,mat(0x5a3c22,{roughness:.9}),-.35,40));cm.add(cyl(.22,.3,.3,mat(0x888888),3.2,12));
 const chT=ctex(256,64,(g,w,h)=>{for(let i=0;i<16;i++){g.fillStyle=i%2?'#ffffff':'#ff5a1e';g.fillRect(i*16,0,16,h)}});
 const ch=W.chutes=new T.Group();ch.position.y=3.2;cm.add(ch);const lp=[];
 for(let i=0;i<3;i++){const a=i*2.094,cx=Math.cos(a)*8,cz=Math.sin(a)*8;const cg=new T.SphereGeometry(11,32,10,0,6.283,0,1.15),pp=cg.attributes.position;for(let k=0;k<pp.count;k++){const x=pp.getX(k),z=pp.getZ(k),s=1+.045*Math.abs(Math.sin(Math.atan2(z,x)*8))*(1-pp.getY(k)/11)*3;pp.setX(k,x*s);pp.setZ(k,z*s)}cg.computeVertexNormals();
  const c=new T.Mesh(cg,mat(0xffffff,{map:chT,side:T.DoubleSide,roughness:.8}));c.position.set(cx,24,cz);c.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3);ch.add(c);
  for(let k=0;k<12;k++){const b=k*.5236,v=V(Math.cos(b)*10.3,4.5,Math.sin(b)*10.3).applyEuler(c.rotation).add(c.position);lp.push(0,0,0,v.x,v.y,v.z)}}
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));ch.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0xdddddd})));
 W.capGlow=glow(0xff7a30,16,6);cm.add(W.capGlow);W.capGlow.position.y=-1.2;
 // re-entry shock cone
 const sg=new T.SphereGeometry(2.6,24,12,0,6.283,0,1.9);sg.scale(1,2.6,1);W.shock=new T.Mesh(sg,smat({uniforms:{time:U.time},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:LDV+'varying vec3 vN,vV,vP;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=mv.xyz;gl_Position=projectionMatrix*mv;'+LDV2+'}',
  fragmentShader:LDF+GLN+'uniform float time;varying vec3 vN,vV,vP;void main(){'+LDF2+'float rim=1.-abs(dot(normalize(vN),normalize(vV)));float n=fb(vec2(atan(vP.x,vP.z)*2.,vP.y*.5-time*9.));float k=smoothstep(-5.,6.5,vP.y);gl_FragColor=vec4(mix(vec3(3.,.5,.1),vec3(5.,3.5,2.),k*k)*pow(rim,1.5)*(.4+n*1.3)*(.25+k),1.);'+OUT+'}'}));
 W.shock.rotation.x=Math.PI;W.shock.position.y=4.3;cm.add(W.shock)}
const LM_TOP=6.1,CSM_LEN=10.7;

// ---------- lunar surface ----------
const SC={x:88,z:54,r:36,d:7},CR=[];
function hT(x,z){const d=Math.hypot(x,z);let h=(fbm(x*.008+3,0,z*.008,4)-.5)*50*ss(45,230,d)+(fbm(x*.05,2,z*.05,3)-.5)*1.6*ss(20,60,d),e=Math.hypot(x-SC.x,z-SC.z)/SC.r;
 if(e<1)h-=SC.d*Math.pow(1-e*e,1.4);h+=SC.d*.16*Math.exp(-(((e-1.02)/.14)**2));
 for(const c of CR){const dx=x-c[0],dz=z-c[1],r=c[2];if(dx>r*1.6||dx<-r*1.6||dz>r*1.6||dz<-r*1.6)continue;e=Math.hypot(dx,dz)/r;if(e<1)h-=r*.2*Math.pow(1-e*e,1.3);h+=r*.045*Math.exp(-(((e-1.03)/.16)**2))}return h}
function buildSurface(){const s=W.surf=new T.Group();scene.add(s);
 seed=12;for(let i=0;i<36;i++){const a=rnd()*6.28,d=48+rnd()*290,x=Math.cos(a)*d,z=Math.sin(a)*d;if(Math.hypot(x-SC.x,z-SC.z)>SC.r+22)CR.push([x,z,5+rnd()*rnd()*24])}
 for(let i=0;i<110;i++){const a=rnd()*6.28,d=9+rnd()*70,x=Math.cos(a)*d,z=Math.sin(a)*d;{const r=.7+rnd()*rnd()*3.2;if(Math.hypot(x,z)>8.5+r*1.4&&Math.hypot(x-6,z-11)>13.5+r*1.4)CR.push([x,z,r])}}
 const N=170,g=new T.PlaneGeometry(2,2,N,N);g.rotateX(-Math.PI/2);const pa=g.attributes.position,uv=g.attributes.uv,col=new Float32Array(pa.count*3);
 for(let i=0;i<pa.count;i++){const a=pa.getX(i),b=pa.getZ(i),x=Math.sign(a)*Math.pow(Math.abs(a),1.7)*400,z=Math.sign(b)*Math.pow(Math.abs(b),1.7)*400;pa.setXYZ(i,x,hT(x,z),z);uv.setXY(i,x/13,z/13);const t=.86+.3*(fbm(x*.02,5,z*.02,3)-.5)*2*.5+.1*(fbm(x*.3,9,z*.3,2)-.5);col[i*3]=col[i*3+1]=col[i*3+2]=t}
 g.setAttribute('color',new T.BufferAttribute(col,3));g.computeVertexNormals();
 const hc=canvas(512,512),hg=hc.getContext('2d');hg.fillStyle='#808080';hg.fillRect(0,0,512,512);seed=13;
 const wrap=(x,y,r,f)=>{for(const ox of[-512,0,512])for(const oy of[-512,0,512])if(x+ox>-r&&x+ox<512+r&&y+oy>-r&&y+oy<512+r)f(x+ox,y+oy)};
 for(let i=0;i<5000;i++){const v=90+rnd()*76;hg.fillStyle=`rgb(${v},${v},${v})`;hg.fillRect(rnd()*512,rnd()*512,1+rnd()*2,1+rnd()*2)}
 for(let i=0;i<120;i++){const x=rnd()*512,y=rnd()*512,r=2.5+rnd()*rnd()*rnd()*30;wrap(x,y,r,(X,Y)=>{const gr=hg.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(40,40,40,.7)');gr.addColorStop(.6,'rgba(70,70,70,.4)');gr.addColorStop(.85,'rgba(215,215,215,.6)');gr.addColorStop(1,'rgba(128,128,128,0)');hg.fillStyle=gr;hg.beginPath();hg.arc(X,Y,r,0,7);hg.fill()})}
 for(let i=0;i<420;i++){const x=rnd()*512,y=rnd()*512,r=1+rnd()*3.5;wrap(x,y,r,(X,Y)=>{const gr=hg.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,'rgba(245,245,245,.95)');gr.addColorStop(1,'rgba(128,128,128,0)');hg.fillStyle=gr;hg.beginPath();hg.arc(X,Y,r,0,7);hg.fill()})}
 const nm=normalFrom(hc,5);const at=ctex(256,256,(c,w)=>{c.fillStyle='#96928c';c.fillRect(0,0,w,w);seed=15;for(let i=0;i<3000;i++){const v=118+rnd()*70;c.fillStyle=`rgba(${v},${v-3},${v-7},.45)`;c.fillRect(rnd()*w,rnd()*w,1+rnd()*3,1+rnd()*3)}});at.wrapS=at.wrapT=T.RepeatWrapping;
 const ter=new T.Mesh(g,new T.MeshStandardMaterial({map:at,normalMap:nm,normalScale:new T.Vector2(1,1),roughness:.96,metalness:0,vertexColors:true,envMapIntensity:.2}));ter.receiveShadow=true;s.add(ter);
 // rocks
 {const rg=new T.IcosahedronGeometry(1,1),rp=rg.attributes.position;for(let i=0;i<rp.count;i++){const x=rp.getX(i),y=rp.getY(i),z=rp.getZ(i),k=.72+fbm(x*1.7+4,y*1.7,z*1.7,3)*.6;rp.setXYZ(i,x*k,y*k*.7,z*k)}rg.computeVertexNormals();
  const n=300,im=new T.InstancedMesh(rg,mat(0x7b7772,{roughness:1,flatShading:true,envMapIntensity:.2}),n),m4=new T.Matrix4(),e=new T.Euler(),qq=new T.Quaternion();seed=14;
  for(let i=0;i<n;i++){let x,z,sc;do{const a=rnd()*6.28,d=5+Math.pow(rnd(),1.6)*110;x=Math.cos(a)*d;z=Math.sin(a)*d;sc=.07+Math.pow(rnd(),3)*.75}while(sc>.16&&Math.hypot(x-6,z-11)<14||Math.hypot(x,z)<6);
   e.set(rnd()*3,rnd()*6,rnd()*3);qq.setFromEuler(e);m4.compose(V(x,hT(x,z)+sc*.25,z),qq,V(sc,sc,sc));im.setMatrixAt(i,m4)}im.castShadow=im.receiveShadow=true;s.add(im)}
 // boulder field in and around West crater
 {const bg=new T.IcosahedronGeometry(1,2),bp=bg.attributes.position;for(let i=0;i<bp.count;i++){const x=bp.getX(i),y=bp.getY(i),z=bp.getZ(i),k=.7+fbm(x*1.3+9,y*1.3,z*1.3,4)*.65;bp.setXYZ(i,x*k,y*k*.75,z*k)}bg.computeVertexNormals();
  const n=120,im=new T.InstancedMesh(bg,mat(0x5f5b56,{roughness:1,flatShading:true,envMapIntensity:.2}),n),m4=new T.Matrix4(),e=new T.Euler(),qq=new T.Quaternion();seed=23;
  for(let i=0;i<n;i++){const a=rnd()*6.28,d=SC.r*(.1+Math.pow(rnd(),.7)*1.25),x=SC.x+Math.cos(a)*d,z=SC.z+Math.sin(a)*d,sc=.7+Math.pow(rnd(),2)*4.3;e.set(rnd()*3,rnd()*6,rnd()*3);qq.setFromEuler(e);m4.compose(V(x,hT(x,z)+sc*.22,z),qq,V(sc,sc*.85,sc));im.setMatrixAt(i,m4)}im.castShadow=im.receiveShadow=true;s.add(im)}
 W.earthS=new T.Mesh(new T.SphereGeometry(46,64,32),W.earthM);W.earthS.position.set(-420,290,-900);W.earthS.rotation.set(.3,2.2,.2);s.add(W.earthS);
 W.lmS=makeLM();s.add(W.lmS);shadowAll(W.lmS);
 buildMoonProps(s)}

// ---------- ocean ----------
const WAVES=[[.022,1.1,.35,.9],[.041,.7,1.9,1.2],[.075,.36,3.6,1.7],[.13,.17,5.2,2.3],[.21,.08,2.6,3]];
function waveH(x,z,t){let h=0;for(const[k,a,d,s]of WAVES)h+=a*Math.sin((x*Math.cos(d)+z*Math.sin(d))*k+t*s);return h}
function buildOcean(){const o=W.ocean=new T.Group();scene.add(o);const N=150,g=new T.PlaneGeometry(2,2,N,N);g.rotateX(-Math.PI/2);const pa=g.attributes.position;
 for(let i=0;i<pa.count;i++){const a=pa.getX(i),b=pa.getZ(i);pa.setXYZ(i,Math.sign(a)*Math.pow(Math.abs(a),2.2)*9000,0,Math.sign(b)*Math.pow(Math.abs(b),2.2)*9000)}
 let wv='float h=0.;vec2 dh=vec2(0.);float ph;vec2 dr;';for(const[k,a,d,s]of WAVES)wv+=`dr=vec2(${Math.cos(d).toFixed(4)},${Math.sin(d).toFixed(4)});ph=dot(p.xz,dr)*${k.toFixed(4)}+time*${s.toFixed(3)};h+=${a.toFixed(3)}*sin(ph);dh+=dr*${(a*k).toFixed(5)}*cos(ph);`;
 W.seaM=smat({uniforms:{time:U.time,sunDir:U.sun,zen:{value:C(0x2f77d0)},hor:{value:C(0xbfe2ff)},foam:{value:new T.Vector3(0,0,0)}},
  vertexShader:LDV+'uniform float time;varying vec3 vW,vNr;void main(){vec3 p=position;'+wv+'float fd=1./(1.+length(p.xz)*.004);p.y=h*fd;vNr=normalize(vec3(-dh.x*fd,1.,-dh.y*fd));vW=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);'+LDV2+'}',
  fragmentShader:LDF+GLN+`uniform float time;uniform vec3 sunDir,zen,hor,foam;varying vec3 vW,vNr;void main(){`+LDF2+`
float dist=length(cameraPosition-vW);vec2 p=vW.xz*.16;float t=time*.5,e=.35,fa=2.2/(1.+dist*.012);float n0=fb(p+vec2(t,t*.4)),nx=fb(p+vec2(e+t,t*.4)),nz=fb(p+vec2(t,e+t*.4));
vec3 N=normalize(vNr+vec3(n0-nx,0.,n0-nz)*fa);vec3 Vd=normalize(cameraPosition-vW);float fr=.02+.98*pow(1.-max(dot(N,Vd),0.),5.);vec3 Rf=reflect(-Vd,N);Rf.y=abs(Rf.y);
vec3 sk=mix(hor,zen,pow(Rf.y,.45));float s=max(dot(Rf,sunDir),0.);vec3 deep=vec3(.004,.05,.11)*(.5+.9*max(dot(N,sunDir),0.))+vec3(.0,.09,.1)*clamp(vW.y*.4+.3,0.,1.);
vec3 c=mix(deep,sk,fr)+vec3(1.,.9,.7)*(pow(s,420.)*45.+pow(s,40.)*.5);
float fd=length(vW.xz-foam.xy);float fo=smoothstep(foam.z,foam.z*.35,fd)*smoothstep(.35,.75,fb(vW.xz*.9+time*.2)+.25)*step(.01,foam.z);c=mix(c,vec3(1.1),fo*.85);
c=mix(c,hor,1.-exp(-dist*.00022));gl_FragColor=vec4(c,1.);`+OUT+'}'});
 const sea=new T.Mesh(g,W.seaM);sea.frustumCulled=false;o.add(sea);
 const sh=W.ship=new T.Group();sh.position.set(-380,0,-640);sh.rotation.y=.5;o.add(sh);const gm=mat(0x6d7680,{metalness:.4,roughness:.6}),dk=mat(0x3d444c,{roughness:.8});
 sh.add(box(250,16,30,gm,0,3,0));sh.add(box(266,2,42,dk,0,12,0));const bow=cyl(.1,15,40,gm,0,4);bow.rotation.z=-Math.PI/2;bow.scale.set(1,1,1);bow.position.set(143,3,0);bow.scale.y=1;sh.add(bow);
 sh.add(box(26,16,9,gm,20,21,15));sh.add(box(14,8,7,gm,20,33,15));sh.add(at(cyl(.6,.9,22,gm,33,8),18,44,15));sh.add(box(.5,.5,12,gm,18,50,15));
 for(let i=0;i<6;i++)sh.add(box(9,2.4,10,mat(0xb9bfc6,{metalness:.5}),-100+i*22,14,-10+(i%2)*6));
 const wk=new T.Mesh(new T.PlaneGeometry(330,60),new T.MeshBasicMaterial({color:C(0xffffff,.9),transparent:true,opacity:.35,depthWrite:false,map:ctex(128,32,(g2,w,h)=>{const l=g2.createLinearGradient(0,0,w,0);l.addColorStop(0,'rgba(255,255,255,0)');l.addColorStop(.75,'rgba(255,255,255,.9)');l.addColorStop(1,'rgba(255,255,255,0)');g2.fillStyle=l;g2.fillRect(0,8,w,16)})}));wk.rotation.x=-Math.PI/2;wk.position.set(-150,1.2,0);sh.add(wk)}
