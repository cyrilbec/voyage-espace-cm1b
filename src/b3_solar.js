// ---------- volet 2 : the solar system ----------
const PLN=[
{n:'Mercure',k:'mercury',r:.383,tilt:.03,sp:.02,r0:1,rim:[.7,.65,.6],ra:.03,sat:.3,tint:[.6,.56,.52],side:1,a0:.4,el:.1,ph:.85,near:310,date:'À 58 millions de km du Soleil',info:['Diamètre','4 879 km','Une année','88 jours','Un enfant de 30 kg y pèserait','11 kg'],
 subs:[[0,"Premier arrêt : <b>Mercure</b>, la plus petite planète et la plus proche du Soleil."],[4.6,"Pas d'air ici : il fait <b>430 °C</b> le jour et <b>−180 °C</b> la nuit ! Sa surface est couverte de cratères, comme la Lune."]]},
{n:'Vénus',k:'venus',r:.949,tilt:.05,sp:-.012,r0:2,rim:[1,.84,.55],ra:.45,sat:.8,haze:.8,tint:[1.12,.98,.78],side:-1,a0:2.2,el:.16,ph:.75,near:300,date:'À 108 millions de km du Soleil',info:['Diamètre','12 104 km','Une année','225 jours','Un enfant de 30 kg y pèserait','27 kg'],
 subs:[[0,"<b>Vénus</b> a presque la même taille que la Terre, mais c'est une fournaise."],[4.4,"Ses nuages épais gardent la chaleur : <b>465 °C</b>, c'est la planète la plus chaude ! Et elle tourne à l'envers."]]},
{n:'La Terre',k:'day',r:1,tilt:.41,sp:.05,r0:3.6,rim:[.3,.55,1],ra:.5,sat:1,haze:.1,side:1,a0:1.1,el:.2,ph:.8,near:300,date:'À 150 millions de km du Soleil',info:['Diamètre','12 756 km','Une année','365 jours','Un enfant de 30 kg y pèse','30 kg'],
 subs:[[0,"Voici la <b>Terre</b>, notre maison : la seule planète connue où il y a de l'eau liquide… et de la vie !"],[4.8,"Elle fait un tour sur elle-même en 24 heures et un tour du Soleil en 365 jours, avec la Lune pour compagne."]]},
{n:'Mars',k:'mars',r:.532,tilt:.44,sp:.05,r0:4.2,rim:[1,.62,.42],ra:.2,sat:1,haze:.12,side:-1,a0:3.3,el:.12,ph:.7,near:305,date:'À 228 millions de km du Soleil',info:['Diamètre','6 779 km','Une année','687 jours','Un enfant de 30 kg y pèserait','11 kg'],
 subs:[[0,"<b>Mars</b>, la planète rouge : son sol est plein de fer rouillé."],[4.2,"On y trouve le plus grand volcan du système solaire, le mont Olympe : <b>22 km</b> de haut, presque 3 fois l'Everest ! Des robots l'explorent déjà."]]},
{n:'Jupiter',k:'jupiter',r:11.21,tilt:.05,sp:.075,r0:2.2,rim:[.95,.8,.62],ra:.1,sat:1,haze:.25,side:1,a0:5,el:.1,ph:.8,near:292,d:10,date:'À 778 millions de km du Soleil',info:['Diamètre','142 984 km','Une année','12 ans','Un enfant de 30 kg y pèserait','76 kg'],
 subs:[[0,"<b>Jupiter</b>, la géante : on pourrait mettre <b>1 300 Terres</b> à l'intérieur !"],[4.6,"C'est une énorme boule de gaz. Sa <b>Grande Tache rouge</b> est une tempête plus large que la Terre, qui souffle depuis plus de 150 ans."]]},
{n:'Saturne',k:'saturn',r:9.45,tilt:.47,sp:.07,r0:0,rim:[.98,.88,.62],ra:.08,sat:1,haze:.25,ring:1,side:-1,a0:.9,el:.24,ph:.75,near:560,d:10,date:'À 1,4 milliard de km du Soleil',info:['Diamètre','120 536 km','Une année','29 ans','Un enfant de 30 kg y pèserait','32 kg'],
 subs:[[0,"<b>Saturne</b> et ses anneaux magnifiques, faits de milliards de morceaux de glace et de roche."],[4.8,"Elle est si légère qu'elle flotterait sur l'eau… si on trouvait une baignoire assez grande ! Elle a plus de <b>270 lunes</b>."]]},
{n:'Uranus',k:'uranus',r:4.01,tilt:1.71,sp:.05,r0:0,rim:[.55,.95,1],ra:.28,sat:1,haze:.4,tint:[.56,.86,.9],ring:2,side:1,a0:2.9,el:.14,ph:.8,near:330,date:'À 2,9 milliards de km du Soleil',info:['Diamètre','51 118 km','Une année','84 ans','Un enfant de 30 kg y pèserait','27 kg'],
 subs:[[0,"<b>Uranus</b>, la géante de glace : un gaz, le méthane, lui donne sa couleur bleu-vert."],[4.6,"Elle roule couchée sur le côté, comme un tonneau ! Il y fait jusqu'à <b>−224 °C</b> : c'est la planète la plus froide."]]},
{n:'Neptune',k:'neptune',r:3.88,tilt:.49,sp:.06,r0:1.5,rim:[.35,.55,1],ra:.32,sat:1.25,haze:.3,tint:[.62,.76,1.12],side:-1,a0:4.4,el:.12,ph:.8,near:315,date:'À 4,5 milliards de km du Soleil',info:['Diamètre','49 528 km','Une année','165 ans','Un enfant de 30 kg y pèserait','34 kg'],
 subs:[[0,"<b>Neptune</b>, la plus lointaine : vu d'ici, le Soleil n'est plus qu'une grosse étoile."],[4.8,"Ses vents sont les plus rapides du système solaire : <b>2 000 km/h</b> ! Elle a été découverte en 1846 grâce aux calculs du Français Urbain Le Verrier."]]}];
