const T=THREE,$=id=>document.getElementById(id);
T.ColorManagement.legacyMode=false;
const clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let seed=7;const rnd=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const R=(a,b)=>a+(b-a)*Math.random();
const tick=()=>new Promise(r=>setTimeout(r,0));
const FONT='Fredoka,"Trebuchet MS",sans-serif';
const C=(h,k=1)=>new T.Color(h).multiplyScalar(k);

// ---------- noise & canvas helpers ----------
function h3(x,y,z){let h=(Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(z,1440662683))|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z);let a=x-X,b=y-Y,c=z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
 return lerp(lerp(lerp(h3(X,Y,Z),h3(X+1,Y,Z),a),lerp(h3(X,Y+1,Z),h3(X+1,Y+1,Z),a),b),lerp(lerp(h3(X,Y,Z+1),h3(X+1,Y,Z+1),a),lerp(h3(X,Y+1,Z+1),h3(X+1,Y+1,Z+1),a),b),c)}
function fbm(x,y,z,o){let s=0,a=.5,f=1,n=0;for(let i=0;i<o;i++){s+=a*vn(x*f,y*f,z*f);n+=a;f*=2.03;a*=.5}return s/n}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function ctex(w,h,draw,lin){const c=canvas(w,h);draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;if(!lin)t.encoding=T.sRGBEncoding;return t}
function pixTex(w,h,fn){const c=canvas(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++)fn(i/w,j/h,d,(j*w+i)*4);g.putImageData(im,0,0);return c}
function normalFrom(cv,str){const w=cv.width,h=cv.height,s=cv.getContext('2d').getImageData(0,0,w,h).data,o=canvas(w,h),g=o.getContext('2d'),im=g.createImageData(w,h),d=im.data;
 const H=(x,y)=>s[(((y+h)%h)*w+((x+w)%w))*4]/255;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x+1,y)-H(x-1,y))*str,dy=(H(x,y+1)-H(x,y-1))*str,l=1/Math.hypot(dx,dy,1),k=(y*w+x)*4;d[k]=(-dx*l*.5+.5)*255;d[k+1]=(dy*l*.5+.5)*255;d[k+2]=(l*.5+.5)*255;d[k+3]=255}
 g.putImageData(im,0,0);const t=new T.CanvasTexture(o);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const fit=(g,txt,max,size,weight=700)=>{g.font=`${weight} ${size}px ${FONT}`;const w=g.measureText(txt).width;if(w>max){size*=max/w;g.font=`${weight} ${size}px ${FONT}`}return size};
