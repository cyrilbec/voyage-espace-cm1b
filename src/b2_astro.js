// ---------- astronauts: articulated suit ----------
const TH=.43,SHN=.41,BT=.13;
function limb(r,d,m){const o=new T.Mesh(new T.CapsuleGeometry(r,d-r*.5,4,12),m);o.position.y=-d/2;return o}
function nameTag(name,hex,w,h){return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({roughness:.7,map:ctex(256,80,(c,W_,H)=>{c.fillStyle=hex;c.fillRect(0,0,W_,H);c.strokeStyle='#fff';c.lineWidth=5;c.strokeRect(4,4,W_-8,H-8);fit(c,name.toUpperCase(),W_-30,52);c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(name.toUpperCase(),W_/2,H/2+3)})}))}
const PK=['up','lean','tw','roll','hp','hy','ax0','az0','ae0','ax1','az1','ae1','lh0','lk0','lh1','lk1'];
const NEU={up:0,lean:.1,tw:0,roll:0,hp:0,hy:0,ax0:.2,az0:.15,ae0:.6,ax1:.2,az1:.15,ae1:.6,lh0:.14,lk0:.28,lh1:.14,lk1:.28};
const PZ=o=>Object.assign({},NEU,o);
function makeAstro(name,col){const g=new T.Group(),hex='#'+new T.Color(col).getHexString(),nm={normalMap:TX.fabN,normalScale:new T.Vector2(.55,.55)};
 const white=mat(0xc6c5bf,Object.assign({roughness:.9,envMapIntensity:.5},nm)),dusty=mat(0x9d9a93,Object.assign({roughness:1,envMapIntensity:.4},nm)),grey=mat(0x6c717c,{roughness:.75}),dark=mat(0x26292f,{roughness:.6}),acc=mat(col,{roughness:.55}),metal=mat(0xc9ccd2,{metalness:.9,roughness:.3}),blue=mat(0x3f6fd0,{roughness:.4,metalness:.4}),red=mat(0xc8402e,{roughness:.4,metalness:.4}),lg=mat(0xcfd0cb,{roughness:.6});
 const hips=g.hips=new T.Group();g.add(hips);{const p=ball(.2,white,0,-.02,0);p.scale.set(1.2,.85,.95);hips.add(p)}
 const body=g.body=new T.Group();hips.add(body);
 {const t=new T.Mesh(new T.CapsuleGeometry(.25,.34,6,20),white);t.position.y=.33;t.scale.set(1.18,1,.86);body.add(t)}
 body.add(cyl(.15,.175,.06,metal,.63,20));
 // life-support backpack
 body.add(box(.5,.66,.22,white,0,.36,-.31),box(.46,.2,.24,white,0,.8,-.29),box(.51,.05,.23,acc,0,.67,-.31),box(.5,.04,.225,dark,0,.03,-.31),box(.1,.12,.03,dark,.15,.16,-.425),box(.16,.05,.03,lg,-.12,.12,-.425));
 body.add(at(cyl(.008,.008,.42,metal,0,5),.17,1.1,-.3));
 const pt=new T.Mesh(new T.CircleGeometry(.14,28),new T.MeshStandardMaterial({map:TX.patch,roughness:.7}));pt.position.set(0,.42,-.422);pt.rotation.y=Math.PI;body.add(pt);
 const bt=nameTag(name,hex,.4,.125);bt.position.set(0,.8,-.412);bt.rotation.y=Math.PI;body.add(bt);
 // chest unit, camera, hoses, name tag
 body.add(box(.27,.17,.1,lg,0,.36,.25),box(.05,.03,.03,red,-.07,.455,.26),box(.05,.03,.03,blue,.07,.455,.26),box(.13,.1,.08,metal,0,.2,.265));{const l=cyl(.036,.036,.07,dark,0,14);l.rotation.x=Math.PI/2;l.position.set(0,.2,.335);body.add(l)}
 for(const s of[-1,1]){const cv=new T.CatmullRomCurve3([V(s*.12,.34,.28),V(s*.25,.22,.2),V(s*.31,.3,-.04),V(s*.22,.42,-.2)]);body.add(new T.Mesh(new T.TubeGeometry(cv,14,.021,6),s<0?blue:red))}
 const tg=nameTag(name,hex,.27,.085);tg.position.set(0,.525,.219);tg.rotation.x=-.1;body.add(tg);
 // helmet with gold visor
 const head=g.head=new T.Group();head.position.y=.83;body.add(head);
 head.add(new T.Mesh(new T.SphereGeometry(.2,28,20),mat(0xd6d6d2,{roughness:.3,metalness:.05})));
 g.visM=mat(0xe9ae3c,{metalness:1,roughness:.07,envMapIntensity:2.4});g.visor=new T.Mesh(new T.SphereGeometry(.207,32,20,Math.PI/2-1.08,2.16,.62,1.3),g.visM);head.add(g.visor);
 {const st=new T.Mesh(new T.TorusGeometry(.203,.012,6,24,2.5),acc);st.rotation.set(0,Math.PI/2,-.25);st.scale.z=2.4;head.add(st)}
 for(const s of[-1,1]){const k=cyl(.036,.036,.03,dark,0,10);k.rotation.z=Math.PI/2;k.position.set(s*.2,-.03,.02);head.add(k)}
 g.arms=[];g.legs=[];
 for(const s of[-1,1]){const sh=new T.Group();sh.position.set(s*.305,.57,0);body.add(sh);sh.add(ball(.106,white,0,0,0),limb(.082,.3,white),cyl(.089,.089,.05,acc,-.21,12));
  if(s>0){const sp=new T.Mesh(new T.CircleGeometry(.062,20),pt.material);sp.position.set(.088,-.1,0);sp.rotation.y=Math.PI/2;sh.add(sp)}
  const el=new T.Group();el.position.y=-.3;sh.add(el);el.add(ball(.084,grey,0,0,0),limb(.078,.27,white),cyl(.083,.083,.035,s<0?red:blue,-.275,12));
  const hand=new T.Group();hand.position.y=-.31;el.add(hand);{const gl=ball(.076,grey,0,-.03,0);gl.scale.set(1,1.3,.78);hand.add(gl);hand.add(ball(.03,grey,-s*.05,-.02,.05))}
  g.arms.push({sh,el,hand})}
 for(const s of[-1,1]){const hp=new T.Group();hp.position.set(s*.125,-.03,0);hips.add(hp);hp.add(limb(.12,TH,white),cyl(.127,.127,.05,acc,-.3,12),box(.07,.17,.13,white,s*.115,-.2,.01));
  const kn=new T.Group();kn.position.y=-TH;hp.add(kn);kn.add(ball(.106,grey,0,0,0),limb(.1,SHN,dusty));
  const an=new T.Group();an.position.y=-SHN;kn.add(an);{const up=new T.Mesh(BOOT.up,grey);up.rotation.x=Math.PI/2;up.scale.set(1.14,1,.95);up.position.set(0,-.035,.05);an.add(up,at(new T.Mesh(BOOT.sole,blue),0,-.1,.05),cyl(.1,.105,.06,grey,-.02,14))}
  g.legs.push({hp,kn,an})}
 g.lbl=label(name,hex);setH(g.lbl,.42);g.add(g.lbl);shadowAll(g);setPose(g,PZ({}));return g}