const LR=PLN.map(p=>p.r*10),LX=[];{let x=0,prev=0;PLN.forEach((p,i)=>{const e=LR[i]*(i===5?2.05:1);x+=i?prev+16+e:0;LX.push(x);prev=e})}
const SUNK=[1.7,1.3,1,.8,.5,.38,.28,.22],PHI=[3.6,5.5,2.5,.6,5.95,3.6,1.3,2.25],SUNR=1090,SUNX=-(SUNR+40),AUs=[.39,.72,1,1.52,5.2,9.58,19.2,30.1],OR=AUs.map(a=>118*Math.sqrt(a)),OS=[3.2,4.6,4.8,3.8,11,9.5,7,6.8],GS=V(-794,0,1091);
const N3=`float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb3(vec3 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n3(p);p*=2.02;a*=.5;}return s;}`;
function planetMat(tex,o){return smat({uniforms:{map:{value:tex},ringT:{value:null},sunDir:{value:V(1,0,0)},rim:{value:new T.Color(...o.rim)},tint:{value:new T.Color(...(o.tint||[1,1,1]))},ctr:{value:V()},axis:{value:V(0,1,0)},ra:{value:o.ra},sat:{value:o.sat},haze:{value:o.haze||0},R:{value:1},ring:{value:new T.Vector4(1.24,2.27,0,0)}},
 vertexShader:LDV+'varying vec2 vUv;varying vec3 vN,vW;void main(){vUv=uv;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;'+LDV2+'}',
 fragmentShader:LDF+`uniform sampler2D map,ringT;uniform vec3 sunDir,rim,tint,ctr,axis;uniform float ra,sat,haze,R;uniform vec4 ring;varying vec2 vUv;varying vec3 vN,vW;void main(){`+LDF2+`
vec3 N=normalize(vN),Vd=normalize(cameraPosition-vW),L=sunDir;float ndl=dot(N,L);vec3 alb=texture2D(map,vUv).rgb;alb=mix(vec3(dot(alb,vec3(.3,.59,.11))),alb,sat)*tint;
float lit=smoothstep(-.04-haze*.12,.9,ndl)*1.9,fr=pow(1.-max(dot(N,Vd),0.),3.);
if(ring.z>.5){vec3 p=vW-ctr;float dn=dot(L,axis);if(abs(dn)>1e-4){float t=-dot(p,axis)/dn;if(t>0.){float d=length(p+L*t)/R;if(d>ring.x&&d<ring.y)lit*=1.-.8*texture2D(ringT,vec2((d-ring.x)/(ring.y-ring.x),.5)).a;}}}
vec3 c=alb*lit;c=mix(c,rim*lit*.9,haze*fr);c+=rim*fr*ra*smoothstep(-.15,.35,ndl);gl_FragColor=vec4(c+alb*.004,1.);`+OUT+'}'})}
function ringMat(tex,a,b){return smat({uniforms:{map:{value:tex},sunDir:{value:V(1,0,0)},ctr:{value:V()},R:{value:1},rr:{value:new T.Vector2(a,b)}},transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:LDV+'varying vec3 vW;varying float vR;uniform vec2 rr;void main(){vR=(length(position.xy)-rr.x)/(rr.y-rr.x);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;'+LDV2+'}',
 fragmentShader:LDF+'uniform sampler2D map;uniform vec3 sunDir,ctr;uniform float R;varying vec3 vW;varying float vR;void main(){'+LDF2+'vec4 t=texture2D(map,vec2(vR,.5));vec3 p=vW-ctr;float b=dot(p,sunDir),d2=dot(p,p)-b*b;float sh=b<0.?smoothstep(R*R*.9,R*R*1.06,d2):1.;gl_FragColor=vec4(t.rgb*(.1+1.5*sh),t.a);'+OUT+'}'})}
