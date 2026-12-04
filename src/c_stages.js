// ---------- stage helpers ----------
let ZOOM=1,LOOKY=0,STATE={},infoT='',flashV=0,fadeV=0,countT='',MM=['o',0],SNAP=false,photoOn=false,photoShown=false;
const SP=()=>[W.sunS,W.milky,W.stars],SUNC=V(.75,.6,-.15);
function resetVehicles(){const c=W.csm,l=W.lm;c.visible=l.visible=true;c.position.set(0,0,0);c.rotation.set(0,0,0);c.cm.visible=c.sm.visible=true;c.fl.visible=false;
 l.position.set(0,0,0);l.rotation.set(0,0,0);l.descent.visible=true;l.ascent.position.set(0,3.1,0);l.legs.scale.set(1,1,1);l.dfl.visible=l.afl.visible=false;
 W.vS2.visible=W.vS4.visible=true;W.vS2.position.set(0,0,0);W.vS2.rotation.set(0,0,0);W.vS4.position.set(0,25,0);W.vS4.rotation.set(0,0,0);W.vS4.fl.visible=false;
 for(const p of W.vS4.petals){p.pv.position.copy(p.base);p.pv.quaternion.identity()}W.lblO.visible=W.lblCA.visible=false;
 W.cap.visible=true;W.cap.rotation.set(0,0,0);W.chutes.visible=false;W.capGlow.visible=false;W.shock.visible=false;glowL.intensity=0;W.lmS.dfl.visible=W.lmS.afl.visible=false;W.fl1.visible=false;W.lmC.set(0,3.5,0)}
function fogOff(){scene.fog.near=1e9;scene.fog.far=2e9}
function starsOp(o){W.stars.material.uniforms.op.value=o;W.milky.material.color.setScalar(.55*o)}
function modeSpace(dir){W.sunS.scale.set(11000,11000,1);scene.environment=W.envSpace||null;light(dir||W.sunDir,1.7,.012);fogOff();starsOp(1);EXPO=1;BLOOM=.9;FLARE=1}
function modeMoon(){scene.environment=W.envMoon||null;light(V(.8,.27,.35),2.4,.008,0,0xffffff,36);fogOff();starsOp(.75);EXPO=.95;BLOOM=.75;FLARE=1}
function modeDay(dir,size,focus,top=0x2466cf,bot=0xb9dbff,fn=4000,ff=38000){scene.environment=W.envDay||null;light(dir,1.75,.04,.3,0xfff1dc,size,focus);const u=W.sky.material.uniforms;u.top.value.set(top);u.bot.value.set(bot);u.sk.value=1;scene.fog.color.set(bot);scene.fog.near=fn;scene.fog.far=ff;starsOp(0);EXPO=.92;BLOOM=.7;FLARE=0}
function earthPose(map,t=0){if(map){W.spin.rotation.set(.5,0,-.2);W.earth.rotation.y=-.35+t*.02;W.mspin.rotation.set(0,0,0);W.moon.rotation.y=3.485}else{W.spin.rotation.set(-Math.PI/2,0,.5);W.mspin.rotation.set(-Math.PI/2,0,0)}W.earthM.uniforms.ct.value=t*.0005}
function camAt(p,l,fov=50,sway=0){if(sway){const t=U.time.value;l=l.clone().add(V(Math.sin(t*1.3)*sway,Math.sin(t*1.7+1)*sway,Math.cos(t*1.1)*sway))}fov*=ZOOM;cam.position.copy(p);if(LOOKY)l=l.clone().setY(l.y+LOOKY);cam.lookAt(l);if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}}
const cut=(lt,t,w=.35)=>Math.max(0,1-Math.abs(lt-t)/w);
const fmt=n=>Math.round(n).toLocaleString('fr-FR');
const tele=(...a)=>{let s='';for(let i=0;i<a.length;i+=2)s+=(i?'<br>':'')+a[i]+' : <b>'+a[i+1]+'</b>';infoT=s};
// DOM labels pinned to 3D points
const TAGS={};
function mkTag(id,html,cls){const e=document.createElement('div');e.className='tag '+(cls||'');e.innerHTML=html;$('tags').appendChild(e);TAGS[id]={e,on:false}}
[['earth','Terre','p'],['moon','Lune','p'],['w1','<i>1</i>Décollage'],['w2','<i>2</i>Orbite autour de la Terre'],['w3','<i>3</i>Aller : 3 jours'],['w4','<i>4</i>Orbite autour de la Lune'],['w5','<i>5</i>Alunissage'],['w6','<i>6</i>Retour : 3 jours','o'],['w7','<i>7</i>Amerrissage','o'],...PLN.map((p,i)=>['pl'+i,i===2?'Terre':p.n,'p']),['rocky','Les 4 planètes<br>rocheuses','c2'],['giants','Les 4 géantes'],['sun','Le Soleil','o'],['voy','Voyager 1'],['here','Notre Soleil est ici','o'],['core','Au centre : un trou noir géant']].forEach(a=>mkTag(...a));
const _v=V();
function tag(id,pos,ax=-50,ay=-150){const t=TAGS[id];_v.copy(pos).project(cam);if(_v.z>1)return;t.on=true;t.e.style.display='block';t.e.style.transform=`translate(${((_v.x+1)/2*innerWidth).toFixed(1)}px,${((1-_v.y)/2*innerHeight).toFixed(1)}px) translate(${ax}%,${ay}%)`}
// wide "map" view of the whole Earth-Moon trip
function mapView(t,uO,uR,ship){const k=Math.max(1,1.7/cam.aspect),c=W.AB(3300,0);earthPose(1,t);
 camAt(c.clone().add(V(0,5900*k,0)).addScaledVector(W.Pp,5300*k).addScaledVector(W.D,Math.sin(t*.13)*260),c.clone().addScaledVector(W.Pp,250),50);
 W.tubeO.material.uniforms.pg.value=uO;W.tubeR.material.uniforms.pg.value=uR;W.tubeO.visible=uO>0;W.tubeR.visible=uR>0;
 const back=ship==='r',cv=back?W.RET:W.OUT,u=clamp(back?uR:uO,0,.9995),p=cv.getPointAt(u);W.mship.visible=W.mglow.visible=!!ship;W.mship.position.copy(p);W.mglow.position.copy(p);W.mship.lookAt(cv.getPointAt(Math.min(1,u+.004)));W.mLM.visible=!back;
 tag('earth',V(0,0,0),-50,-50);tag('moon',W.M,22,-50)}
function mapEnter(){vis(W.earthSet,W.moonSet,W.travel,...SP());modeSpace();resetVehicles()}