const GLN=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p*=2.03;a*=.5;}return s;}`;
const LDV='#include <common>\n#include <logdepthbuf_pars_vertex>\n',LDV2='\n#include <logdepthbuf_vertex>\n',LDF='#include <common>\n#include <logdepthbuf_pars_fragment>\n',LDF2='\n#include <logdepthbuf_fragment>\n',OUT='\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n';
function smat(o){const m=new T.ShaderMaterial(o);m.extensions.fragDepth=true;return m}

// ---------- renderer, quality, post-processing ----------
const ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,logarithmicDepthBuffer:true,powerPreference:'high-performance'});
ren.outputEncoding=T.sRGBEncoding;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
const HDR=ren.capabilities.isWebGL2&&ren.extensions.has('EXT_color_buffer_float');
const QS=[{pr:Math.min(devicePixelRatio||1,1.5),post:1,msaa:4,sh:2048,pk:1},{pr:1,post:1,msaa:2,sh:1024,pk:.7},{pr:.8,post:0,sh:1024,pk:.5},{pr:.6,post:0,sh:0,pk:.3}];
let q=0,EXPO=1,BLOOM=.85,FLARE=0,flK=0;
const QK=()=>QS[q].pk;
const scene=new T.Scene();scene.background=new T.Color(0);scene.fog=new T.Fog(0x9fd3ff,1e9,2e9);
const cam=new T.PerspectiveCamera(50,1,.1,300000);
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;scene.add(sun,sun.target);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;
const amb=new T.AmbientLight(0xffffff,.05),hemi=new T.HemisphereLight(0xbfe3ff,0x4a5a30,0),glowL=new T.PointLight(0xffa860,0,60,1.6);scene.add(amb,hemi,glowL);
function light(dir,si,ai,hi=0,col=0xffffff,size=34,focus){const c=sun.shadow.camera;if(c.right!==size){c.left=c.bottom=-size;c.right=c.top=size;c.near=1;c.far=size*10;c.updateProjectionMatrix()}
 const f=focus||V();sun.position.copy(dir).normalize().multiplyScalar(size*5).add(f);sun.target.position.copy(f);sun.intensity=si;sun.color.set(col);amb.intensity=ai;hemi.intensity=hi;U.sun.value.copy(dir).normalize()}
const U={sun:{value:V(0,1,0)},time:{value:0}};
const P={};
{const fs=(f,u,o)=>new T.ShaderMaterial(Object.assign({uniforms:u,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vUv;uniform sampler2D t;uniform vec2 px;'+f,depthTest:false,depthWrite:false,toneMapped:false},o));
 const box='vec3 bx(){return (texture2D(t,vUv+px*vec2(-1,-1)).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb+texture2D(t,vUv+px*vec2(1,1)).rgb)*.25;}';
 const u=()=>({t:{value:null},px:{value:new T.Vector2()}});
 P.pre=fs(box+'uniform float th;void main(){vec3 c=min(bx(),vec3(24.));float b=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*max(0.,b-th)/max(b,1e-4),1.);}',Object.assign(u(),{th:{value:1.9}}));
 P.down=fs(box+'void main(){gl_FragColor=vec4(bx(),1.);}',u());
 P.up=fs('void main(){vec3 c=texture2D(t,vUv).rgb*4.;c+=(texture2D(t,vUv+px*vec2(1,0)).rgb+texture2D(t,vUv+px*vec2(-1,0)).rgb+texture2D(t,vUv+px*vec2(0,1)).rgb+texture2D(t,vUv+px*vec2(0,-1)).rgb)*2.;c+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb;gl_FragColor=vec4(c/16.*.82,1.);}',u(),{blending:T.AdditiveBlending,transparent:true});
 P.fin=fs(`uniform sampler2D b;uniform float bs,ex,tm,asp;uniform vec3 fl;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+tm)*43758.5453);}