// the girls' imaginary ship
function makeCraft(){const g=new T.Group(),white=mat(0xc4c8d2,{metalness:.35,roughness:.32,envMapIntensity:1.3,side:T.DoubleSide}),dark=mat(0x1a1d26,{metalness:.8,roughness:.3}),gold=mat(0xf5c542,{metalness:.7,roughness:.35,side:T.DoubleSide}),glass=mat(0x0a1630,{metalness:1,roughness:.06,envMapIntensity:2.6});
 const hull=new T.Mesh(new T.LatheGeometry([[0,7.2],[.35,6.6],[.9,5.2],[1.35,3.2],[1.6,.8],[1.6,-2.6],[1.35,-4.6],[1.05,-5.6],[0,-5.6]].map(a=>new T.Vector2(a[0],a[1])),36),white);hull.rotation.x=Math.PI/2;g.add(hull);
 {const c=ball(1,glass,0,.66,3.5);c.scale.set(.92,.72,1.9);g.add(c)}
 for(const z of[-2.5,-3.1]){const st=new T.Mesh(new T.CylinderGeometry(1.62-(z<-3?.06:0),1.62,.3,36,1,true),gold);st.rotation.x=Math.PI/2;st.position.z=z;g.add(st)}
 const lamp=new T.MeshBasicMaterial({color:new T.Color(2.2,1.7,.9)});
 [0xff5fa2,0x2fc8b8,0xa99bff].forEach((c,i)=>{for(const s of[-1,1]){const r=new T.Mesh(new T.TorusGeometry(.42,.1,8,24),mat(c,{roughness:.4,metalness:.3}));r.rotation.y=Math.PI/2;r.position.set(s*1.58,.25,1.5-i*1.35);g.add(r);const d=new T.Mesh(new T.CircleGeometry(.36,20),lamp);d.rotation.y=s*Math.PI/2;d.position.set(s*1.61,.25,1.5-i*1.35);g.add(d)}});
 const ws=new T.Shape();ws.moveTo(0,0);ws.lineTo(4.8,-3);ws.lineTo(4.8,-4.4);ws.lineTo(0,-3.6);ws.closePath();const wg=new T.ExtrudeGeometry(ws,{depth:.16,bevelEnabled:false});wg.rotateX(Math.PI/2);
 const dt=ctex(512,200,(c,w,h)=>{c.clearRect(0,0,w,h);fit(c,'CM1B',w-30,170);c.fillStyle='#1b2a6b';c.textAlign='center';c.textBaseline='middle';c.fillText('CM1B',w/2,h/2+8)});
 for(const s of[-1,1]){const w=new T.Mesh(wg,white);w.scale.x=s;w.position.set(s*1.3,-.25,-.9);g.add(w);g.add(box(.14,1.4,1.5,gold,s*6.05,.3,-4.5));
  const d=new T.Mesh(new T.PlaneGeometry(2.5,.98),new T.MeshStandardMaterial({map:dt,transparent:true,roughness:.5}));d.rotation.set(-Math.PI/2,0,s*-.55);d.position.set(s*3.5,-.23,-3.4);g.add(d)}
 {const f=box(.16,2.1,2.3,white,0,2.1,-4.3);f.rotation.x=-.35;g.add(f);g.add(box(.18,.35,1.6,gold,0,3.05,-4.75))}
 g.fl=[];for(const[x,y]of[[0,.45],[-.62,-.3],[.62,-.3]]){const b=bell(.22,.42,.7,bellM());b.rotation.x=Math.PI/2;b.position.set(x,y,-5.5);g.add(b);const f=plume(.36,6.5,1,2.2);f.rotation.x=Math.PI/2;f.position.set(x,y,-6.1);g.add(f);g.fl.push(f)}
 g.lbl=label('Camelia · Alicia · Océane','#f5c542');setH(g.lbl,1.5);g.lbl.position.y=4.6;g.add(g.lbl);return g}