const ST=[
{n:'Le plan de vol',date:'Mission Apollo 11',d:15,subs:[[0,'Voici le plan de vol&nbsp;: un grand «&nbsp;8&nbsp;» dessiné entre la Terre et la Lune.'],[4.2,'À l\'aller, 3&nbsp;jours de voyage pour parcourir <b>384&nbsp;000&nbsp;km</b>. Ici la Lune est rapprochée&nbsp;: en vrai, on pourrait aligner 30&nbsp;Terres entre les deux&nbsp;!'],[10,'Au retour, encore 3&nbsp;jours… puis la capsule plonge dans l\'océan Pacifique.']],
 enter(){mapEnter()},
 up(lt){let u=0,v=0;if(lt>=1.5)u=lt<4?lerp(0,W.uOrb,(lt-1.5)/2.5):lt<7.6?lerp(W.uOrb,W.uTL,ss(4,7.6,lt)):lerp(W.uTL,1,clamp((lt-7.6)/1.8,0,1));if(lt>9.6)v=ss(9.6,14,lt);
  mapView(lt,u,v,lt>9.6?'r':lt>=1.5?'o':0);MM=lt>9.6?['r',v]:['o',u];
  if(lt>1.5)tag('w1',W.OUT.getPointAt(0),-92,45);if(lt>2.8)tag('w2',W.AB(0,-960),-50,-175);if(lt>5.4)tag('w3',W.OUT.getPointAt((W.uOrb+W.uTL)/2),-50,-170);
  if(lt>7.8)tag('w4',W.M.clone().addScaledVector(W.Pp,-300),-50,-190);if(lt>8.7)tag('w5',W.M,-50,190);if(lt>11.6)tag('w6',W.RET.getPointAt(.5),-50,70);if(lt>13.7)tag('w7',W.RET.getPointAt(1),-8,150)}},
{n:'Le pas de tir',date:'16 juillet 1969',d:9,subs:[[0,'16 juillet 1969, en Floride. La fusée <b>Saturn V</b> attend sur le pas de tir&nbsp;: 111&nbsp;mètres, aussi haute qu\'un immeuble de 36&nbsp;étages&nbsp;!'],[5,'Elle porte les noms de notre équipage. Tout en haut, dans la petite capsule, <b>Camelia, Alicia et Océane</b> sont prêtes.']],
 enter(){vis(W.pad,W.sky);resetVehicles();modeDay(V(.6,.6,.5),230,V(0,50,0));W.saturn.position.y=0;for(const a of W.arms)a.rotation.y=0},
 up(lt,dt){MM=['o',0];const a=ss(0,4.5,lt),b=ss(4,9,lt),k=ss(3.4,5.6,lt);
  camAt(V(lerp(340,220,a),lerp(-7,6,a),lerp(430,310,a)).lerp(V(lerp(22,15,b),lerp(22,104,b),lerp(96,72,b)),k),V(0,lerp(50,lerp(24,108,b),k),0),lerp(40,50,k),.4);
  for(let i=0;i<dt*50*QK();i++){const an=R(0,6.28);smoke.emit(Math.cos(an)*5.3,R(40,75),Math.sin(an)*5.3,Math.cos(an)*1.5+2,-R(1,3),Math.sin(an)*1.5,3,1.5,8,SG,SG2,.4,.3)}}},
{n:'Décollage !',date:'16 juillet 1969',d:14,subs:[[0,'Compte à rebours… Les cinq énormes moteurs s\'allument&nbsp;!'],[3.2,'<b>Décollage&nbsp;!</b> La fusée brûle 13&nbsp;tonnes de carburant chaque seconde.'],[8,'Près d\'<b>un million de personnes</b> regardent depuis les plages. En moins de 3&nbsp;minutes, la fusée dépasse déjà 9&nbsp;000&nbsp;km/h&nbsp;!']],
 enter(){vis(W.pad,W.sky,...SP());resetVehicles();STATE.py=0},
 up(lt,dt){MM=['o',0];const tt=Math.max(0,lt-3),yr=20*tt*tt+2*tt,vy=40*tt+2;W.saturn.position.y=yr;for(const a of W.arms)a.rotation.y=ss(2,3.6,lt)*1.3;
  countT=lt<1?'3':lt<2?'2':lt<3?'1':lt<4.4?'Décollage !':'';
  const dk=ss(700,2600,yr);modeDay(V(.6,.6,.5),230,V(0,Math.min(yr,2600)+40,0),new T.Color(0x2466cf).lerp(new T.Color(0x01030a),dk),new T.Color(0xb9dbff).lerp(new T.Color(0x0a1c44),dk),4000,38000+yr*10);
  starsOp(ss(.6,1,dk));W.sunS.visible=false;
  const pw=ss(2,3,lt);burn(W.fl1,pw*1.15,1+ss(200,2400,yr)*.5);glowL.position.set(0,yr-6,0);glowL.distance=500;glowL.intensity=pw*(7+Math.random()*2.5);
  if(pw>0&&dt){const f=QK(),ry=Math.PI/4;for(const[ex,ez]of W.s1.engines){const x=ex*Math.cos(ry)+ez*Math.sin(ry),z=-ex*Math.sin(ry)+ez*Math.cos(ry);for(let i=0;i<dt*320*f;i++)fire.emit(x+R(-1,1),yr-R(0,6),z+R(-1,1),R(-5,5),-R(60,95)+vy*.3,R(-5,5),R(.25,.5),5,13,FW,FO,.5)}
   if(yr<170)for(let i=0;i<dt*300*f;i++){const sd=Math.random()<.5?-1:1;smoke.emit(sd*R(8,30),R(-10,-5),R(-9,9),sd*R(35,75),R(2,17),R(-15,15),R(3.5,6),12,64,[1.15,.9,.62],SG2,.75,.45)}
   for(let i=0;i<dt*230*f;i++){const y=lerp(STATE.py,yr,Math.random())-R(40,70);if(y>-8)smoke.emit(R(-5,5),y,R(-5,5),R(-5,5),-R(6,18),R(-5,5),R(4,6.5),10,30+yr/45,[1.1,.92,.72],SG2,.55*(1-ss(1700,2500,yr)),.4)}
   if(lt>2.6&&lt<6.5)for(let i=0;i<dt*90*f;i++){const an=R(0,6.28);smoke.emit(Math.cos(an)*5.3,yr+R(15,95),Math.sin(an)*5.3,Math.cos(an)*3,vy*.35,Math.sin(an)*3,R(1.2,2.2),.9,.5,[1.,1.05,1.1],[.9,.95,1.],.9,0,9.8)}}
  STATE.py=yr;if(lt>3)tele('Altitude',fmt(yr)+' m','Vitesse',fmt(vy*3.6)+' km/h');
  const sh=pw*.6*(1-ss(0,350,yr)),k1=ss(4.6,6.8,lt),k2=ss(9,11,lt);
  const p=V(125+R(-sh,sh),-7+R(-sh,sh),165).lerp(V(72,yr-28,112),k1).lerp(V(240,yr-95,330),k2),l=V(0,32+yr*.9,0).lerp(V(0,yr+44,0),k1).lerp(V(0,yr+10,0),k2);camAt(p,l,lerp(lerp(56,50,k1),44,k2),.5);}},
{n:'En orbite autour de la Terre',date:'16 juillet 1969',d:11,subs:[[0,'Les étages vides se détachent l\'un après l\'autre et retombent dans l\'océan.'],[4,'Le vaisseau tourne autour de la Terre à <b>28&nbsp;000&nbsp;km/h</b>&nbsp;: un tour complet en 1&nbsp;h&nbsp;30&nbsp;!'],[7.8,'Vue d\'ici, la Terre est ronde et bleue&nbsp;: c\'est la planète des océans.']],
 enter(){vis(W.earthSet,W.stackG,...SP());modeSpace(SUNC);resetVehicles();W.stackG.add(W.vS2,W.vS4,W.lm,W.csm);W.stackG.rotation.set(0,0,-Math.PI/2);W.lm.position.y=44.7;W.lm.legs.scale.set(.45,1,.45);W.csm.position.y=52.9;earthPose(0)},
 up(lt,dt){const H=1040;W.stackG.position.set(-30,H,0);W.earth.rotation.y=-.5-lt*.028;W.earthM.uniforms.ct.value=lt*.0006;MM=['o',W.uOrb*(.2+lt/11*.6)];
  const u=ss(.6,4,lt);W.vS2.position.y=-u*46-Math.max(0,lt-4)*12;W.vS2.rotation.x=u*.5;W.vS2.visible=lt<9;burn(W.vS4.fl,ss(1.2,1.8,lt)*(1-ss(6,6.8,lt))*.7,1);
  if(dt&&lt>.55&&lt<1.2)for(let i=0;i<dt*260*QK();i++){const an=R(0,6.28);smoke.emit(-5,H+Math.cos(an)*5,Math.sin(an)*5,R(-6,-1),Math.cos(an)*R(4,10),Math.sin(an)*R(4,10),1.5,1.5,8,[1.6,1.6,1.8],[.8,.8,.9],.5,.3)}
  tele('Altitude','190 km','Vitesse','28 000 km/h');
  const C0=V(0,H,0),a=lerp(.75,2.5,ss(3.2,11,lt)),k=ss(3,5.5,lt);camAt(C0.clone().add(V(-100,22,58)).lerp(C0.clone().add(V(Math.cos(a)*98,30,Math.sin(a)*98)),k),C0.clone().add(V(lerp(-14,0,k),-10,0)),50,.6)}},
{n:'En route vers la Lune',date:'16 – 19 juillet 1969',d:14,subs:[[0,'Direction la Lune&nbsp;! Le module de commande se retourne pour aller chercher le <b>module lunaire</b>.'],[4.6,'Clac&nbsp;! Les deux vaisseaux sont accrochés. Le grand étage vide est abandonné.'],[8,'Le voyage dure 3&nbsp;jours&nbsp;: la Lune est à <b>384&nbsp;000&nbsp;km</b>, presque 10&nbsp;fois le tour de la Terre&nbsp;!']],
 enter(){resetVehicles();W.stackG.add(W.vS4,W.lm,W.csm);W.vS2.visible=false;W.stackG.rotation.set(0,0,-Math.PI/2);W.lm.position.y=44.7;W.lm.legs.scale.set(.45,1,.45)},
 up(lt,dt){fadeV=cut(lt,7.5);
  if(lt<7.5){vis(W.earthSet,W.stackG,...SP());modeSpace(SUNC);earthPose(0);const H=1040+ss(0,7.5,lt)*520;W.stackG.position.set(-30,H,0);W.earth.rotation.y=-.5-(lt+11)*.028;MM=['o',W.uOrb];
   for(const p of W.vS4.petals){p.pv.setRotationFromAxisAngle(p.ax,ss(0,1.5,lt)*1.1+ss(1.5,6,lt)*2.2);p.pv.position.copy(p.base).addScaledVector(p.rd,ss(1.5,6,lt)*24)}
   const c=W.csm,cc=5.35;let oy,oz=0,ang=0;if(lt<2)oy=lerp(52.9,67.9,ss(0,2,lt));else if(lt<4){ang=Math.PI*ss(2,4,lt);oy=73.25-cc*Math.cos(ang);oz=-cc*Math.sin(ang)}else{ang=Math.PI;oy=lerp(78.6,LM_TOP+44.7+CSM_LEN,ss(4,5.5,lt))}
   const pull=ss(5.5,7.5,lt)*16;c.rotation.x=ang;c.position.set(0,oy+pull,oz);W.lm.position.y=44.7+pull;W.vS4.position.y=25-ss(5.5,7.5,lt)*6;W.vS4.rotation.x=ss(5.5,7.5,lt)*.25;
   camAt(V(32+lt*1.5,H+34,70),V(22,H,0),50,.5)}
  else{mapEnterLite();const u=lerp(W.uOrb,W.uTL,ss(8,13.6,lt)),f=(u-W.uOrb)/(W.uTL-W.uOrb);mapView(lt,u,0,'o');MM=['o',u];tele('Distance de la Terre',fmt(384400*f)+' km','Voyage','jour '+Math.min(3,1+Math.floor(f*3)))}}},
{n:'Autour de la Lune',date:'19 – 20 juillet 1969',d:10,subs:[[0,'Le vaisseau tourne maintenant autour de la Lune. Regarde tous ces cratères&nbsp;!'],[3,'Camelia et Alicia passent dans le module lunaire, surnommé «&nbsp;<b>l\'Aigle</b>&nbsp;». <b>Océane</b> reste seule aux commandes du module de commande.'],[7,'L\'Aigle allume son moteur pour descendre vers la Lune.']],
 enter(){vis(W.moonSet,W.orbG,W.earthSet,...SP());modeSpace(V(.3,.75,.6));resetVehicles();earthPose(0);W.orbG.add(W.lm,W.csm);W.orbG.position.copy(W.M).add(V(0,300,0));W.csm.rotation.x=Math.PI;W.csm.position.y=LM_TOP+CSM_LEN;W.lm.legs.scale.set(.45,1,.45);W.lblO.visible=W.lblCA.visible=true},
 up(lt,dt){W.moon.rotation.y=-2.15+lt*.022;MM=['o',lerp(W.uTL,1,.3+lt/10*.6)];const l=W.lm;l.position.set(ss(3,10,lt)*22,-ss(3,7,lt)*16-ss(7,10,lt)*30,0);const s=lerp(.45,1,ss(3.5,5.5,lt));l.legs.scale.set(s,1,s);burn(l.dfl,lt>7?1:0,1);
  W.lblO.position.set(0,26,0);W.lblCA.position.copy(l.position).add(V(0,10.5,0));const o=W.orbG.position,k=ss(3,10,lt);tele('Altitude','110 km','Vitesse','5 800 km/h');
  camAt(o.clone().add(V(lerp(44,36,k),lerp(38,24,k),lerp(66,76,k))),o.clone().add(V(0,-8,0).lerp(l.position.clone().add(V(0,-8,0)),ss(4,10,lt)*.6)),50,.4)}},
{n:'L\'alunissage',date:'20 juillet 1969',d:14,subs:[[0,'Alerte&nbsp;! L\'ordinateur emmène l\'Aigle vers un cratère plein de gros rochers. <b>Camelia prend les commandes.</b>'],[5,'Elle cherche un endroit bien plat… Il reste moins de <b>30&nbsp;secondes</b> de carburant&nbsp;!'],[10.6,'«&nbsp;Houston, ici la base de la Tranquillité. <b>L\'Aigle s\'est posé&nbsp;!</b>&nbsp;» Nous voici dans la mer de la Tranquillité.']],
 enter(){vis(W.surf,...SP());resetVehicles();modeMoon();moonSite(0);W.lmS.ascent.position.y=3.1},
 up(lt,dt){MM=['m',0];const u=clamp(lt/10.5,0,1),k=1-u,y=78*Math.pow(k,1.5),hx=Math.pow(k,1.5),P=V(120*hx,y,70*hx),on=lt<10.5;W.lmS.position.copy(P);W.lmS.rotation.set(.3*hx*.5,0,-.3*hx*.86);
  burn(W.lmS.dfl,on?1:0,1.3);glowL.position.set(P.x,Math.max(1,y-1),P.z);glowL.distance=26;glowL.intensity=on?ss(30,2,y)*2.2*(.8+Math.random()*.4):0;W.lmC.copy(P).y+=3.5;
  if(on)tele('Altitude',fmt(y*10)+' m','Vitesse de descente',fmt(k*40+1)+' km/h');
  if(dt&&y<22&&on){const q=1-y/22;for(let i=0;i<dt*380*q*QK();i++){const a=R(0,6.28),sp=R(12,34);smoke.emit(P.x+Math.cos(a)*R(0,3),.35,P.z+Math.sin(a)*R(0,3),Math.cos(a)*sp,R(.2,2.6),Math.sin(a)*sp,R(1.1,2),1.6,7,[1.25,1.2,1.12],[.8,.78,.74],.4,.6)}}
  const b=V(.864,0,.504),k2=ss(10.7,13.2,lt);
  if(lt<6.4)camAt(P.clone().addScaledVector(b,16).add(V(-13,9,22)),P.clone().addScaledVector(b,-12).add(V(0,-9,0)),50,.25);
  else if(lt<10.7)camAt(V(-17-(lt-6.4)*.4,1.5,-8.5),V(P.x*.6,P.y*.55+3.2,P.z*.6),46,.2);
  else camAt(V(lerp(11,17,k2),lerp(3.2,4.6,k2),lerp(27,23,k2)),V(0,2.8,0),lerp(46,40,k2),.1)}},
{n:'Le premier pas',date:'21 juillet 1969',d:15,subs:[[0,'Camelia descend l\'échelle. Sur Terre, <b>600&nbsp;millions de personnes</b> la regardent en direct à la télévision&nbsp;!'],[4.6,'Il est 3&nbsp;h&nbsp;56 du matin en France. «&nbsp;C\'est un petit pas pour l\'homme, mais <b>un bond de géant pour l\'humanité</b>.&nbsp;»'],[9,'Alicia la rejoint et admire le paysage&nbsp;: «&nbsp;Magnifique désolation&nbsp;!&nbsp;»'],[12.2,'Clic&nbsp;! Camelia prend Alicia en photo&nbsp;: cette image deviendra l\'une des plus célèbres du monde.']],
 enter(){vis(W.surf,...SP());resetVehicles();modeMoon();moonSite(1);W.lmS.position.set(0,0,0);W.lmS.rotation.set(0,0,0);W.lmS.ascent.position.y=3.1;STATE.snap=false;STATE.vf=0;STATE.vp=false},
 up(lt,dt){MM=['m',0];animAstro(W.A1,PLA[0],lt,dt);animAstro(W.A2,PLA[1],lt,dt);showPrints(lt);const pov=lt>=11.6;W.A1.lbl.visible=W.A2.lbl.visible=!pov;
  if(lt<3.5)camAt(V(5.3-lt*.12,1.6,9.7-lt*.15),V(0,3.5-lt*.42,3.4),40,.02);
  else if(lt<5)camAt(V(3.7,1.1,8.4),V(0,1.5,4.4),40,.02);
  else if(lt<7.55)camAt(V(1.4,.42,6.4-(lt-5)*.06),V(.05,.06,5.35),30,.008);
  else if(!pov){const k=ss(7.55,11.6,lt);camAt(V(7.8-k*.4,1.4,11.4-k*.3),V(1.4,1.45,6.2),44,.02)}
  else{const h=W.A1.rotation.y;camAt(V(CC[0]+Math.sin(h)*.6,1.45,CC[2]+Math.cos(h)*.6),V(QQ[0],1.4,QQ[2]),lerp(47,43,ss(11.6,13,lt)),.012);flashV=.85*cut(lt,13.1,.16);
   if(lt>=13.1&&lt<14.7&&!STATE.snap){STATE.snap=true;SNAP=true}}
  liveVisor(pov,dt);photoOn=STATE.snap&&lt>=13.1}},
{n:'En mission sur la Lune',date:'21 juillet 1969',d:22,subs:[[0,'Sur la Lune, on pèse <b>6&nbsp;fois moins lourd</b> que sur Terre&nbsp;: Camelia et Alicia avancent en faisant des bonds de kangourou&nbsp;!'],[4.6,'Elles plantent le drapeau de leur classe&nbsp;: <b>CM1B, École St Louis Ste Thérèse</b>&nbsp;!'],[10.3,'Au travail&nbsp;! Camelia ramasse <b>21&nbsp;kg de cailloux</b> lunaires pour les scientifiques.'],[14.7,'Alicia installe un miroir spécial&nbsp;: aujourd\'hui encore, on y envoie un <b>rayon laser</b> pour mesurer la distance entre la Terre et la Lune&nbsp;!'],[18.6,'Leurs traces de pas resteront là des millions d\'années&nbsp;: sur la Lune, il n\'y a ni vent ni pluie.']],
 enter(){vis(W.surf,...SP());resetVehicles();modeMoon();moonSite(2);W.lmS.position.set(0,0,0);W.lmS.rotation.set(0,0,0);W.lmS.ascent.position.y=3.1;
  animAstro(W.A2,PLB[1],11.6,0);W.A2.updateMatrixWorld(true);STATE.pk=W.A2.arms.map(a=>{const v=a.hand.getWorldPosition(V());v.y=0;return v})},
 up(lt,dt){MM=['m',0];const A1=W.A1,A2=W.A2,f=W.flag;animAstro(A1,PLB[0],lt,dt);animAstro(A2,PLB[1],lt,dt);showPrints(TB+lt);
  // the flag is carried, pushed into the ground, then unfurled
  const un=ss(5.15,6.1,lt);W.cloth.scale.x=lerp(.06,1,un);W.cloth.position.x=1.22*W.cloth.scale.x+.02;W.rod.scale.y=lerp(.06,1,un);W.rod.position.x=1.22*W.rod.scale.y;
  if(lt<6){A1.updateMatrixWorld(true);A1.arms[0].hand.getWorldPosition(_h);const w=ss(3.45,4.05,lt),v=clamp((lt-3.9)/1.3,0,1)*3,push=(Math.floor(v)+ss(0,.45,v%1))/3;
   f.position.set(lerp(_h.x,FLG[0],w),lerp(_h.y-1.22,lerp(.12,FLG[1],push),w),lerp(_h.z,FLG[2],w));f.rotation.set(0,lerpA(A1.rotation.y-1.2,0,w),0)}else{f.position.set(...FLG);f.rotation.set(0,0,0)}
  // science packages, then the instruments unfold
  for(let i=0;i<2;i++){const p=W.pkg[i];p.visible=lt<15.5;if(lt<11.6){p.position.copy(STATE.pk[i]);p.rotation.y=.9-Math.PI/2}else{A2.updateMatrixWorld(true);A2.arms[i].hand.getWorldPosition(_h);p.position.set(_h.x,Math.max(0,_h.y-.6),_h.z);p.rotation.y=A2.rotation.y-Math.PI/2}}
  const dep=lt>=15.5;W.psep.visible=W.lrrr.visible=dep;if(dep){const k=ss(15.5,16.1,lt),o=ss(16,17.3,lt);W.psep.scale.setScalar(lerp(.55,1,k));W.lrrr.scale.setScalar(lerp(.55,1,k));W.pan.forEach((h,i)=>h.rotation.z=(i?1:-1)*1.45*(1-o));
   if(dt&&lt-dt<15.5){kick(W.psep.position.x,0,W.psep.position.z,14,.8);kick(W.lrrr.position.x,0,W.lrrr.position.z,14,.8)}}
  W.tool.visible=lt>12.3&&lt<15.35;W.rbox.visible=lt>12.3;
  if(lt<3.5){const p=A1.position;camAt(V(p.x+4.1,1.3,p.z+1.5),V(p.x,1.5,p.z),44,.01)}
  else if(lt<8){const k=ss(3.5,8,lt);camAt(V(8.7-k*.3,1.5,19.6-k*.5),V(7.9,1.7,12.5),43,.015)}
  else if(lt<10.25)camAt(V(8.1,1.15,20.4-(lt-8)*.2),V(8,2.05,12.5),46,.012);
  else if(lt<12.4){const p=A2.position;camAt(V(14.9,1.3,17.7),V(lerp(p.x,11.4,.5),1.1,lerp(p.z,15.2,.5)),46,.02)}
  else if(lt<14.8)camAt(V(3-(lt-12.4)*.1,1,16.6),V(2.05,.85,12.8),40,.015);
  else if(lt<17.2)camAt(V(13.3,1.05,19.4-(lt-14.8)*.1),V(10.9,.6,17.1),42,.015);
  else{const k=ss(17.2,22,lt);camAt(V(8.3,1.5-k*.1,21.6-k*.9),V(7.9,1.9,12.5),50,.012)}}},
{n:'Départ de la Lune',date:'21 juillet 1969',d:10,subs:[[0,'Après <b>21&nbsp;heures</b> sur la Lune, le haut du module décolle. Le souffle du moteur fait tomber le drapeau&nbsp;!'],[5,'Là-haut, <b>Océane</b> les attend&nbsp;: elle a fait 30&nbsp;fois le tour de la Lune toute seule. L\'équipage est de nouveau réuni&nbsp;!']],
 enter(){resetVehicles();moonSite(3);W.lmS.position.set(0,0,0);W.lmS.rotation.set(0,0,0);STATE.fax=V(.857,0,-.515);
  W.orbG.add(W.lm,W.csm);W.orbG.position.copy(W.M).add(V(0,300,0));W.csm.rotation.x=Math.PI;W.csm.position.y=LM_TOP+CSM_LEN;W.lm.descent.visible=false},
 up(lt,dt){fadeV=cut(lt,5);
  if(lt<5){MM=['m',0];vis(W.surf,...SP());modeMoon();const ay=lt>1.2?1.8*(lt-1.2)**2:0;W.lmS.ascent.position.y=3.1+ay;W.lmC.set(0,3.5+ay,0);burn(W.lmS.afl,lt>1?1.2:0,1);glowL.position.set(0,3.4+ay,0);glowL.distance=15;glowL.intensity=lt>1?.9*ss(30,0,ay):0;
   if(dt&&lt>1.15&&lt<2.6)for(let i=0;i<dt*420*QK();i++){const a=R(0,6.28),sp=R(4,16);fire.emit(Math.cos(a)*R(0,1),3+ay*.3,Math.sin(a)*R(0,1),Math.cos(a)*sp,R(-1,7),Math.sin(a)*sp,R(.5,1.2),.35,.12,[5,3.6,1.2],[2,1,.2],.95,.3,1.62)}
   const fa=clamp((lt-1.45)/1.1,0,1),bo=lt>2.55?Math.exp(-(lt-2.55)*5)*Math.abs(Math.sin((lt-2.55)*9))*.12:0;W.flag.quaternion.setFromAxisAngle(STATE.fax,1.47*fa*fa-bo);
   if(dt&&lt>=2.55&&lt-dt<2.55)for(let i=0;i<4;i++)kick(FLG[0]+.515*(.6+i*.7),0,FLG[2]+.857*(.6+i*.7),8,.9);
   camAt(V(19,1.8,19),V(0,3.5+ay*.78,0),lerp(46,56,ss(1,5,lt)),.05)}
  else{vis(W.moonSet,W.orbG,W.earthSet,...SP());modeSpace(V(.3,.75,.6));earthPose(0);W.moon.rotation.y=-1.6+lt*.022;MM=['o',lerp(W.uTL,1,.5)];W.lm.position.set(0,lerp(-36,0,ss(5,8.7,lt)),lerp(7,0,ss(5,8.7,lt)));W.lm.rotation.y=(1-ss(5,8.7,lt))*1.2;
   const o=W.orbG.position;camAt(o.clone().add(V(32,20,50)),o.clone().add(V(0,-2,0)),50,.4)}}},
{n:'Retour vers la Terre',date:'22 – 24 juillet 1969',d:8,subs:[[0,'Le module lunaire vide est abandonné&nbsp;: il reste en orbite autour de la Lune.'],[3.5,'Océane rallume le gros moteur&nbsp;: cap sur la Terre&nbsp;! Encore 3&nbsp;jours de voyage.']],
 enter(){resetVehicles();W.orbG.add(W.lm,W.csm);W.orbG.position.copy(W.M).add(V(0,300,0));W.lm.descent.visible=false;STATE.q0=new T.Quaternion().setFromEuler(new T.Euler(Math.PI,0,0));STATE.q1=new T.Quaternion().setFromEuler(new T.Euler(0,0,-Math.PI/2))},
 up(lt,dt){fadeV=cut(lt,3.5);
  if(lt<3.5){vis(W.moonSet,W.orbG,W.earthSet,...SP());modeSpace(V(.3,.75,.6));earthPose(0);W.moon.rotation.y=-1.4+lt*.022;MM=['r',0];const c=W.csm;c.quaternion.slerpQuaternions(STATE.q0,STATE.q1,ss(.3,1.8,lt));const b=Math.max(0,lt-1.8);c.position.set(6*b*b,LM_TOP+CSM_LEN,0);burn(c.fl,lt>1.8?1.1:0,1);
   W.lm.position.set(0,-ss(0,3.5,lt)*30,0);W.lm.rotation.z=lt*.25;const o=W.orbG.position;camAt(o.clone().add(V(24,30,84)),o.clone().add(V(9+c.position.x*.5,0,0)),50,.4)}
  else{mapEnterLite();const u=ss(3.8,7.8,lt);mapView(lt,1,Math.max(u,.002),'r');MM=['r',u];tele('Distance de la Terre',fmt(384400*(1-u))+' km','Retour','jour '+Math.min(3,1+Math.floor(u*3)))}}},
{n:'Amerrissage',date:'24 juillet 1969',d:12,subs:[[0,'La capsule rentre dans l\'atmosphère à <b>40&nbsp;000&nbsp;km/h</b>. Son bouclier chauffe jusqu\'à 2&nbsp;700&nbsp;°C&nbsp;!'],[4,'Trois grands parachutes s\'ouvrent pour la ralentir.'],[8.2,'Plouf&nbsp;! Amerrissage dans l\'océan Pacifique. Le porte-avions vient chercher <b>Camelia, Alicia et Océane</b>. Mission réussie&nbsp;!']],
 enter(){resetVehicles();W.freeG.add(W.csm,W.cap);W.freeG.position.set(0,872,0);STATE.spl=false;W.seaM.uniforms.foam.value.set(0,0,0)},
 up(lt,dt){fadeV=cut(lt,4);MM=['r',lt<4?.985:1];
  if(lt<4){vis(W.earthSet,W.freeG,...SP());modeSpace(SUNC);earthPose(0);W.earth.rotation.y=2.6-lt*.05;BLOOM=1.1;
   if(W.cap.parent!==W.freeG)W.freeG.add(W.cap);W.cap.position.set(0,0,0);W.cap.rotation.set(0,0,Math.PI/2-.28);W.chutes.visible=false;W.capGlow.visible=W.shock.visible=true;W.capGlow.scale.setScalar(15+Math.random()*5);
   W.csm.cm.visible=false;W.csm.visible=lt<2.6;W.csm.position.set(-14-lt*9,3+lt*2,-4);W.csm.rotation.set(lt*.4,0,-Math.PI/2+lt*.3);tele('Vitesse',fmt(lerp(39000,9000,lt/4))+' km/h','Bouclier',fmt(lerp(1200,2700,ss(0,2.5,lt)))+' °C');
   if(dt)for(let i=0;i<dt*420*QK();i++){const a=R(0,6.28);fire.emit(-2.5,872.6+Math.cos(a)*2.3,Math.sin(a)*2.3,-R(40,80),R(-2,2)+8,R(-2,2),R(.35,.8),3,9,[2.2,1.2,.45],[1.4,.2,.03],.13)}
   const sh=.14;camAt(V(-8+R(-sh,sh),880+R(-sh,sh),24),V(-2,868,0),50)}
  else{vis(W.ocean,W.sky);const sd=V(-.8,.4,-.3);modeDay(sd,60,V(0,0,0),0x2f77d0,0xbfe2ff,3000,16000);if(W.cap.parent!==W.ocean)W.ocean.add(W.cap);W.capGlow.visible=W.shock.visible=false;W.sunS.visible=false;
   const t=U.time.value,fl=waveH(0,0,t)-.75,y=lt<10?fl+260*(1-(lt-4)/6):fl;W.cap.position.set(0,y,0);W.cap.rotation.set(lt<10?0:Math.sin(t*1.1)*.07,0,lt<10?Math.sin(lt*1.7)*.08:Math.sin(t*1.4)*.08);W.ship.position.y=waveH(-380,-640,t)*.3;
   W.chutes.visible=lt<11.6;const o=Math.max(.05,ss(4.1,5.3,lt));W.chutes.scale.set(o,lt<10?o:Math.max(.05,1-(lt-10)*.65),o);W.chutes.position.y=3.2-Math.max(0,lt-10)*12;W.chutes.rotation.z=lt>10?(lt-10)*.5:0;
   if(lt<10)tele('Altitude',fmt(Math.max(0,y)*12)+' m','Vitesse',fmt(lerp(280,35,ss(4.1,5.6,lt)))+' km/h');
   if(lt>=10){W.seaM.uniforms.foam.value.set(0,0,4+ss(10,12,lt)*9);if(!STATE.spl&&dt){STATE.spl=true;for(let i=0;i<420*QK();i++){const a=R(0,6.28),sp=R(2,13);smoke.emit(Math.cos(a)*2,.5,Math.sin(a)*2,Math.cos(a)*sp,R(7,24),Math.sin(a)*sp,R(1.2,2.2),1.2,4.5,[1.5,1.5,1.5],[1.2,1.3,1.4],.85,.3,9.8)}}}
   const k=ss(7.4,9.6,lt);camAt(V(lerp(44,30,k),lerp(Math.max(5,y-34),4.2,k),lerp(74,50,k)),V(0,lerp(y+15,3+y*.4,k),0),50,.3)}}},
{n:'Fin du voyage',part:2,date:"De la Lune à la Voie lactée",d:10,subs:[[0,'']],
 enter(){resetVehicles()},
 up(lt){MM=['g',0];galView(.75+lt*.012,1)}}
];
ST.splice(ST.length-1,0,...SOLST);
const VOL=['Apollo 11','Le système solaire','La Voie lactée'],partAt=p=>ST.findIndex(s=>(s.part||0)===p);
// live reflection in Alicia's gold visor (best quality levels only)
function liveVisor(on,dt){const g=W.A2;if(!on||!postOn||q>1){g.visor.material=g.visM;return}
 try{if(!W.vcam){W.vrt=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});W.vcam=new T.CubeCamera(.3,200000,W.vrt);scene.add(W.vcam);W.visLive=new T.MeshBasicMaterial({envMap:W.vrt.texture,color:new T.Color(1.3,.92,.42)})}
  g.visor.material=W.visLive;if(dt>0){STATE.vp=false;if((STATE.vf++)%2)return}else{if(STATE.vp)return;STATE.vp=true}
  g.updateMatrixWorld(true);g.head.getWorldPosition(W.vcam.position);const au=ren.shadowMap.autoUpdate,l1=W.A1.lbl.visible;g.visible=false;W.A1.lbl.visible=false;ren.shadowMap.autoUpdate=false;W.stars.visible=W.milky.visible=false;W.vcam.update(ren,scene);W.stars.visible=W.milky.visible=true;ren.shadowMap.autoUpdate=au;g.visible=true;W.A1.lbl.visible=l1}catch(e){g.visor.material=g.visM}}