const BOOT={};{const sh=(w,l)=>{const s=new T.Shape();s.moveTo(-w*.82,-l);s.lineTo(w*.82,-l);s.lineTo(w,l-w);s.absarc(0,l-w,w,0,Math.PI,false);s.closePath();return s};
 BOOT.up=new T.CapsuleGeometry(.088,.17,6,16);
 BOOT.sole=new T.ExtrudeGeometry(sh(.1,.18),{depth:.024,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:1,curveSegments:10});BOOT.sole.rotateX(Math.PI/2)}
function setPose(g,p){const e0=TH*Math.cos(p.lh0)+SHN*Math.cos(p.lh0-p.lk0),e1=TH*Math.cos(p.lh1)+SHN*Math.cos(p.lh1-p.lk1);
 g.hips.position.y=Math.max(e0,e1)+BT+.03+p.up;g.body.rotation.set(p.lean,p.tw,p.roll);g.head.rotation.set(p.hp,p.hy,0);
 for(let i=0;i<2;i++){const s=i?1:-1,a=g.arms[i],l=g.legs[i],lh=p['lh'+i],lk=p['lk'+i];a.sh.rotation.set(-p['ax'+i],0,s*p['az'+i]);a.el.rotation.x=-p['ae'+i];l.hp.rotation.x=-lh;l.kn.rotation.x=lk;l.an.rotation.x=lh-lk}
 g.lbl.position.y=g.hips.position.y+1.42}