function buildSolar(){const s=W.sol=new T.Group();scene.add(s);const sg=new T.SphereGeometry(1,96,48),sg2=new T.SphereGeometry(1,24,16);
 TX.ring=new T.CanvasTexture(pixTex(1024,4,(u,v,d,k)=>{const n=fbm(u*70,1.3,0,3),n2=fbm(u*260,4.1,0,2);let a=u<.2?.14+.12*n:u<.55?.72+.28*n:u<.6?.04:u<.93?(u>.855&&u<.868?.05:.42+.3*n):u<.96?0:u<.985?.22:0;a*=(.75+.5*n2)*ss(0,.012,u)*ss(1,.99,u);const c=.78+.35*n;d[k]=215*c;d[k+1]=194*c;d[k+2]=158*c;d[k+3]=clamp(a,0,1)*255}));TX.ring.encoding=T.sRGBEncoding;
 TX.ring2=new T.CanvasTexture(pixTex(256,4,(u,v,d,k)=>{const a=Math.abs(u-.2)<.03||Math.abs(u-.52)<.02||Math.abs(u-.88)<.05?.16:0;d[k]=d[k+1]=d[k+2]=150;d[k+3]=a*255}));TX.ring2.encoding=T.sRGBEncoding;
 const moonM=c=>new T.MeshStandardMaterial({color:c,roughness:1,envMapIntensity:0});
 W.pl=PLN.map((p,i)=>{const g=new T.Group(),tilt=new T.Group();tilt.rotation.z=p.tilt;g.add(tilt);const m=planetMat(TX[p.k],p),mesh=new T.Mesh(sg,m);tilt.add(mesh);const P={g,tilt,mesh,m};
  if(p.ring){const a=p.ring===1?1.24:1.6,b=p.ring===1?2.27:2.05;P.rm=ringMat(p.ring===1?TX.ring:TX.ring2,a,b);const r=new T.Mesh(new T.RingGeometry(a,b,160,1),P.rm);r.rotation.x=-Math.PI/2;tilt.add(r);if(p.ring===1){m.uniforms.ring.value.z=1;m.uniforms.ringT.value=TX.ring}}
  const mo=P.moons=new T.Group();g.add(mo);const add=(r,d,a,c,y=0,map)=>{const q=new T.Mesh(sg2,map?new T.MeshStandardMaterial({map,roughness:1,envMapIntensity:0}):moonM(c));q.scale.setScalar(r);q.position.set(Math.cos(a)*d,y,Math.sin(a)*d);mo.add(q)};
  if(i===2){P.fancy=new T.Mesh(sg,W.earthM);P.atm=new T.Mesh(sg,W.atmo.material);P.atm.scale.setScalar(1.025);tilt.add(P.fancy,P.atm);add(.27,2.5,2.2,0,.25,TX.moon)}
  if(i===3){add(.014,1.45,1,0x6b625a);add(.01,1.9,3.6,0x7a7068)}
  if(i===4){add(.028,1.45,.4,0xd9c36a);add(.024,1.75,2.3,0xe8e2d0);add(.04,2.15,4.1,0x9a8f80);add(.037,2.6,5.4,0x5f574e)}
  if(i===5)add(.042,2.9,2.6,0xd99a45,.2);
  s.add(g);return P});
 // the Sun: boiling surface and a glowing halo
 const so=W.sunO=new T.Group();s.add(so);W.sunM=smat({uniforms:{time:U.time,pw:{value:3}},vertexShader:LDV+'varying vec3 vP,vN,vV;void main(){vP=position;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=mv.xyz;gl_Position=projectionMatrix*mv;'+LDV2+'}',
  fragmentShader:LDF+N3+'uniform float time,pw;varying vec3 vP,vN,vV;void main(){'+LDF2+'vec3 p=normalize(vP);float n=fb3(p*4.+vec3(0.,time*.04,0.)),g=fb3(p*22.+n*2.5+vec3(time*.1)),g2=n3(p*110.+vec3(time*.35)),sp=smoothstep(.77,.82,n3(p*8.+3.)*.8+n*.2);float mu=max(dot(normalize(vN),normalize(-vV)),0.);vec3 c=mix(vec3(.9,.16,.0),vec3(1.,.66,.14),clamp(g*1.3+n*.5-.38+(g2-.5)*.3,0.,1.));c=mix(c,vec3(.2,.04,.0),sp*.8);gl_FragColor=vec4(c*(.45+.55*pow(mu,.5))*pw,1.);'+OUT+'}'});
 W.sunH=[glow(0xffb040,5.4,1.5),glow(0xff7a20,9.5,.45)];so.add(new T.Mesh(sg,W.sunM),...W.sunH);
 // orbits, ship, far-away probe
 W.orbits=new T.Group();s.add(W.orbits);OR.forEach((r,i)=>{const t=new T.Mesh(new T.TorusGeometry(r,i<4?.7:1.2,6,200),new T.MeshBasicMaterial({color:C(i<4?0xffc46b:0x58d4ff,1.3),fog:false}));t.rotation.x=Math.PI/2;W.orbits.add(t)});
 W.craft=makeCraft();s.add(W.craft);W.voy=glow(0xffffff,26,2.5);W.voy.position.set(117,0,-771);s.add(W.voy);
 buildGalaxy()}