function mapEnterLite(){vis(W.earthSet,W.moonSet,W.travel,...SP());modeSpace();W.stackG.visible=false}
let TOTAL=0;for(const s of ST){s.s=TOTAL;TOTAL+=s.d}
function idleCam(t){earthPose(1,t+30);const a=t*.02;camAt(V(-1500+Math.sin(a)*300,620+Math.sin(a*.7)*120,2200+Math.cos(a)*200),V(1700,0,-2300),50)}

// ---------- mini-map ----------
const MMS={};
function buildMM(){const sc=320/9200,X=a=>((a+1150)*sc).toFixed(1),Y=b=>((b+1250)*sc).toFixed(1),toab=p=>[p.dot(W.D),p.dot(W.Pp)],path=cv=>cv.getSpacedPoints(160).map((p,i)=>{const[a,b]=toab(p);return(i?'L':'M')+X(a)+' '+Y(b)}).join('');
 const ML=W.M.length(),po=path(W.OUT),pr=path(W.RET);MMS.xy=p=>{const[a,b]=toab(p);return[X(a),Y(b)]};
 const PX=MMS.px=[50,74,101,127,170,222,265,298],PR=MMS.pr=[2.6,4.2,4.4,3.4,13,10.5,7,6.8],PC=['#b5aca4','#e8c98a','#4f8fe8','#d2694a','#d9b48a','#e3cf9a','#9fe3e6','#4a6fe0'];
 $('mm').innerHTML=`<svg id="mm2" style="display:none" viewBox="0 0 320 87" role="img" aria-label="Le Soleil et les huit planètes"><defs><radialGradient id="gs" cx="1" cy=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ff9a2a"/></radialGradient></defs>
<circle id="mmsun" cx="-38" cy="40" r="70" fill="url(#gs)" stroke="#fff"/>${PX.map((x,i)=>`<g class="mmp">${i===5?`<ellipse cx="${x}" cy="40" rx="19" ry="4.6" fill="none" stroke="#e3cf9a" stroke-width="2"/>`:''}<circle cx="${x}" cy="40" r="${PR[i]}" fill="${PC[i]}"/><text x="${x}" y="72" text-anchor="middle" font-size="11" font-weight="600" fill="#fff">${'MVTMJSUN'[i]}</text></g>`).join('')}
<circle id="mmhl" cy="40" r="8" fill="none" stroke="#f5c542" stroke-width="2.2"/></svg><svg id="mm1" viewBox="0 0 320 87" role="img" aria-label="Carte du trajet entre la Terre et la Lune"><defs><radialGradient id="ge" cx=".35" cy=".3"><stop offset="0" stop-color="#7cc4ff"/><stop offset="1" stop-color="#1d4fc0"/></radialGradient></defs>
<path d="${po}" fill="none" stroke="#7fe0ff" stroke-opacity=".28" stroke-width="1.6"/><path d="${pr}" fill="none" stroke="#ff8a3d" stroke-opacity=".28" stroke-width="1.6"/>
<path id="mmo" d="${po}" pathLength="1" fill="none" stroke="#7fe0ff" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0 1"/><path id="mmr" d="${pr}" pathLength="1" fill="none" stroke="#ff8a3d" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="0 1"/>
<circle cx="${X(0)}" cy="${Y(0)}" r="${(800*sc).toFixed(1)}" fill="url(#ge)"/><circle cx="${X(ML)}" cy="${Y(0)}" r="${(220*sc).toFixed(1)}" fill="#c9c6c0"/>
<circle id="mmh" r="7" fill="#f5c542" fill-opacity=".3"/><circle id="mmd" r="3.4" fill="#f5c542" stroke="#fff" stroke-width="1"/></svg><small>Où sommes-nous ?</small>`;
 MMS.s1=$('mm1');MMS.s2=$('mm2');MMS.sun=$('mmsun');MMS.hl=$('mmhl');MMS.pg=[...document.querySelectorAll('#mm2 .mmp')];MMS.o=$('mmo');MMS.r=$('mmr');MMS.d=$('mmd');MMS.h=$('mmh')}