// ---------- animation clips (stateless: a pose is a pure function of time) ----------
const BL=.35,MOVE={lope:1,carry:1,carryF:1,hop:1};
function clipPose(s,lt){const t=lt-s.t0,d=s.t1-s.t0,u=clamp(t/d,0,1),sin=Math.sin,cos=Math.cos,PI=Math.PI,k=s.k;
 if(k==='lope'||k==='carry'||k==='carryF'){const ph=PI*s.n*u,sn=sin(ph),c=cos(ph),fl=Math.abs(sn);
  const p=PZ({up:.2*fl,lean:.24,roll:.04*c,lh0:.12+.5*c,lh1:.12-.5*c,lk0:.3+.55*Math.max(0,-sn),lk1:.3+.55*Math.max(0,sn),ax0:.3-.3*c,ax1:.3+.3*c,ae0:1,ae1:1,az0:.22,az1:.22});
  if(k==='carry'){p.ax0=p.ax1=.05;p.ae0=p.ae1=.22;p.az0=p.az1=.3;p.lean=.16}
  if(k==='carryF'){p.ax0=.95;p.ae0=.85;p.az0=.02}return p}
 if(k==='hop'){const fl=Math.abs(sin(PI*s.n*u));return PZ({up:.27*fl,lean:.2,lh0:.34-.2*fl,lh1:.34-.2*fl,lk0:.62-.35*fl,lk1:.62-.35*fl,ax0:.35+.25*fl,ax1:.35+.25*fl,ae0:1.1,ae1:1.1,az0:.26,az1:.26})}
 if(k==='lad'){const c=sin(t*6.2);return PZ({lean:.14,hp:.38,ax0:1.45+.2*c,ax1:1.45-.2*c,ae0:.45,ae1:.45,az0:-.04,az1:-.04,lh0:.5+.28*c,lk0:.85+.4*c,lh1:.5-.28*c,lk1:.85-.4*c})}
 if(k==='drop'){const b=sin(PI*u);return PZ({up:.2*b,lean:.12,hp:.3,ax0:1.3,ax1:1.3,ae0:.4+.3*b,ae1:.4+.3*b,az0:-.04,az1:-.04,lk0:.4+.3*b,lk1:.4+.3*b,lh0:.2+.15*b,lh1:.2+.15*b})}
 if(k==='hold')return PZ({lean:.1,hp:.45,hy:.25*sin(t*2.2),ax0:1.25,ax1:1.25,ae0:.45,ae1:.45,az0:-.04,az1:-.04});
 if(k==='step'){const b=ss(0,.45,u)*(1-ss(.72,.98,u));return PZ({lean:.16,hp:.5,ax0:lerp(1.25,.3,ss(.6,1,u)),ae0:.5,az0:-.04,ax1:.2,az1:.2+.45*b,ae1:.5,lh1:.14-.5*b,lk1:.28+.45*b,lk0:.28+.35*b,lh0:.14+.2*b,up:.02})}
 if(k==='idle'){const bob=s.bob?Math.abs(sin(t*5.2))*(1-ss(.6,1,u)):0;return PZ({up:.11*bob,hy:(s.look||0)*sin(t*1.5),lean:.1+.015*sin(t*1.3),ae0:.45,ae1:.45,lk0:.28+.25*bob,lk1:.28+.25*bob,lh0:.14+.12*bob,lh1:.14+.12*bob,ax0:.12+.2*bob,ax1:.12+.2*bob})}
 if(k==='photo'){const cl=s.click?Math.max(0,1-Math.abs(lt-s.click)/.25):0;return PZ({lean:.13+.03*cl,hp:.1,roll:.02*sin(t*1.7),ax0:.62,ax1:.62,ae0:1.5,ae1:1.5,az0:-.22,az1:-.22})}
 if(k==='pose')return PZ({lean:.08,hy:.06*sin(t*.9),roll:.015*sin(t*1.1),ax1:.42,ae1:1.05,az1:.14,ax0:.06,ae0:.3,az0:.22,lh0:.2,lh1:.08});
 if(k==='plant'){const pu=Math.pow(Math.max(0,sin(t*5.4)),2)*(1-ss(.62,.75,u)),un=ss(.68,.82,u)*(1-ss(.94,1,u));return PZ({lean:.26+.1*pu,hp:.28-.4*un,ax0:1.15-.25*pu,ae0:.6+.2*pu,az0:-.1,ax1:lerp(1.15-.25*pu,1.9,un),ae1:lerp(.6+.2*pu,.3,un),az1:lerp(-.1,.35,un),lh0:.34+.2*pu,lk0:.6+.35*pu,lh1:.34+.2*pu,lk1:.6+.35*pu})}
 if(k==='salute'){const a=ss(0,.22,u)*(1-ss(.86,1,u));return PZ({lean:.05,hp:-.06,ax0:lerp(.12,1.9,a),ae0:lerp(.4,2,a),az0:lerp(.2,.14,a),lh0:.1,lk0:.2,lh1:.1,lk1:.2})}
 if(k==='scoop'){const a=ss(0,.14,u)*(1-ss(.88,1,u)),c=sin(t*3.4);return PZ({lean:.1+.6*a,hp:.35*a,lh0:.14+.66*a,lk0:.28+1.02*a,lh1:.14+.66*a,lk1:.28+1.02*a,ax0:lerp(.3,-.1+.16*c,a),ae0:lerp(.5,.1,a),az0:.08,ax1:.25,ae1:.9,az1:.25})}
 if(k==='pick'||k==='deploy'){const a=k==='pick'?Math.pow(sin(PI*u),.7):ss(0,.22,u)*(1-ss(.8,1,u));return PZ({lean:.1+.72*a,hp:.3*a,lh0:.14+.86*a,lk0:.28+1.42*a,lh1:.14+.86*a,lk1:.28+1.42*a,ax0:.12+.5*a,ax1:.12+.5*a,ae0:.3,ae1:.3,az0:.3,az1:.3})}
 if(k==='joy'){const sn=sin(PI*s.n*u),fl=Math.abs(sn),cr=Math.pow(1-fl,6);return PZ({up:.55*fl,lean:.02+.2*cr,ax0:2.7-.9*cr,ax1:2.7-.9*cr,az0:.45+.12*sin(t*11),az1:.45-.12*sin(t*11),ae0:.25,ae1:.25,lh0:.14+.3*fl+.4*cr,lh1:.14+.3*fl+.4*cr,lk0:.28+.6*fl+.75*cr,lk1:.28+.6*fl+.75*cr,hp:-.15})}
 if(k==='wave'){const w=sin(t*5.6);return PZ({up:.03*Math.abs(sin(t*2.8)),ax1:2.55,az1:.4+.3*w,ae1:.4+.25*sin(t*5.6+1),hp:-.05,ax0:.15,ae0:.5})}
 return PZ({})}