function solShow(list,o={}){W.pl.forEach((P,i)=>{P.g.visible=list.includes(i);P.moons.visible=!!o.moons});W.sunO.visible=!!o.sun;W.orbits.visible=!!o.orb;W.craft.visible=o.ship!==false;W.craft.lbl.visible=!!o.lbl;W.voy.visible=!!o.voy;const E=W.pl[2];E.fancy.visible=E.atm.visible=!!o.fancy;E.mesh.visible=!o.fancy;W.craft.scale.setScalar(1)}
function plUpd(i,sd){const P=W.pl[i],u=P.m.uniforms;u.sunDir.value.copy(sd);if(P.rm){u.ctr.value.copy(P.g.position);u.R.value=P.g.scale.x;u.axis.value.set(0,1,0).applyQuaternion(P.tilt.quaternion);const r=P.rm.uniforms;r.sunDir.value.copy(sd);r.ctr.value.copy(P.g.position);r.R.value=P.g.scale.x}}
function solEnter(){resetVehicles();vis(W.sol,...SP())}
// chase camera: we follow the ship as it reaches (or leaves) a planet
function chase(i,lt,leave){const p=PLN[i],P=W.pl[i],sd=p.side,a=p.a0+lt*.03*sd,e=p.el,dir=V(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)),sa=a-p.ph*sd,sun=V(Math.cos(sa),.2,Math.sin(sa)).normalize();
 modeSpace(sun);W.milky.material.color.setScalar(.3);W.sunS.scale.setScalar(11000*SUNK[i]);P.g.position.set(0,0,0);P.g.scale.setScalar(100);P.mesh.rotation.y=p.r0+lt*p.sp;if(P.fancy){P.fancy.rotation.y=P.mesh.rotation.y;W.earthM.uniforms.ct.value=lt*.0008}P.moons.rotation.y=lt*.04;plUpd(i,sun);
 const fw=dir.clone().negate(),rt=V().crossVectors(fw,V(0,1,0)).normalize(),up=V().crossVectors(rt,fw),t=U.time.value,c=W.craft;
 if(leave){const sp=dir.clone().multiplyScalar(175+lt*20+lt*lt*8);c.position.copy(sp);c.lookAt(sp.clone().add(dir));c.rotateZ(Math.sin(t*.7)*.06);camAt(sp.clone().addScaledVector(dir,34+lt*1.5).addScaledVector(rt,13).addScaledVector(up,5),sp.clone().addScaledVector(dir,-40).addScaledVector(rt,-5),48,.25)}
 else{const d=lerp(1500,p.near,ss(0,3.6,lt))-lt*3,cp=dir.clone().multiplyScalar(d);camAt(cp,rt.clone().multiplyScalar(-sd*d*.17),46,.25);
  c.position.copy(cp).addScaledVector(fw,31+Math.sin(t*.5)*1.5).addScaledVector(rt,-sd*10.5).addScaledVector(up,-3.3+Math.sin(t*.8)*.4);c.lookAt(c.position.clone().addScaledVector(fw,10).addScaledVector(rt,sd*3.2).addScaledVector(up,.8));c.rotateZ(-sd*.14+Math.sin(t*.6)*.05)}
 for(const f of c.fl)burn(f,1,1)}
// all the planets in a row, at their true relative sizes
function lineView(lt,sunOn,cx,hw){const sd=(sunOn?V(-1,.05,.3):V(-.55,.3,.78)).normalize();modeSpace(sd);W.sunS.visible=false;
 W.pl.forEach((P,i)=>{P.g.position.set(LX[i],0,0);P.g.scale.setScalar(LR[i]);P.mesh.rotation.y=PLN[i].r0+lt*.04;plUpd(i,sd)});
 const d=hw/(Math.tan(20*Math.PI/180)*Math.max(1.2,cam.aspect));camAt(V(cx,d*.1,d),V(cx,0,0),40,0)}