function updMM(){const[k,u]=MM,key=k+u.toFixed(3);if(key===MMS.k)return;MMS.k=key;$('mm').style.visibility=k==='g'?'hidden':'visible';if(k==='g')return;const sol=k==='s';MMS.s1.style.display=sol?'none':'block';MMS.s2.style.display=sol?'block':'none';
 if(sol){MMS.pg.forEach((g,i)=>g.setAttribute('opacity',u>=8||u===i?1:.4));MMS.hl.setAttribute('opacity',u<8?1:0);if(u<8){MMS.hl.setAttribute('cx',MMS.px[u]);MMS.hl.setAttribute('r',MMS.pr[u]+4.5)}MMS.sun.setAttribute('opacity',u>=8?1:.55);MMS.sun.setAttribute('stroke-width',u===9?3:0);return}
 const p=k==='m'?W.M:(k==='r'?W.RET:W.OUT).getPointAt(clamp(u,0,1)),[x,y]=MMS.xy(p);
 MMS.o.setAttribute('stroke-dasharray',(k==='o'?u:1).toFixed(4)+' 1');MMS.r.setAttribute('stroke-dasharray',(k==='r'?u:0).toFixed(4)+' 1');for(const e of[MMS.d,MMS.h]){e.setAttribute('cx',x);e.setAttribute('cy',y)}}