const _sp={x:0,y:0,z:0},lerpA=(a,b,t)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return a+d*t};
function segXY(s,u,o){const a=s.a,b=s.b||a;if(s.c){const c=s.c,v=1-u;o.x=v*v*a[0]+2*v*u*c[0]+u*u*b[0];o.z=v*v*a[2]+2*v*u*c[2]+u*u*b[2]}else{o.x=lerp(a[0],b[0],u);o.z=lerp(a[2],b[2],u)}o.y=lerp(a[1],b[1],u);return o}
function segH(s,u){if(s.r!==undefined)return s.r;const p=segXY(s,Math.max(0,u-.03),{}),q=segXY(s,Math.min(1,u+.03),{});return Math.atan2(q.x-p.x,q.z-p.z)}
const ease=(s,u)=>s.k==='step'?ss(.3,.95,u):MOVE[s.k]?u+(ss(0,1,u)-u)*.35:u;
function kick(x,y,z,n,sp=1){for(let i=0;i<n*QK()+1;i++){const a=R(0,6.28),v=R(.5,2.2)*sp;smoke.emit(x+Math.cos(a)*.12,y+.04,z+Math.sin(a)*.12,Math.cos(a)*v,R(.5,1.9)*sp,Math.sin(a)*v,R(.7,1.3),.12,.42,[.62,.6,.57],[.5,.48,.46],.5,0,1.62)}}
function animAstro(g,P,lt,dt){if(lt<P[0].t0){g.visible=false;return null}g.visible=true;let i=0;for(let k=0;k<P.length;k++)if(lt>=P[k].t0)i=k;
 const s=P[i],d=s.t1-s.t0,t=lt-s.t0,u=clamp(t/d,0,1),o=segXY(s,ease(s,u),_sp),p=clipPose(s,lt);let h=segH(s,ease(s,u));
 if(i>0){const q=P[i-1];h=lerpA(segH(q,1),h,ss(0,s.tr||.5,t));if(t<BL){const p0=clipPose(q,q.t1),w=ss(0,BL,t);for(const k of PK)p[k]=lerp(p0[k],p[k],w)}}
 g.position.set(o.x,o.y,o.z);g.rotation.y=h;setPose(g,p);
 if(dt>0){const n=s.n||0,u0=clamp((t-dt)/d,0,1);
  if(n&&(MOVE[s.k]||s.k==='joy')&&Math.floor(n*u+1e-6)>Math.floor(n*u0+1e-6))kick(o.x,o.y,o.z,s.k==='joy'?18:11,s.k==='joy'?1.3:1);
  if(s.k==='step'&&u>=.8&&u0<.8)kick(s.b[0],0,s.b[2],26,1.2);
  if(s.k==='scoop'&&u>.14&&u<.88&&Math.floor(t*3.4/6.283+.25)>Math.floor((t-dt)*3.4/6.283+.25))kick(o.x+Math.sin(h)*1.05,0,o.z+Math.cos(h)*1.05,9,.8)}
 return g.position}