const below=i=>V(LX[i],-LR[i]*(i===5?1.12:1.05),0);
const SOLST=[
{n:'Cap sur les planètes !',part:1,date:'Un voyage imaginaire',d:10,subs:[[0,"Fin de la mission Apollo 11. Mais nos trois astronautes ont encore envie d'explorer…"],[3.8,"Aucun humain n'est encore allé plus loin que la Lune. Alors, avec leur imagination, elles embarquent dans le vaisseau <b>CM1B</b> : cap sur les planètes !"]],
 enter(){solEnter();solShow([2],{fancy:1,moons:1,lbl:1})},up(lt){MM=['s',2];chase(2,lt,true)}},
...PLN.map((p,i)=>({n:p.n,part:1,date:p.date,d:p.d||9,subs:p.subs,enter(){solEnter();solShow([i],{fancy:i===2,moons:1})},up(lt){MM=['s',i];chase(i,lt);if(lt>2.6)tele(...p.info)}})),
{n:'Les planètes côte à côte',part:1,date:'Vraies tailles, fausses distances',d:16,subs:[[0,"Rangeons les planètes côte à côte pour comparer leurs tailles. Voici les quatre petites planètes rocheuses…"],[5,"…et voici les géantes gazeuses ! Jupiter est <b>11 fois plus large</b> que la Terre."],[10,"Pour retenir leur ordre : « <b>M</b>e <b>V</b>oici <b>T</b>out <b>M</b>ouillé, <b>J</b>'ai <b>S</b>uivi <b>U</b>n <b>N</b>uage » : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."]],
 enter(){solEnter();solShow([0,1,2,3,4,5,6,7],{ship:false})},
 up(lt){MM=['s',8];const a=ss(4.6,9.5,lt);lineView(lt,false,lerp(48,466,a)+Math.sin(lt*.3)*4,lerp(70,575,a));
  if(lt<6.2){for(let i=0;i<4;i++)if(lt>.7+i*.7)tag('pl'+i,below(i),-50,35)}else{tag('rocky',V(48,14,0),-50,-125);for(let i=4;i<8;i++)if(lt>8.7+(i-4)*.35)tag('pl'+i,below(i),-50,35)}}},
{n:'Le Soleil, notre étoile',part:1,date:'Vraies tailles, fausses distances',d:15,subs:[[0,"Et le Soleil ? Attention les yeux… il est gigantesque !"],[4.6,"Le Soleil est une étoile : une boule de gaz brûlant, <b>109 fois plus large</b> que la Terre. On pourrait y ranger plus d'un million de Terres !"],[10.2,"Sa lumière met <b>8 minutes</b> pour arriver jusqu'à nous. Sans lui, pas de chaleur, pas de lumière, pas de vie sur Terre."]],
 enter(){solEnter();solShow([0,1,2,3,4,5,6,7],{ship:false,sun:1});W.sunO.position.set(SUNX,0,0);W.sunO.scale.setScalar(SUNR);W.sunM.uniforms.pw.value=1.25;W.sunH[0].material.opacity=.3;W.sunH[1].material.opacity=.12},
 up(lt){MM=['s',9];const a=ss(.3,6.5,lt);lineView(lt,true,lerp(466,-640,a),lerp(575,1840,a)+lt*8);BLOOM=.4;EXPO=.95;
  if(lt>3.4)tag('sun',V(SUNX,SUNR*.55,SUNR*.83),-50,-50);if(lt>5.5){tag('pl2',V(LX[2],LR[2],0),-50,-260);tag('pl4',below(4),-50,35);tag('pl5',below(5),-50,35)}
  if(lt>4.6)tele('Diamètre du Soleil','1 392 000 km','Température à la surface','5 500 °C')}},
{n:'Aux portes du système solaire',part:1,date:'Un voyage imaginaire',d:11,subs:[[0,"Le vaisseau CM1B s'éloigne. Vu d'ici, on voit toute notre famille : <b>8 planètes</b> qui tournent autour du Soleil."],[5.4,"Une vraie sonde est déjà partie aussi loin : <b>Voyager 1</b>, lancée en 1977. Elle voyage toujours, à plus de 25 milliards de km de nous !"]],
 enter(){solEnter();solShow([0,1,2,3,4,5,6,7],{sun:1,orb:1,voy:1});W.sunO.position.set(0,0,0);W.sunO.scale.setScalar(26);W.sunM.uniforms.pw.value=3.2;W.sunH[0].material.opacity=1;W.sunH[1].material.opacity=1},
 up(lt){MM=['s',8];const o=V(Math.cos(.5),0,Math.sin(.5)),pp=V(-o.z,0,o.x),sp=o.clone().multiplyScalar(700+lt*42).setY(10+lt*2.5),c=W.craft;modeSpace(sp.clone().negate().normalize());W.sunS.visible=false;
  W.pl.forEach((P,i)=>{const th=PHI[i]+(lt-11)*.25/Math.pow(AUs[i],.9),cs=Math.cos(th)*OR[i],sn=Math.sin(th)*OR[i];P.g.position.set(-pp.x*cs-o.x*sn,0,-pp.z*cs-o.z*sn);P.g.scale.setScalar(OS[i]);P.mesh.rotation.y=lt*.3;plUpd(i,P.g.position.clone().negate().normalize())});
  c.position.copy(sp);c.lookAt(sp.clone().add(o).setY(sp.y+.25));for(const f of c.fl)burn(f,0);
  const k=Math.pow(ss(2.6,9.6,lt),1.5);camAt(sp.clone().addScaledVector(o,44).addScaledVector(pp,15).add(V(0,9,0)).lerp(o.clone().multiplyScalar(960).addScaledVector(pp,200).setY(830),k),sp.clone().addScaledVector(o,-30).lerp(V(0,-95,0),k),50,.2);
  if(lt>6.4){tag('sun',V(0,0,0),-50,-210);tag('pl2',W.pl[2].g.position,-118,-50);tag('pl4',W.pl[4].g.position,14,-50);tag('pl5',W.pl[5].g.position,-116,-50);tag('pl7',W.pl[7].g.position,-50,-160)}if(lt>6.9)tag('voy',W.voy.position,-50,-170)}},
{n:'La Voie lactée',part:2,date:"Vue d'artiste",d:21,subs:[[0,"Accrochez-vous, on quitte le système solaire ! Même à la vitesse de la lumière, ce voyage prendrait des milliers d'années…"],[3.4,"Voici notre galaxie, la <b>Voie lactée</b> : une immense spirale de plus de <b>100 milliards d'étoiles</b>."],[9,"Notre Soleil n'est qu'une de ces étoiles, dans un bras de la spirale. D'ici, tout le système solaire est plus petit qu'un grain de poussière !"],[15,"La lumière met <b>100 000 ans</b> pour traverser la Voie lactée. Et dans l'Univers, il existe des milliards d'autres galaxies…"]],
 enter(){resetVehicles()},
 up(lt){MM=['g',0];if(lt<2.7){vis(...SP());modeSpace();W.sunS.visible=false;const k=lt/2.7;starsOp(1+k*4);camAt(V(0,0,0),V(.3,.1,-1),lerp(50,150,k*k),0);flashV=cut(lt,2.7,.45)}
  else{galView(lerp(.2,.75,ss(2.7,21,lt)),ss(2.7,12.5,lt));flashV=cut(lt,2.7,.45);if(lt>9)tag('here',GS,-50,-170);if(lt>15.5)tag('core',V(0,0,0),-50,60)}}}];