// ---------- player ----------
let time=0,playing=false,started=false,cur=-1,auto=true,last=performance.now(),subI=-1,lastInfo='',lockQ=false;
const stageAt=t=>{for(let i=ST.length-1;i>=0;i--)if(t>=ST[i].s)return i;return 0};
const bar=$('bar');ST.forEach((s,i)=>{const b=document.createElement('button');b.className='seg';b.style.flex=s.d;b.title=`${i+1}. ${s.n}`;b.setAttribute('aria-label',`Aller à l'étape ${i+1} : ${s.n}`);b.innerHTML='<i></i>';if(i&&(s.part||0)!==(ST[i-1].part||0))b.style.marginLeft='10px';b.onclick=()=>go(i);bar.appendChild(b)});
const segs=[...bar.children];
function setPlay(p){playing=p;$('pp').setAttribute('d',p?'M7 5h4v14H7zM13 5h4v14h-4z':'M7 4v16l13-8z');$('hint').style.display='none';showCtrl()}
function go(i){i=clamp(i,0,ST.length-1);time=ST[i].s;cur=-1;fire.clear();smoke.clear();$('credits').style.display='none';setPlay(true)}
function toggle(){if(!started)return;if(time>=TOTAL-.01){go(0);return}setPlay(!playing)}
$('bplay').onclick=toggle;$('bnext').onclick=()=>go(stageAt(time)+1);$('bprev').onclick=()=>{const i=stageAt(time);go(time-ST[i].s>2?i:i-1)};
function fs(){const d=document;try{if(!d.fullscreenElement)d.documentElement.requestFullscreen().catch(()=>{});else d.exitFullscreen()}catch(e){}}
$('bfs').onclick=fs;$('replay').onclick=()=>go(0);
addEventListener('keydown',e=>{if(!started)return;if(e.code==='Space'){e.preventDefault();toggle()}else if(e.code==='ArrowRight')$('bnext').click();else if(e.code==='ArrowLeft')$('bprev').click();else if(e.code==='KeyF')fs();else if(/^(Digit|Numpad)[123]$/.test(e.code))go(partAt(+e.code.slice(-1)-1))});
let hideT=0;function showCtrl(){$('ctrl').classList.remove('hide');clearTimeout(hideT);hideT=setTimeout(()=>{if(playing)$('ctrl').classList.add('hide')},2600)}
addEventListener('pointermove',()=>{if(started)showCtrl()});
window.__seek=t=>{time=t;cur=-1;fire.clear();smoke.clear()};window.__q=n=>{lockQ=true;setQ(n)};window.__zoom=(z,y)=>{ZOOM=z;LOOKY=y||0};window.__hold=t=>{time=t;cur=-1;playing=false};window.__fl=()=>P.fin.uniforms.fl.value.toArray().map(v=>+v.toFixed(2));
function begin(i){auto=$('auto').checked;started=true;$('intro').style.display='none';$('top').classList.remove('hide');fs();go(i)}
$('go').onclick=()=>begin(0);$('go2').onclick=()=>begin(partAt(1));$('go3').onclick=()=>begin(partAt(2));