function stepsOf(P,off,out){for(const s of P){const d=s.t1-s.t0,n=s.n||0;
 if(MOVE[s.k]||s.k==='joy')for(let j=1;j<=n;j++){const u=j/n,ue=ease(s,u),o=segXY(s,ue,{}),h=segH(s,ue),both=s.k==='hop'||s.k==='joy';for(const sd of both?[-1,1]:[j%2?1:-1])out.push([o.x+Math.cos(h)*.13*sd,o.z-Math.sin(h)*.13*sd,h,off+s.t0+u*d])}
 else if(s.k==='step'){const b=s.b,h=s.r;out.push([b[0]+Math.cos(h)*.13,b[2]-Math.sin(h)*.13,h,off+s.t0+.8*d],[b[0]-Math.cos(h)*.13,b[2]+Math.sin(h)*.13,h,off+s.t1])}
 else if(s.k!=='lad'&&s.k!=='drop'&&s.k!=='hold'&&s.a[1]===0){const h=segH(s,1);for(const sd of[-1,1])out.push([s.a[0]+Math.cos(h)*.13*sd,s.a[2]-Math.sin(h)*.13*sd,h+sd*.12,off+s.t0+.3])}}}

// ---------- choreography on the Moon ----------
const hd=(a,b)=>Math.atan2(b[0]-a[0],b[2]-a[2]);
const LADA=[0,2.85,2.66],LADB=[0,.72,4.1],PADP=[0,.17,4.32],ST1=[.1,0,5.4],ST1B=[-.75,0,6.15],ST2=[-.3,0,5.35],CC=[3.6,0,8.6],QQ=[1,0,6.3];
const FLG=[7.5,-.2,12.5],P1=[7,0,12.62],LS=[6,0,13.4],SS=[1.7,0,12.7],L2=[5,0,14.3],R1=[10.9,0,12.7],PKP=[12,0,13.9],E0=[10.6,0,16.6],R2=[10.8,0,14.6];
const PLA=[
 [{k:'lad',t0:0,t1:3.4,a:LADA,b:LADB,r:Math.PI},{k:'drop',t0:3.4,t1:4.2,a:LADB,b:PADP,r:Math.PI},{k:'hold',t0:4.2,t1:5.2,a:PADP,r:Math.PI},{k:'step',t0:5.2,t1:6.6,a:PADP,b:ST1,r:Math.PI},
  {k:'hop',t0:6.6,t1:7.4,a:ST1,b:ST1B,n:1,r:2.6},{k:'idle',t0:7.4,t1:8,a:ST1B,r:1,look:.5,tr:.6},{k:'lope',t0:8,t1:10.3,a:ST1B,b:CC,n:5},{k:'idle',t0:10.3,t1:11.2,a:CC,r:hd(CC,QQ),tr:.8},{k:'photo',t0:11.2,t1:99,a:CC,r:hd(CC,QQ),click:13.1}],
 [{k:'lad',t0:5.6,t1:8.6,a:LADA,b:LADB,r:Math.PI},{k:'drop',t0:8.6,t1:9.3,a:LADB,b:PADP,r:Math.PI},{k:'step',t0:9.3,t1:10.2,a:PADP,b:ST2,r:Math.PI},{k:'hop',t0:10.2,t1:11.7,a:ST2,b:QQ,n:3,tr:.6},{k:'pose',t0:11.7,t1:99,a:QQ,r:hd(QQ,CC)}]];