// ---------- volet 3 : the Milky Way ----------
function buildGalaxy(){const g=W.gal=new T.Group();scene.add(g);const N=60000,p=new Float32Array(N*3),c=new Float32Array(N*3),s=new Float32Array(N);seed=2026;const gs=()=>(rnd()+rnd()+rnd()+rnd()-2)*1.2;
 for(let i=0;i<N;i++){const t=rnd();let x,y,z,col,b=.25+Math.pow(rnd(),3)*2.2;
  if(t<.15){const r=Math.abs(gs())*240,a=rnd()*6.283,u=rnd()*2-1,q=Math.sqrt(1-u*u);x=r*q*Math.cos(a);y=r*u*.6;z=r*q*Math.sin(a);col=[1,.8,.5];b*=.5}
  else if(t<.23){const l=gs()*520,w=gs()*110;x=l*Math.cos(.5)-w*Math.sin(.5);z=l*Math.sin(.5)+w*Math.cos(.5);y=gs()*50;col=[1,.86,.62];b*=.7}
  else if(t<.9){const k=rnd(),arm=k<.33?0:k<.66?2:k<.83?1:3,th=Math.pow(rnd(),.8)*6.2,r=400*Math.exp(.3*th)+gs()*(60+th*14),ph=th+arm*Math.PI/2+.5+gs()*.11;x=r*Math.cos(ph);z=r*Math.sin(ph);y=gs()*38*(1-r/4200);const h=rnd();col=h<.07?[1,.42,.6]:h<.75?[.72,.84,1]:[1,.93,.78];if(h<.07)b*=1.6}
  else{const r=Math.sqrt(rnd())*2900,a=rnd()*6.283;x=r*Math.cos(a);z=r*Math.sin(a);y=gs()*55;col=[.9,.88,.8];b*=.6}
  p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z;c[i*3]=col[0]*b;c[i*3+1]=col[1]*b;c[i*3+2]=col[2]*b;s[i]=1.3+Math.pow(rnd(),4)*3}
 const ge=new T.BufferGeometry();ge.setAttribute('position',new T.BufferAttribute(p,3));ge.setAttribute('cl',new T.BufferAttribute(c,3));ge.setAttribute('sz',new T.BufferAttribute(s,1));
 W.galP=new T.Points(ge,smat({uniforms:{pr:{value:1},gk:{value:1}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:LDV+'attribute vec3 cl;attribute float sz;uniform float pr,gk;varying vec3 vC;void main(){vC=cl*gk;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=sz*pr*clamp(2600./-mv.z,.75,4.);gl_Position=projectionMatrix*mv;'+LDV2+'}',
  fragmentShader:LDF+'varying vec3 vC;void main(){'+LDF2+'float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*smoothstep(.5,.08,d),1.);'+OUT+'}'}));W.galP.frustumCulled=false;g.add(W.galP);
 // soft haze of the arms and the bright core
 const hz=ctex(512,512,(x,w)=>{x.fillStyle='#000';x.fillRect(0,0,w,w);x.globalCompositeOperation='lighter';seed=77;const K=230/2600;
  for(let arm=0;arm<4;arm++)for(let i=0;i<900;i++){const th=rnd()*6.2,r=400*Math.exp(.3*th)+(rnd()-.5)*240,ph=th+arm*Math.PI/2+.5+(rnd()-.5)*.25,X=256+r*Math.cos(ph)*K,Y=256+r*Math.sin(ph)*K,rad=9+rnd()*20,gr=x.createRadialGradient(X,Y,0,X,Y,rad),al=(arm%2?.022:.04);gr.addColorStop(0,`rgba(110,140,255,${al})`);gr.addColorStop(1,'rgba(110,140,255,0)');x.fillStyle=gr;x.fillRect(X-rad,Y-rad,rad*2,rad*2)}
  const gr=x.createRadialGradient(256,256,0,256,256,120);gr.addColorStop(0,'rgba(255,215,150,.6)');gr.addColorStop(.2,'rgba(255,190,120,.32)');gr.addColorStop(.6,'rgba(200,150,110,.1)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,w,w)});
 const pl=new T.Mesh(new T.PlaneGeometry(5788,5788),new T.MeshBasicMaterial({map:hz,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,color:C(0xffffff,1.25),fog:false}));pl.rotation.x=-Math.PI/2;g.add(pl);
 g.add(glow(0xffd9a0,1300,.5));W.here=glow(0xf5c542,150,2.5);W.here.position.copy(GS);g.add(W.here);
 // a few far-away galaxies
 seed=5;for(let i=0;i<46;i++){const u=rnd()*2-1,a=rnd()*6.283,q=Math.sqrt(1-u*u),sp=glow(rnd()<.5?0xbfd0ff:0xffe2c0,1,.5+rnd());sp.position.set(q*Math.cos(a)*42000,u*42000,q*Math.sin(a)*42000);const sc=500+rnd()*1500;sp.scale.set(sc,sc*(.25+rnd()*.5),1);sp.material.rotation=rnd()*3;g.add(sp)}}
function galView(az,k){vis(W.gal);scene.environment=null;fogOff();EXPO=1;BLOOM=.7;FLARE=0;W.galP.material.uniforms.pr.value=Math.max(1,ren.domElement.height/900);W.galP.material.uniforms.gk.value=postOn?1:.55;W.galP.geometry.setDrawRange(0,Math.floor(60000*Math.max(.45,QK())));
 const far=V(Math.sin(az)*3900,2500,Math.cos(az)*3900),cp=GS.clone().add(V(40,150,230)).lerp(far,k);W.here.scale.setScalar(cp.distanceTo(GS)*.04*(1+Math.sin(U.time.value*3)*.2));camAt(cp,GS.clone().add(V(-200,0,-500)).lerp(V(0,-250,0),Math.min(1,k*1.6)),50,0)}