vec3 gh(vec2 uv,vec2 s,vec2 ax,float k,float r,vec3 col){vec2 g=(uv-(s+ax*k))*vec2(asp,1.);return col*smoothstep(r,r*.5,length(g));}
vec3 flare(vec2 uv){vec2 s=fl.xy,d=(uv-s)*vec2(asp,1.),ax=vec2(.5)-s;vec3 c=vec3(1.,.82,.6)*exp(-abs(d.y)*70.)*exp(-abs(d.x)*1.8)*.5+vec3(1.,.9,.75)*.1/(1.+dot(d,d)*40.);
c+=gh(uv,s,ax,.45,.03,vec3(.08,.2,.38))+gh(uv,s,ax,.78,.055,vec3(.12,.26,.1))+gh(uv,s,ax,1.3,.1,vec3(.17,.09,.04))+gh(uv,s,ax,1.65,.045,vec3(.12,.1,.3));
vec2 g=(uv-(s+ax*2.1))*vec2(asp,1.);float l=length(g);c+=vec3(.1,.17,.26)*smoothstep(.2,.17,l)*smoothstep(.12,.17,l);return c*fl.z;}
`+'void main(){vec3 c=texture2D(t,vUv).rgb+texture2D(b,vUv).rgb*bs;if(fl.z>.002)c+=flare(vUv);vec2 d=vUv-.5;c*=1.-dot(d,d)*.6;c*=ex;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy)-.5)/170.;gl_FragColor=vec4(c,1.);}',Object.assign(u(),{b:{value:null},bs:{value:1},ex:{value:1},tm:{value:0},asp:{value:1.78},fl:{value:new T.Vector3()}}));
 P.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);P.quad=new T.Mesh(new T.PlaneGeometry(2,2),P.fin);P.quad.frustumCulled=false;P.scene=new T.Scene();P.scene.add(P.quad)}
let postOn=false,uS=1;
function sizePost(){if(P.rt){P.rt.dispose();P.b.forEach(b=>b.dispose())}P.rt=null;P.b=[];if(!postOn)return;const w=ren.domElement.width,h=ren.domElement.height;
 P.rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:QS[q].msaa});let bw=w>>1,bh=h>>1;for(let i=0;i<5;i++){P.b.push(new T.WebGLRenderTarget(Math.max(2,bw),Math.max(2,bh),{type:T.HalfFloatType,depthBuffer:false}));bw>>=1;bh>>=1}}
function resize(){const Q=QS[q];ren.setPixelRatio(Q.pr);ren.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();sizePost();if(W.stars)W.stars.material.uniforms.pr.value=Math.max(1,ren.domElement.height/900)}
function setQ(n){q=n;const Q=QS[q];postOn=!!(Q.post&&HDR);ren.toneMapping=postOn?T.NoToneMapping:T.ACESFilmicToneMapping;
 if(Q.sh===0)sun.castShadow=false;else if(sun.shadow.mapSize.x!==Q.sh){sun.shadow.mapSize.set(Q.sh,Q.sh);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}resize()}
function pass(m,rt){P.quad.material=m;ren.setRenderTarget(rt);ren.render(P.scene,P.cam)}
function render(){if(!postOn){ren.toneMappingExposure=EXPO;ren.setRenderTarget(null);ren.render(scene,cam);return}
 ren.setRenderTarget(P.rt);ren.render(scene,cam);const b=P.b,sz=(m,s)=>{m.uniforms.t.value=s.texture;m.uniforms.px.value.set(1/s.width,1/s.height)};
 sz(P.pre,P.rt);pass(P.pre,b[0]);for(let i=1;i<5;i++){sz(P.down,b[i-1]);pass(P.down,b[i])}
 ren.autoClear=false;for(let i=4;i>0;i--){sz(P.up,b[i]);pass(P.up,b[i-1])}ren.autoClear=true;
 const f=P.fin.uniforms;flareU(f);f.t.value=P.rt.texture;f.b.value=b[0].texture;f.bs.value=BLOOM;f.ex.value=EXPO;f.tm.value=U.time.value%10;pass(P.fin,null)}

// lens flare: where the sun is on screen, and whether a planet or the lander hides it
const _f=V(),_o=V();
function flareU(u){let k=0;if(FLARE>0&&W.sunS&&W.sunS.visible&&W.occ){const d=U.sun.value;_f.copy(cam.position).addScaledVector(d,1e5).project(cam);const m=Math.max(Math.abs(_f.x),Math.abs(_f.y));
  if(_f.z<1&&m<1.2){k=FLARE*ss(1.2,.85,m);for(const[g,c,r]of W.occ)if(g.visible){_o.copy(c).sub(cam.position);const tt=_o.dot(d);if(tt>0)k*=ss(r*.96,r*1.08,Math.sqrt(Math.max(0,_o.lengthSq()-tt*tt)))}}}
 flK=k>flK?flK+(k-flK)*.2:k;if(k>0)u.fl.value.set(_f.x*.5+.5,_f.y*.5+.5,flK);else u.fl.value.z=0;u.asp.value=cam.aspect}

// ---------- particles (instanced billboards) ----------
const PSS=[];
class PS{constructor(n,add,map){this.n=n;this.i=0;const f=k=>new Float32Array(n*k);this.p=f(3);this.c=f(4);this.s=f(2);this.v=f(3);this.age=f(1).fill(1);this.life=f(1).fill(1);this.d=f(11);
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));g.setIndex([0,1,2,0,2,3]);
 this.ap=new T.InstancedBufferAttribute(this.p,3);this.ac=new T.InstancedBufferAttribute(this.c,4);this.as=new T.InstancedBufferAttribute(this.s,2);
 for(const a of[this.ap,this.ac,this.as])a.setUsage(T.DynamicDrawUsage);g.setAttribute('off',this.ap);g.setAttribute('cl',this.ac);g.setAttribute('sr',this.as);g.instanceCount=n;
 this.m=smat({uniforms:{map:{value:map}},transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,
  vertexShader:LDV+'attribute vec3 off;attribute vec4 cl;attribute vec2 sr;varying vec4 vC;varying vec2 vU;void main(){vC=cl;vU=position.xy+.5;float c=cos(sr.y),s=sin(sr.y);vec2 p=mat2(c,s,-s,c)*position.xy*sr.x;vec4 mv=viewMatrix*vec4(off,1.);mv.xy+=p;gl_Position=projectionMatrix*mv;'+LDV2+'}',
  fragmentShader:LDF+'uniform sampler2D map;varying vec4 vC;varying vec2 vU;void main(){'+LDF2+'vec4 t=texture2D(map,vU);gl_FragColor=vec4(vC.rgb*t.rgb,vC.a*t.a);'+OUT+'}'});
 this.o=new T.Mesh(g,this.m);this.o.frustumCulled=false;this.o.renderOrder=add?6:5;scene.add(this.o);PSS.push(this)}
 emit(x,y,z,vx,vy,vz,life,s0,s1,c0,c1,a0,drag=0,grav=0){const i=this.i;this.i=(i+1)%this.n;const p=this.p,v=this.v,d=this.d;
  p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z;v[i*3]=vx;v[i*3+1]=vy;v[i*3+2]=vz;this.age[i]=0;this.life[i]=life;this.s[i*2+1]=Math.random()*6.28;
  const k=i*11;d[k]=c0[0];d[k+1]=c0[1];d[k+2]=c0[2];d[k+3]=c1[0];d[k+4]=c1[1];d[k+5]=c1[2];d[k+6]=a0;d[k+7]=s0;d[k+8]=s1;d[k+9]=drag;d[k+10]=grav}
 update(dt){const{p,v,c,s,d,age,life}=this;for(let i=0;i<this.n;i++){if(age[i]>=1){if(s[i*2]!==0){c[i*4+3]=0;s[i*2]=0}continue}
  age[i]+=dt/life[i];const a=Math.min(age[i],1),k=i*11,dr=Math.max(0,1-d[k+9]*dt);
  v[i*3]*=dr;v[i*3+1]=v[i*3+1]*dr-d[k+10]*dt;v[i*3+2]*=dr;p[i*3]+=v[i*3]*dt;p[i*3+1]+=v[i*3+1]*dt;p[i*3+2]+=v[i*3+2]*dt;
  c[i*4]=lerp(d[k],d[k+3],a);c[i*4+1]=lerp(d[k+1],d[k+4],a);c[i*4+2]=lerp(d[k+2],d[k+5],a);c[i*4+3]=a>=1?0:d[k+6]*Math.min(1,a*7)*Math.pow(1-a,1.4);s[i*2]=a>=1?0:lerp(d[k+7],d[k+8],a)}
  this.ap.needsUpdate=this.ac.needsUpdate=this.as.needsUpdate=true}
 clear(){this.age.fill(1);this.c.fill(0);this.s.fill(0);this.ac.needsUpdate=this.as.needsUpdate=true}}

// ---------- shared textures & small builders ----------
const W={},TX={};
const glowTex=ctex(128,128,(g,w)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.2,'rgba(255,255,255,.6)');r.addColorStop(.5,'rgba(255,255,255,.15)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,w,w)});
const puffTex=new T.CanvasTexture(pixTex(128,128,(u,v,d,k)=>{const x=u*2-1,y=v*2-1,r=Math.hypot(x,y),n=fbm(u*5,v*5,3.3,4),a=clamp((1-r)*1.6-.25+(n-.5)*1.1,0,1),sh=clamp(.78+(n-.5)*.5-y*.14,0,1)*255;d[k]=d[k+1]=d[k+2]=sh;d[k+3]=a*a*(3-2*a)*255}));
const fire=new PS(2600,true,glowTex),smoke=new PS(3000,false,puffTex);
const FW=[2.6,1.9,.8],FO=[1.8,.35,.04],SG=[1,.99,.97],SG2=[.6,.59,.58];
function glow(col,size,k=1){const s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:C(col,k),blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));s.scale.set(size,size,1);return s}
function label(txt,border='#ff8a3d'){const c=canvas(8,8),g=c.getContext('2d');g.font=`600 72px ${FONT}`;const w=Math.ceil(g.measureText(txt).width)+64;c.width=w;c.height=116;
 g.font=`600 72px ${FONT}`;g.fillStyle='rgba(7,11,30,.85)';g.strokeStyle=border;g.lineWidth=7;const r=50;g.beginPath();g.moveTo(r,4);g.arcTo(w-4,4,w-4,112,r);g.arcTo(w-4,112,4,112,r);g.arcTo(4,112,4,4,r);g.arcTo(4,4,w-4,4,r);g.fill();g.stroke();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,w/2,62);
 const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true,fog:false}));s.renderOrder=20;s.userData.a=w/116;return s}
const setH=(s,h)=>s.scale.set(h*s.userData.a,h,1);
const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.55,metalness:.1},o));
function cyl(rt,rb,h,m,y,seg=32,open=false){const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg,1,open),m);o.position.y=y+h/2;return o}
function box(w,h,d,m,x,y,z){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o}
function ball(r,m,x,y,z){const o=new T.Mesh(new T.SphereGeometry(r,14,10),m);o.position.set(x,y,z);return o}
function strut(a,b,r,m){const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),6),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o}
function bell(r1,r2,h,m){const pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new T.Vector2(lerp(r1,r2,Math.pow(t,.65)),-h*t))}return new T.Mesh(new T.LatheGeometry(pts,24),m)}
const bellM=()=>mat(0x34343a,{metalness:.85,roughness:.35,side:T.DoubleSide});
// animated engine plume: kind 0 = orange (sea level), 1 = blue-white (vacuum)
const PLUMES=[];
function plume(r,len,kind,flare=2.4){const g=new T.CylinderGeometry(r,r*flare,len,24,8,true);g.translate(0,-len/2,0);
 const m=smat({uniforms:{time:U.time,pw:{value:1},c1:{value:kind?C(0xcfe4ff,3.4):new T.Color(4.6,2.3,.55)},c2:{value:kind?C(0x4f7dff,1.2):new T.Color(2.2,.4,.04)},k:{value:new T.Vector2(1.2/r,3/len)}},transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
  vertexShader:LDV+'varying vec3 vN,vV,vP;varying float vL;void main(){vP=position;vL=uv.y;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=mv.xyz;gl_Position=projectionMatrix*mv;'+LDV2+'}',
  fragmentShader:LDF+GLN+'uniform float time,pw;uniform vec3 c1,c2;uniform vec2 k;varying vec3 vN,vV,vP;varying float vL;void main(){'+LDF2+'float n=fb(vec2((vP.x+vP.z*1.3)*k.x,vP.y*k.y*6.+time*14.));float rim=pow(abs(dot(normalize(vN),normalize(vV))),1.6);float a=pow(vL,1.5)*(.45+1.1*n)*rim*pw;gl_FragColor=vec4(mix(c2,c1,pow(vL,3.))*a,1.);'+OUT+'}'});
 const o=new T.Group(),me=new T.Mesh(g,m);o.add(me);const gl=glow(kind?0x9fc0ff:0xffb060,r*8,kind?1.2:2.2);gl.position.y=-r;o.add(gl);o.visible=false;o.userData={m,gl,r};PLUMES.push(o);return o}
function burn(f,pw,k=1){f.visible=pw>.01;if(f.visible){const j=1+Math.sin(U.time.value*47)*.04+Math.random()*.06;f.scale.set(k*j,k*(1+Math.random()*.08),k*j);f.userData.m.uniforms.pw.value=pw;f.userData.gl.material.opacity=Math.min(1,pw)}}
const shadowAll=(o,c=true,r=true)=>o.traverse(m=>{if(m.isMesh&&!m.material.transparent){m.castShadow=c;m.receiveShadow=r}});
const at=(o,x,y,z)=>{o.position.set(x,y,z);return o};

// ---------- mission patch ----------
function drawPatch(S){const c=canvas(S,S),g=c.getContext('2d'),r=S/2;g.translate(r,r);
 g.fillStyle='#f5c542';g.beginPath();g.arc(0,0,r-2,0,7);g.fill();g.fillStyle='#0d1b4c';g.beginPath();g.arc(0,0,r*.9,0,7);g.fill();
 g.save();g.beginPath();g.arc(0,0,r*.66,0,7);g.clip();const gr=g.createRadialGradient(-r*.2,-r*.3,r*.05,0,0,r*.7);gr.addColorStop(0,'#3158d8');gr.addColorStop(1,'#0a1240');g.fillStyle=gr;g.fillRect(-r,-r,S,S);
 seed=5;g.fillStyle='#fff';for(let i=0;i<55;i++){const x=(rnd()-.5)*r*1.3,y=(rnd()-.5)*r*1.3,s=rnd()*r*.012+1;g.globalAlpha=.4+rnd()*.6;g.beginPath();g.arc(x,y,s,0,7);g.fill()}g.globalAlpha=1;
 const mg=g.createRadialGradient(r*.08,r*.2,r*.05,r*.2,r*.32,r*.4);mg.addColorStop(0,'#f2f0ea');mg.addColorStop(1,'#8f8c86');g.fillStyle=mg;g.beginPath();g.arc(r*.2,r*.34,r*.36,0,7);g.fill();
 g.fillStyle='rgba(90,88,84,.45)';for(const[x,y,s]of[[.08,.2,.07],[.3,.28,.05],[.18,.46,.08],[.35,.5,.04],[.02,.38,.04]]){g.beginPath();g.arc(r*x,r*y,r*s,0,7);g.fill()}
 g.fillStyle='#2f86e8';g.beginPath();g.arc(-r*.34,-r*.24,r*.11,0,7);g.fill();g.fillStyle='#4fbf5f';g.beginPath();g.ellipse(-r*.36,-r*.27,r*.05,r*.04,.5,0,7);g.fill();
 g.strokeStyle='#f5c542';g.lineWidth=r*.025;g.setLineDash([r*.05,r*.035]);g.beginPath();g.moveTo(-r*.24,-r*.2);g.quadraticCurveTo(r*.2,-r*.4,r*.32,-r*.02);g.stroke();g.setLineDash([]);
 g.save();g.translate(r*.05,-r*.22);g.rotate(.5);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-r*.13);g.lineTo(r*.045,-r*.03);g.lineTo(r*.045,r*.07);g.lineTo(-r*.045,r*.07);g.lineTo(-r*.045,-r*.03);g.closePath();g.fill();
 g.fillStyle='#ff8a3d';g.beginPath();g.moveTo(-r*.035,r*.07);g.lineTo(0,r*.16);g.lineTo(r*.035,r*.07);g.fill();g.restore();g.restore();
 g.strokeStyle='#f5c542';g.lineWidth=r*.025;g.beginPath();g.arc(0,0,r*.66,0,7);g.stroke();
 const arc=(txt,rad,center,top,size,col,weight)=>{g.font=`${weight} ${size}px ${FONT}`;g.fillStyle=col;g.textAlign='center';g.textBaseline='middle';const tot=g.measureText(txt).width/rad;let acc=0;
  for(const ch of txt){const cw=g.measureText(ch).width;const a=top?center-tot/2+(acc+cw/2)/rad:center+tot/2-(acc+cw/2)/rad;acc+=cw;g.save();g.rotate(top?a+Math.PI/2:a-Math.PI/2);g.fillText(ch,0,top?-rad:rad);g.restore()}};
 arc('APOLLO 11',r*.78,-Math.PI/2,true,S*.095,'#f5c542',700);arc('CAMELIA · ALICIA · OCÉANE',r*.78,Math.PI/2,false,S*.058,'#ffffff',600);
 return c}