const PLB=[
 [{k:'carryF',t0:0,t1:3.4,a:CC,b:P1,n:6},{k:'plant',t0:3.4,t1:6,a:P1,r:hd(P1,FLG)},{k:'hop',t0:6,t1:7,a:P1,b:LS,n:2,r:1.4},{k:'idle',t0:7,t1:8,a:LS,r:1.25},{k:'salute',t0:8,t1:10.2,a:LS,r:1.25},
  {k:'lope',t0:10.2,t1:12.3,a:LS,b:SS,n:4},{k:'scoop',t0:12.3,t1:15.3,a:SS,r:1.45,tr:.7},{k:'lope',t0:15.3,t1:17.5,a:SS,b:L2,n:3},{k:'idle',t0:17.5,t1:18.5,a:L2,r:.12,tr:.7},{k:'joy',t0:18.5,t1:20.6,a:L2,r:.12,n:2},{k:'wave',t0:20.6,t1:99,a:L2,r:.12}],
 [{k:'pose',t0:0,t1:.5,a:QQ,r:hd(QQ,CC)},{k:'lope',t0:.5,t1:4.6,a:QQ,b:R1,n:8},{k:'idle',t0:4.6,t1:8,a:R1,r:hd(R1,FLG),look:.25,tr:.7},{k:'salute',t0:8,t1:10.2,a:R1,r:-1.25,tr:.6},
  {k:'hop',t0:10.2,t1:11,a:R1,b:PKP,n:2},{k:'pick',t0:11,t1:12.2,a:PKP,r:.9},{k:'carry',t0:12.2,t1:14.6,a:PKP,b:E0,n:4},{k:'deploy',t0:14.6,t1:17,a:E0,r:.5,tr:.7},
  {k:'hop',t0:17,t1:18.3,a:E0,b:R2,n:2},{k:'idle',t0:18.3,t1:18.8,a:R2,r:-.12,tr:.5},{k:'joy',t0:18.8,t1:20.8,a:R2,r:-.12,n:2},{k:'wave',t0:20.8,t1:99,a:R2,r:-.12}]];