// automatic quality: drop a level when the computer struggles
let fAcc=0,fN=0,grace=3;
function watch(dt){if(lockQ||document.hidden)return;if(grace>0){grace-=dt;return}fAcc+=dt;fN++;if(fAcc>=2){const fps=fN/fAcc;fAcc=0;fN=0;if(fps<27&&q<QS.length-1){setQ(q+1);grace=2}}}

function place(){W.sky.position.copy(cam.position);W.stars.position.copy(cam.position);W.milky.position.copy(cam.position);W.sunS.position.copy(cam.position).addScaledVector(U.sun.value,60000)}
function frame(now){requestAnimationFrame(frame);const rdt=Math.min(.25,(now-last)/1000);last=now;const dt=Math.min(rdt,.05);watch(rdt);
 infoT='';flashV=0;fadeV=0;countT='';photoOn=false;for(const k in TAGS)TAGS[k].on=false;
 if(!started){U.time.value+=dt;vis(W.earthSet,W.moonSet,...SP());modeSpace();idleCam(now/1000);place();render();return}
 if(playing){U.time.value+=dt;const i=stageAt(time),end=ST[i].s+ST[i].d;let nt=time+dt;
  if(auto&&nt>=end&&i<ST.length-2){nt=end-.0005;setPlay(false);$('hint').style.display='block'}
  if(nt>=TOTAL){nt=TOTAL-.0005;setPlay(false)}time=nt}
 const i=stageAt(time),S=ST[i],lt=time-S.s;
 if(i!==cur){cur=i;fire.clear();smoke.clear();S.enter();subI=-1;$('stn').textContent=`${i+1}/${ST.length}`;$('stname').textContent=S.n;$('date').textContent=S.date;$('credits').style.display=i===ST.length-1?'grid':'none';
  if(i<ST.length-1&&lt<1){$('tsm').textContent=`${VOL[S.part||0]} · étape ${i+1} sur ${ST.length}`;$('tbig').textContent=S.n;const e=$('title');e.classList.remove('go');void e.offsetWidth;e.classList.add('go')}grace=Math.max(grace,1)}
 const pdt=playing?dt:0;S.up(lt,pdt);fire.update(pdt);smoke.update(pdt);
 let si=0;S.subs.forEach((s,k)=>{if(lt>=s[0])si=k});if(si!==subI){const first=subI<0;subI=si;const el=$('subt'),tx=S.subs[si][1];el.style.opacity=0;setTimeout(()=>{el.innerHTML=tx;el.style.opacity=1},first?0:180)}
 if(i===ST.length-1){document.querySelectorAll('#credits .l').forEach((e,k)=>e.style.opacity=lt>=.4+k*1?1:0);$('replay').style.display=lt>7?'inline-block':'none'}
 segs.forEach((s,k)=>s.firstChild.style.width=(k<i?100:k>i?0:lt/S.d*100)+'%');
 if(infoT!==lastInfo){lastInfo=infoT;const e=$('info');e.style.display=infoT?'block':'none';e.innerHTML=infoT}
 for(const k in TAGS)if(!TAGS[k].on)TAGS[k].e.style.display='none';
 $('count').textContent=countT;$('flash').style.opacity=flashV;$('fade').style.opacity=fadeV;updMM();
 place();render();
 if(SNAP){SNAP=false;try{const c=$('pcv'),s=ren.domElement,sw=Math.min(s.width,s.height*1.6),sh=sw/1.6;c.getContext('2d').drawImage(s,(s.width-sw)/2,(s.height-sh)*.3,sw,sh,0,0,c.width,c.height)}catch(e){}}
 if(photoOn!==photoShown){photoShown=photoOn;$('photo').className=photoOn?'on':''}}

// ---------- boot ----------
(async()=>{
 const prog=p=>$('lp').textContent=p+' %';
 try{await Promise.race([document.fonts.load(`700 40px Fredoka`),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 await tick();await loadTex(prog);rocketTextures();prog(70);await tick();build();prog(88);await tick();buildMM();
 const pc=drawPatch(512).toDataURL();$('patch').src=pc;$('cpatch').src=pc;
 setQ(HDR?0:2);addEventListener('resize',resize);
 try{for(const o of W.groups)o.visible=true;scene.environment=W.envSpace||null;if(postOn)ren.setRenderTarget(P.rt);ren.compile(scene,cam);ren.setRenderTarget(null)}catch(e){}
 prog(100);await tick();$('load').style.display='none';$('intro').style.display='grid';last=performance.now();requestAnimationFrame(frame)
})().catch(e=>{$('load').innerHTML='Oups, ce navigateur ne peut pas afficher la 3D.<small>'+String(e.message||e).replace(/[<>&]/g,'')+'</small>'});