const TB=100; // bootprints of the second stage are stamped after those of the first
function buildMoonProps(s){
 const foil=foilM(),wm=mat(0xe8e8e4,{roughness:.6,metalness:.2}),dk=mat(0x24262c,{roughness:.6}),sol=mat(0x1a2b78,{metalness:.85,roughness:.25,envMapIntensity:1.4}),metal=mat(0xc9ccd2,{metalness:.9,roughness:.3});
 W.A1=makeAstro('Camelia',0xff5fa2);W.A2=makeAstro('Alicia',0x2fc8b8);s.add(W.A1,W.A2);
 // long-handled scoop in Camelia's right hand
 const tl=W.tool=new T.Group();tl.add(at(cyl(.012,.012,1.05,metal,0,6),0,-.57,0),box(.1,.13,.07,metal,0,-1.14,.02));W.A1.arms[0].hand.add(tl);shadowAll(tl);tl.visible=false;
 // class flag (pole, telescopic rod, cloth)
 const f=W.flag=new T.Group();f.position.set(...FLG);s.add(f);const pm=mat(0xdedede,{metalness:.9,roughness:.3});f.add(cyl(.03,.03,3.1,pm,0,8));const rod=W.rod=cyl(.022,.022,2.45,pm,0,8);rod.rotation.z=-Math.PI/2;rod.position.set(1.22,2.95,0);f.add(rod);
 const ft=ctex(1200,750,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#2752e0');gr.addColorStop(1,'#1a2f9a');c.fillStyle=gr;c.fillRect(0,0,w,h);c.strokeStyle='#f5c542';c.lineWidth=26;c.strokeRect(30,30,w-60,h-60);
  c.fillStyle='#f5c542';const star=(x,y,r)=>{c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.fill()};for(const[x,y,r]of[[130,130,40],[1070,130,40],[130,620,30],[1070,620,30],[220,90,18],[980,90,18]])star(x,y,r);
  c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';fit(c,'CM1B',900,330);c.fillText('CM1B',w/2,h*.43);c.fillStyle='#f5c542';fit(c,'École St Louis Ste Thérèse',1000,92,600);c.fillText('École St Louis Ste Thérèse',w/2,h*.79)});
 const cg=new T.PlaneGeometry(2.4,1.5,16,8);const cp=cg.attributes.position;for(let i=0;i<cp.count;i++){const x=cp.getX(i);cp.setZ(i,Math.sin(x*4.2)*.05+Math.sin(x*9+cp.getY(i)*3)*.02)}cg.computeVertexNormals();
 W.cloth=new T.Mesh(cg,new T.MeshStandardMaterial({map:ft,side:T.DoubleSide,roughness:.8,envMapIntensity:.4}));W.cloth.position.set(1.22,2.2,0);f.add(W.cloth);shadowAll(f);
 // two science packages carried like suitcases
 W.pkg=[0,1].map(i=>{const p=new T.Group();p.add(box(.56,.46,.26,i?wm:foil,0,.23,0),box(.5,.05,.2,dk,0,.485,0),box(.2,.03,.03,dk,0,.59,0));for(const x of[-.1,.1])p.add(box(.02,.09,.02,dk,x,.55,0));s.add(p);shadowAll(p);return p});
 // seismometer with its two solar panels
 const ps=W.psep=new T.Group();ps.position.set(11.3,0,17);ps.rotation.y=.35;ps.add(box(.62,.3,.5,foil,0,.2,0),box(.66,.04,.54,wm,0,.37,0));
 W.pan=[-1,1].map(sd=>{const h=new T.Group();h.position.set(sd*.33,.39,0);h.add(box(.95,.025,.56,sol,sd*.48,0,0),box(.97,.02,.58,wm,sd*.48,-.022,0));ps.add(h);return h});
 ps.add(at(cyl(.012,.012,.7,wm,0,6),.2,.74,-.15));{const d=cyl(.12,.02,.06,wm,0,14);d.position.set(.2,1.1,-.15);d.rotation.x=-.7;ps.add(d)}s.add(ps);shadowAll(ps);
 // laser reflector: a tilted tray of little mirrors
 const lr=W.lrrr=new T.Group();lr.position.set(10.35,0,17.45);lr.rotation.y=.45;lr.add(box(.52,.04,.52,wm,0,.04,0));for(const x of[-.22,.22])lr.add(strut(V(x,.05,.18),V(x,.42,-.2),.015,wm),strut(V(x,.05,-.2),V(x,.42,-.2),.015,wm));
 const arr=box(.5,.05,.5,mat(0xffffff,{map:ctex(256,256,(c,w)=>{c.fillStyle='#c9ccd2';c.fillRect(0,0,w,w);for(let i=0;i<10;i++)for(let j=0;j<10;j++){const X=i*25.6+12.8,Y=j*25.6+12.8,gr=c.createRadialGradient(X-3,Y-3,1,X,Y,10);gr.addColorStop(0,'#bfe6ff');gr.addColorStop(.55,'#2a5aa8');gr.addColorStop(1,'#0c1424');c.fillStyle=gr;c.beginPath();c.arc(X,Y,10,0,7);c.fill()}}),metalness:.85,roughness:.18,envMapIntensity:1.8}),0,.26,0);arr.rotation.x=-.5;lr.add(arr);s.add(lr);shadowAll(lr);
 // sample box with a few rocks
 const rb=W.rbox=new T.Group();rb.position.set(SS[0]+1.55,0,SS[2]+.6);rb.rotation.y=.3;rb.add(box(.5,.03,.3,metal,0,.015,0));for(const[x,z,w,d]of[[0,.15,.5,.02],[0,-.15,.5,.02],[.25,0,.02,.3],[-.25,0,.02,.3]])rb.add(box(w,.22,d,metal,x,.11,z));
 seed=41;const rk=mat(0x6f6b66,{roughness:1,flatShading:true});for(let i=0;i<5;i++){const m=new T.Mesh(new T.IcosahedronGeometry(.05+rnd()*.035,0),rk);m.position.set((rnd()-.5)*.36,.07+rnd()*.05,(rnd()-.5)*.18);m.rotation.set(rnd()*3,rnd()*3,0);rb.add(m)}s.add(rb);shadowAll(rb);
 // bootprints with treads, revealed in order
 const pr=[];stepsOf(PLA[0],0,pr);stepsOf(PLA[1],0,pr);stepsOf(PLB[0],TB,pr);stepsOf(PLB[1],TB,pr);pr.sort((a,b)=>a[3]-b[3]);W.printT=pr.map(p=>p[3]);
 const pg=new T.PlaneGeometry(.17,.36);pg.rotateX(-Math.PI/2);
 const ptx=ctex(64,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(16,15,14,.82)';c.beginPath();c.moveTo(14,6);c.arcTo(w-6,6,w-6,h-6,20);c.arcTo(w-6,h-6,6,h-6,22);c.arcTo(6,h-6,6,6,22);c.arcTo(6,6,w-6,6,20);c.fill();c.fillStyle='rgba(150,145,138,.55)';for(let y=16;y<h-12;y+=11)c.fillRect(13,y,w-26,4)});
 W.prints=new T.InstancedMesh(pg,new T.MeshBasicMaterial({map:ptx,transparent:true,depthWrite:false,opacity:.8}),pr.length);const m4=new T.Matrix4(),qq=new T.Quaternion(),e=new T.Euler();
 pr.forEach((p,i)=>{e.set(0,p[2],0);qq.setFromEuler(e);m4.compose(V(p[0],.014+i*1e-5,p[1]),qq,V(1,1,1));W.prints.setMatrixAt(i,m4)});W.prints.frustumCulled=false;W.prints.renderOrder=2;s.add(W.prints)}
function showPrints(T_){let n=0;const a=W.printT;while(n<a.length&&a[n]<=T_)n++;W.prints.count=n;W.prints.visible=n>0}
const _h=V();
// state of the landing site: 0 before the moonwalk, 1 first steps, 2 at work (animated), 3 everything left behind
function moonSite(st){W.flag.visible=st>=2;W.flag.quaternion.identity();W.flag.position.set(...FLG);W.cloth.scale.x=1;W.cloth.position.x=1.24;W.rod.scale.y=1;W.rod.position.x=1.22;
 W.pkg[0].visible=W.pkg[1].visible=st===2;W.psep.visible=W.lrrr.visible=W.rbox.visible=st===3;for(const h of W.pan)h.rotation.z=0;W.tool.visible=false;
 W.A1.visible=W.A2.visible=st===1||st===2;W.A1.lbl.visible=W.A2.lbl.visible=true;W.A2.visor.material=W.A2.visM;showPrints(st<1?-1:st===1?0:st===2?TB:1e9)}
