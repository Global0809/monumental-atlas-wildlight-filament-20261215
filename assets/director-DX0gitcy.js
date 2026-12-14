const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./london-district-DvbGjc4T.js","./three.module-D2qigmqQ.js","./rolldown-runtime-DK3Fl9T5.js","./liquid-pass-DTxSTtqz.js","./water-DKT2-Oc0.js","./index-BkTtHKIU.js","./index-Jv7XxPUj.css","./terrestrial-reflection-zATWVJ_q.js","./bodies-BauvtHy6.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,D as a,Dt as o,F as s,G as c,H as l,I as u,L as d,M as f,Mt as p,O as m,Ot as h,P as g,Q as _,R as v,S as y,T as b,Tt as x,U as S,V as C,W as w,X as T,_t as E,at as D,b as O,c as k,ct as A,dt as j,et as M,h as N,i as P,it as F,j as I,k as ee,kt as L,l as R,lt as z,mt as B,nt as V,p as te,pt as ne,s as H,st as re,t as ie,tt as U,u as W,ut as G,v as K,vt as q,wt as J,y as ae}from"./three.module-D2qigmqQ.js";import{a as oe,c as se,d as ce,f as le,i as ue,l as de,m as fe,n as pe,o as me,p as he,r as ge,s as _e,u as ve}from"./index-BkTtHKIU.js";import{a as ye,c as be,d as Y,i as xe,l as X,m as Z,n as Se,o as Ce,p as Q,t as we,u as Te}from"./water-DKT2-Oc0.js";import{n as Ee,t as De}from"./field-DlgZODjf.js";import{i as Oe}from"./earth-B1317DFb.js";import{t as ke}from"./forest-figure-98Vf6Ba0.js";function Ae(e){let t=e?576:320,n=e?56:32,r=new U(1,1,t,n),i=r.attributes.position,a=r.attributes.uv,o=e=>new L(1.426*Math.cos(e),1.356*Math.sin(e),.195*Math.sin(2*e+.52)+.06*Math.sin(3*e-.1)),s=new L(0,0,1),c=new L,l=new L;for(let e=0;e<=t;e++){let r=Math.PI*2*e/t,u=o(r),d=o(r+25e-5).sub(o(r-25e-5)).normalize();c.crossVectors(d,s).normalize().applyAxisAngle(d,1.03*Math.sin(r*2-.23)+.63*Math.cos(r+.68)),l.crossVectors(c,d).normalize();let f=.123+.062*Math.sin(2*r+.6)+.021*Math.cos(r-.48),p=e=>Math.sign(e)*Math.abs(e)**.72;for(let r=0;r<=n;r++){let o=r*Math.PI*2/n,s=u.clone().addScaledVector(c,f*p(Math.cos(o))).addScaledVector(l,.072*p(Math.sin(o))),d=r*(t+1)+e;i.setXYZ(d,s.x,s.y,s.z),a.setXY(d,e/t,r/n)}}r.computeVertexNormals();let u=r.attributes.normal;function d(e,t){let n=new L().fromBufferAttribute(u,e).add(new L().fromBufferAttribute(u,t)).normalize();u.setXYZ(e,n.x,n.y,n.z),u.setXYZ(t,n.x,n.y,n.z)}for(let e=0;e<=n;e++)d(e*(t+1),e*(t+1)+t);for(let e=0;e<=t;e++)d(e,n*(t+1)+e);return r.computeBoundingSphere(),r}var je=`
 varying vec3 N,V,L;
 varying vec2 st;
 void main(){
   vec4 v=modelViewMatrix*vec4(position,1.);
   V=-v.xyz;N=normalMatrix*normal;st=uv;L=position;
   gl_Position=projectionMatrix*v;
 }
`,Me=`
 uniform float time,umbra,spread,drive,hasPlate;
 uniform vec3 key;
 uniform sampler2D plate;
 uniform vec2 size;
 uniform sampler2D inlays;
 varying vec3 N,V,L;varying vec2 st;
 float strip(float d,float s){return exp(-d*d/(s*s));}
 float fine(float x,float w){
   return 1.-smoothstep(w*.35,w+fwidth(x),abs(x));
 }
 vec3 boxlight(vec3 r){
    float u=r.x+.42*r.z+.16*sin(time*.34);
    float v=r.y+.31*r.x+.14*cos(time*.17);
    float hl=strip(u+.6,.14)*.33+strip(u+.63,.026)*.96+strip(u+.575,.012)*.76;
    float soft=strip(v-.62,.26)*.19+strip(v-.52,.07)*.74+strip(v-.46,.021)*.63;
    float blue=strip(u-.62,.17)+strip(v+.45,.046)*.5;
    float amber=strip(v+.88,.23)+strip(u-.18,.086)*.61;
    return vec3(.74,1.,.97)*(hl+soft)+vec3(.19,.52,.95)*blue*.89+
       vec3(.99,.76,.49)*amber*.79+vec3(.77,.94,1.25)*pow(max(0.,dot(r,normalize(vec3(-.38,.72,.55)))),96.)*.87;
 }
 void main(){
   vec3 view=normalize(V),n=normalize(N);
   if(dot(n,view)<0.)n=-n;
   vec3 ref=reflect(-view,n);
   float incidence=max(0.,dot(view,n));
   float rim=pow(1.-incidence,2.4);
   float phase=st.x*6.2831853;
   float cut=st.y;
   float shine=.5+.5*sin(phase*2.-time*.31+1.14);
   float warmth=pow(.5+.5*cos(phase*2.+1.8-time*.18),2.);
   float facing=clamp(.5+.5*dot(normalize(L.xy),normalize(key.xy)),0.,1.);
   vec3 cold=vec3(.28,.78,.91),warm=vec3(1.,.65,.35);
   vec3 metal=mix(mix(cold,vec3(.7,.69,.99),shine),warm,.75*warmth+.2*umbra);
   vec3 prismatic=.6+.4*cos(6.283185*(vec3(.03,.31,.6)+
       1.02*incidence+.36*sin(phase*3.-.24*time)+.035*ref.y));
   vec3 box=boxlight(ref);
   vec3 rev=boxlight(reflect(-view,normalize(n+vec3(.09,-.035,.027))));
   vec2 screen=gl_FragCoord.xy/max(size,vec2(1.));
   vec3 ray=refract(-view,n,.667);
   vec2 bend=(ray.xy+view.xy)*.147*vec2(size.y/max(size.x,1.),1.);
   vec3 transmit=vec3(.0);
   if(hasPlate>.5){
     transmit=vec3(texture2D(plate,screen+bend*1.063).r,texture2D(plate,screen+bend).g,texture2D(plate,screen+bend*.935).b);
     transmit+=texture2D(plate,screen-bend*.7).rgb*.18;
   }
   vec3 glass=vec3(.018,.029,.036)+metal*(.012+.043*shine);
   glass+=transmit*vec3(.81,.93,.95)*(.66-.46*rim);
   float bevel=pow(abs(cos(cut*6.2831853)),6.);
   float light=(.42+.58*facing)*(.62+.38*shine);
   glass+=box*(.095+.59*rim+.47*bevel)*light;
   glass+=rev*metal*.13*light;
   glass+=prismatic*(.097+.64*rim)*(.45+box)*light;
   glass+=pow(rim,1.5)*vec3(.57,.79,.92)*(.11+.57*shine)*light;
   float inner=strip(cut-.29,.053)+strip(cut-.82,.044);
   float rails=fine(cut-.177,.0032)+fine(cut-.195,.0019)+fine(cut-.405,.0023)+fine(cut-.912,.0041);
   glass+=metal*(.105*inner+.49*rails)*(.19+.77*shine)*(.49+box);
   // Thirteen engraved marks occupy a single run on the front facet.
   float meter=st.x*${ce.length}.,sector=floor(meter);
   float state=texture2D(inlays,vec2((min(sector,${ce.length-1}.)+.5)/${ce.length}.,.5)).r*255.;
   vec2 marks=vec2((fract(meter)-.5)*5.1,(cut-.28)*4.2);
   float slot=length(vec2(marks.x,max(abs(marks.y)-.051,0.)));
   float pin=fine(slot,.037);
   float lip=fine(slot-.051,.011);
   vec3 diode=mix(vec3(.84,.93,.99),vec3(.34,.9,1.),step(.5,state));
   diode=mix(diode,vec3(.72,1.,.60),step(1.5,state));
   float energy=step(.5,state)*.97+drive*.22+umbra*.2;
   glass=mix(glass,diode*(.038+energy),pin);
   glass+=diode*(lip*.32+exp(-slot*13.)*energy*.45);
   float tick=abs(fract(st.x*312.)-.5);
   glass+=vec3(.43,.59,.65)*fine(tick,.086)*fine(cut-.385,.019)*(.12+.4*shine);
   float shaft=pow(max(0.,cos(phase-2.15+.36*sin(time*.33)+umbra*1.8)),13.);
   float thread=sin(phase*4.+time*.6+cut*5.);
   float lime=strip(ref.y+.24+.07*thread,.093)*(.34+.66*warmth);
   glass+=vec3(.61,.84,.31)*lime*(.05+.73*bevel+.26*rim);
   glass+=mix(vec3(.66,.9,1.),vec3(1.,.81,.57),umbra)*shaft*(.21+.36*bevel+.68*rim)*(.44+.58*box);
   gl_FragColor=vec4(glass*(1.-.74*spread),1.);
 }`;function Ne(e,t,n){let r=n.quality!==`performance`,i=new a;e.add(i);let o=new Uint8Array(ce.length),s=X(),c=X(new ae(o,ce.length,1,z));c.value.needsUpdate=!0;let l={plate:X(null),size:X(new h(1,1)),hasPlate:X()},u=new B({uniforms:{...t,...l,inlays:c,drive:s},vertexShader:je,fragmentShader:Me,side:1}),d=be(i,Ae(r),u),f=null;function p(e,t,r,a,u,p,m,h){let g=window.atlasPaths;if(g!==f){f=g;for(let[e,t]of ce.entries())o[e]=g?.done?.includes(t.id)?2:+!!g?.saved?.includes(t.id);c.value.needsUpdate=!0}s.value=m,d.visible=n.fx!==`off`,d.layers.set(n.quality===`performance`?0:6),n.quality===`performance`&&(l.hasPlate.value=0,l.plate.value=null),i.rotation.set(.28-.21*u+.075*Math.sin(e*.22)-.46*h,-.41+.33*a+.115*Math.cos(e*.17)-.28*Math.sin(r*.62)+.82*h,.37+.057*Math.sin(e*.26)+t*.39+.19*h,`YXZ`),d.rotation.z=e*.064+r*.18+.35*(1-p)+t*.58,i.scale.setScalar(1+t*.82+m*.006)}return p.dispose=()=>c.value.dispose(),p.optical=l,p}function Pe(e,t,n={}){let r=new a,i=new a;r.add(i);let o=X(),s=X(Z(-.8,.48,-1.31).normalize()),c=[],l={time:e,key:s,spread:o,umbra:X(0)},u=Ne(r,l,n),d=new J,f=!1;for(let[e,n]of[[`city`,`earth_night.jpg`],[`cloud`,`earth_clouds.png`],[`terrain`,`earth-elevation.jpg`]]){let r=d.load(`./earth/`+n,()=>{f||t()});r.wrapS=G,r.anisotropy=4,l[e]=X(r),c.push(r)}be(i,new q(1,168,100),new B({uniforms:l,vertexShader:`varying vec3 v,n;varying vec2 q;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;q=uv;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 v,n; varying vec2 q;uniform sampler2D city,cloud,terrain;uniform vec3 key;uniform float time,spread,umbra;
 void main(){
   vec3 N=normalize(n),V=normalize(v);
   float eye=clamp(dot(N,V),0.,1.),l=dot(N,key);
   float rim=1.-eye;
   vec2 st=q+vec2(.0004*time,0.);
   vec3 cityTex=texture2D(city,q).rgb;
   float land=texture2D(terrain,q).r;
   float cirrus=texture2D(cloud,st).r;
   float slope=texture2D(terrain,q+vec2(.001,-.001)).r-land;
   float cut=clamp(l+slope*.32,0.,1.);
   float penumbra=smoothstep(-.31,.16,l);
   float shadow=texture2D(cloud,st+vec2(.002,.001)).r;
   float cityLights=clamp((cityTex.r-.42*cityTex.b-.009)*2.75,0.,1.);
   float spreadCity=texture2D(city,q,2.6).r;
   cityLights=mix(cityLights,clamp(3.6*(cityTex.r-spreadCity)+.27*cityLights,0.,1.),.61);
   vec3 midnight=vec3(.014,.027,.046)+vec3(.068,.143,.185)*max(0.,land-.32);
   vec3 day=mix(vec3(.035,.135,.2),vec3(.26,.37,.37),smoothstep(.48,.84,land));
   vec3 earth=mix(midnight,day*min(1.,.17+cut*2.7),penumbra)*(1.-shadow*.5);
   float sea=1.-smoothstep(.41,.54,land);
   earth+=vec3(.95,.83,.62)*sea*pow(max(0.,dot(reflect(-V,N),key)),28.)*.81;
   vec3 silver=vec3(.75,.88,.95)*(.11+max(0.,l+.12)*1.51);
   earth=mix(earth,silver,cirrus*cirrus*(.35+.5*penumbra));
   earth+=vec3(1.,.79,.50)*pow(cityLights,.93)*(1.-smoothstep(-.46,.04,l))*(1.-cirrus*.55)*1.4;
   float side=smoothstep(-.72,.53,l);
   vec3 daylight=mix(vec3(.07,.26,.48),vec3(.34,.63,.71),side);
   daylight=mix(daylight,vec3(.82,.37,.095),umbra);
   earth+=daylight*pow(max(0.,rim),2.75)*(.148+.60*side)+vec3(.77,.91,1.)*pow(rim,12.)*side;
   earth+=vec3(.18,.33,.41)*pow(rim,.74)*penumbra;
   float towards=pow(max(0.,dot(normalize(N.xy),normalize(key.xy))),36.);
   earth+=vec3(1.2,.82,.54)*towards*pow(rim,3.);
   float edge=smoothstep(.10,.21,fract(q.y*112.+q.x*36.));
   float dissolve=smoothstep(.14,.72,spread)*(1.-smoothstep(.46,.89,land+.24*cirrus+.12*edge));
   gl_FragColor=vec4(earth*(1.-dissolve)+vec3(.14,.55,.78)*dissolve*cityLights,1.);
 }`}));let p=be(r,new q(1.33,120,72),new B({side:1,transparent:!0,depthWrite:!1,blending:2,uniforms:l,vertexShader:`varying vec3 p,c;void main(){vec4 v=modelViewMatrix*vec4(position,1.);p=v.xyz;c=modelViewMatrix[3].xyz;gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform vec3 key;uniform float umbra;varying vec3 p,c;void main(){
     vec3 ray=normalize(p),d=ray*dot(ray,c)-c;
     float h=max(0.,length(d)-1.);vec3 n=normalize(d);
     float k=dot(n,key);float side=.031+.97*smoothstep(-.44,.49,k);
     float hot=pow(max(0.,dot(normalize(n.xy),normalize(key.xy))),44.);
     vec3 color=vec3(.07,.23,.31)*exp(-h*18.)+.47*vec3(.68,.93,1.)*exp(-h*115.);
     color=mix(color,color.bgr*vec3(1.24,.82,.46),umbra);
     color+=hot*vec3(.8,.39,.14)*exp(-h*10.);
     gl_FragColor=vec4(color*side*(1.-smoothstep(.17,.32,h)),1.);
   }`}));p.renderOrder=1;let m=new a;r.add(m);let h=Ce(`#ffe3be`,1.01,.93,1.45),g=Ce(`#d4eaef`,3.2,.044,1.05),_=Ce(`#ffdda7`,.12,.14,2);return m.add(h,g,_),{root:r,optical:u.optical,dispose(){f=!0,u.dispose(),c.forEach(e=>e.dispose())},update(e,t,n,r,a,c,d,f){l.umbra.value=f,o.value=t,u(e,t,n,r,a,c,d,f);let p=2.36+.19*Math.sin(e*.155)+.15*r-.47*(1-c)-2.03*f,_=Math.cos(p),v=Math.sin(p);s.value.set(_,v,-1.44+.32*Math.sin(e*.26)+1.18*f).normalize(),i.rotation.set(.35+.13*a+.1*Math.sin(.25*e),-1.84+.036*e+n-.61*f,-.18+r*.074);let y=1/Math.max(1.02,c*5.1+2.22-2.73*f),b=Math.sqrt(1-y*y);m.position.set(_*b*1.016,v*b*1.016,y+.03),h.material.opacity=(.64+.17*Math.sin(.6*e)+d*.88)*(1-t),g.material.opacity=(1-t)*(.33+.13*Math.sin(e*.81))}}}var Fe=[26,18,14,11],Ie=[.39,.29,.21,.14];function Le(e){let t=0,n=0,r=1/0,i=0;function a(){r=1/0,i=0;for(let t of e)t.set(0,0,0)}function o(a,o){if(Number.isFinite(a+o)){if(r>1.45&&i<.003)for(let t of e)t.set(a,o,0);t=a,n=o,r=0}}function s(o,s){if(!Number.isFinite(r))return;let c=Math.min(.05,Math.max(0,o));r+=c;let l=Math.hypot((t-e[0].x)*s,n-e[0].y),u=r<.075?Math.min(1,.1+l*5.6):0;i+=(u-i)*-Math.expm1(-c*(u>i?12:4.2));let d=Math.max(1,Math.ceil(c*120)),f=c/d;for(let r=0;r<d;r++){let r=t,a=n;for(let t=0;t<4;t++){let n=e[t],o=-Math.expm1(-Fe[t]*f),c=(r-n.x)*s,l=a-n.y,u=Math.min(1,5.6*f/(Math.hypot(c,l)*o+1e-9));n.x+=c*o*u/s,n.y+=l*o*u,n.z=i*Ie[t],r=n.x,a=n.y}}r>1.75&&a()}return a(),{target:o,advance:s,reset:a}}var Re=`
 uniform float time,swirl,umbra,open,pulse,fade;
 vec3 stem(float s,float side){
   float twist=s*2.33+swirl*.24+umbra*.96+.14*sin(time*.33+s*1.7);
   float r=1.33-.29*s+.088*sin(s*3.+time*.16);
   return vec3(side*r*cos(twist)+s*.17,s*-3.85-.23,
           side*r*sin(twist)*.73-.57+.13*sin(time*.33));
 }
`;function ze(e,t){let n=new a,r=t?14500:32e3,i=Y(17426),o=new Float32Array(r*3),s=new Float32Array(r*4),c=()=>i()+i()+i()+i()-2;for(let e=0;e<r;e++)o.set([c(),c(),c()],e*3),s.set([i(),i(),i(),i()],e*4);let l=new k;l.setAttribute(`position`,new H(o,3)),l.setAttribute(`seed`,new H(s,4));let d={depthWrite:!1,transparent:!0,blending:2,uniforms:e},f=new V(l,new B({...d,vertexShader:Re+`
 attribute vec4 seed;
 varying vec3 hue;
 varying float coc,opacity;
 uniform vec3 strike,trail[4];
 uniform float pixels,aspect;
 void main(){
    float side=seed.w<.5?-1.:1.;
    float v=fract(seed.x-time*(.016+.028*seed.y));
    float y=v*1.28;
    float conch=seed.z*31.4159+4.7*y+time*.29;
    vec3 pt=stem(y,side);
    float glow=.5+.5*sin(y*7.2-time*.71+seed.z);
    float width=.275+.415*glow+.68*pow(seed.y,6.)+.05*sin(conch);
    vec3 off=vec3(position.x+cos(conch)*.34,position.y*.54,position.z*1.13+.29*sin(conch));
    pt+=off*width;
    float farDust=pow(fract(2.*seed.w),13.);
    pt+=vec3(position.x*2.,abs(position.y)*3.,2.65)*farDust;
    pt.z+=seed.x*open*3.4;
    vec4 eye=modelViewMatrix*vec4(pt,1.);
    vec2 screen=projectionMatrix[1][1]*eye.xy/max(.16,-eye.z);
    screen.x/=aspect;
    float pressure=0.;
    for(int i=0;i<4;i++){
       vec2 delta=(screen-trail[i].xy)*vec2(aspect,1.);
       float push=exp(-18.*dot(delta,delta))*trail[i].z;
       pressure+=push;
       eye.xy+=push*(delta*.73+vec2(-delta.y,delta.x)*.58);
    }
    vec2 radius=(screen-strike.xy)*vec2(aspect,1.);
    float dt=max(time-strike.z,0.);
    float wave=exp(-17.*abs(length(radius)-.95*(1.-exp(-3.3*dt)))-2.8*dt)*smoothstep(0.,.065,dt);
    eye.xy+=radius*wave*1.06;
    eye.z+=pressure*.092+wave*.49;
    float z=-eye.z;
    coc=smoothstep(1.36,4.3,abs(z-(7.58-2.62*umbra)));
    float grain=pow(seed.z,18.);
    float gold=smoothstep(.5,.73,.22*seed.y+.68*seed.z+.13*glow);
    hue=mix(vec3(.33,.78,.74),vec3(.9,.96,.46),gold);
    hue=mix(hue,vec3(.8,1.,.92),.31*glow+min(.31,pressure));
    float pulseLight=.38+.62*glow;
    float focus=exp(-dot(off,off)*.72);
    float beam=pow(abs(sin(5.15*y-time*.55+side*.79)),9.);
    float light=(.08+.52*focus+.21*grain)*(.24+.41*pulseLight+.43*beam);
    opacity=1.67*light*fade*smoothstep(.0,.26,v)*(1.-smoothstep(.81,1.,v));
    opacity*=smoothstep(.51,1.86,z)*(1.-.68*coc)*(.81+.19*sin(time*.81+position.y*47.));
    float pocket=1.-smoothstep(.63,1.11,aspect);
    opacity*=1.-pocket*(.23+.67*(1.-smoothstep(-.72,-.35,screen.y)));
    opacity*=(1.+pressure*.6+pulse+wave*1.37)*(1.-.86*open);
    gl_PointSize=clamp((1.27+seed.z*.91+grain*2.85+7.*coc*coc)*pixels*clamp(7.64/max(z,.2),.63,2.75),1.,23.);
    gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`
 varying vec3 hue;varying float coc,opacity;
 void main(){
   vec2 d=gl_PointCoord*2.-1.;float r=length(d);
   float spot=exp(-12.*dot(d+.16,d+.16));
   float body=.38*exp(-3.6*r*r)+.39*exp(-7.*abs(r-.47))+.7*spot;
   float bokeh=(.21+.49*smoothstep(.41,.85,r))*(1.-smoothstep(.76,1.,r));
   gl_FragColor=vec4(hue+vec3(.34*spot),opacity*mix(body,bokeh,coc));
 }`}));f.frustumCulled=!1,f.renderOrder=4,n.add(f);let p=[];for(let e=0;e<2;e++)for(let t=0;t<3;t++)for(let n=0;n<210;n++)for(let r=0;r<2;r++)p.push((n+r)/210,e*2-1,t);let m=new k;m.setAttribute(`position`,new b(p,3));let h=new u(m,new B({...d,vertexShader:Re+`
   varying vec3 c;
   void main(){
      float y=position.x,side=position.y,fiber=position.z;
      vec3 pt=stem(y,side);
      pt+=fiber*vec3(.037*cos(12.*y+time*.2),-.021,.09*sin(y*9.+time*.24));
      float l=pow(abs(cos(y*6.-time*.32+side)),14.);
      float outer=smoothstep(.0,.21,y)*(1.-smoothstep(.74,1.,y));
      c=mix(vec3(.56,.93,1.),vec3(1.,.81,.49),y)*fade*(.11+.48*l)*(1.-.37*fiber)*outer*(1.-open);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
   }`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));return h.frustumCulled=!1,h.renderOrder=3,n.add(h),{root:n,density(e){l.setDrawRange(0,Math.min(r,Math.floor(r*e)))}}}var Be=`
 uniform float umbra,time,open,fade,pulse,pixels,swirl,aspect;
 uniform vec3 trail[4];
 varying vec3 col;
 varying float strength,focus;
 vec4 current(vec4 a,float motes){
   float t=time*.19+swirl*.11+umbra*1.65,u=a.x,s=a.y,family=floor(a.w),seed=fract(a.w);
   float d=u*2.0-1.;
   float x=d*6.4;
   float valley=exp(-.33*x*x);
   float b=s-.5,parity=family<1.?1.:-1.;
   float z=family<1.?1.22:-1.5;
   x+=.52*b*cos(.6*x-.8*t);
   float w=.97*x+.6*sin(2.2*x+.64*t)+1.2*b-t*.77;
   float gate=sin(.71*x-.31*t+family*2.7+1.1*b);
   float ripple=sin(.48*x+.32*t+b*.8+family*.42);
   z+=1.76*ripple-.47*gate-.9*valley+1.12*b*cos(w);
   float curl=cos(2.4*ripple+.81*b+1.38*sin(.6*x-t*.4));
   float y=-.96-.52*valley+gate*.46+.22*cos(1.48*x+t*.45+b*2.)+.19*curl+.39*b;
   if(family>0.)y+=.95*ripple+.37;
   float stream=sin(b*74.+1.9*sin(x*.56+t)+ripple*2.);
   float heat=.5+.5*cos(x*1.3-1.24*t+s*2.13+family);
   float crest=pow(1.-abs(2.*b),9.)+.35*pow(.5+.5*stream,5.);
   float spread=(a.z-.5)*(.034+.91*pow(seed,4.)+.17*abs(b));
   vec3 p=vec3(x,y+.049*sin(w*3.4)+spread,z+spread);
   p.xy+=umbra*vec2(.16*b,.29*sin(2.6*a.x+seed*.17));
   p.y+=sin(w*1.3+t+seed)*spread*.47;
   p.z+=pow(seed,10.)*.69+.53*open;
   p.x*=mix(.55,1.,smoothstep(.53,1.45,aspect));
   vec4 cam=modelViewMatrix*vec4(p,1.);
   vec4 clip=projectionMatrix*cam;
   vec2 flow=vec2(0.);float lift=0.;
   for(int j=0;j<4;j++){
     vec2 q=clip.xy/max(.1,clip.w)-trail[j].xy;q.x*=aspect;
     float force=trail[j].z*exp(-dot(q,q)*11.);
     flow+=vec2(.35*q.x+.64*q.y,q.y-.5*q.x)*force;
     lift+=force;
   }
   cam.xy+=flow*(.86+.42*a.z);
   cam.z+=lift*(.074+seed*.15);
   cam.y+=open*open*seed*.34;
   float nearLens=1.-smoothstep(1.64,4.1,-cam.z);
   focus=nearLens;
   gl_PointSize=clamp(pixels*(1.21+seed*1.46+pow(seed,10.)*2.8)*(1.+nearLens*3.2+lift*.21),.85,19.);
   vec3 marine=mix(vec3(.04,.44,.61),vec3(.41,.9,.98),heat);
   vec3 flame=mix(vec3(.48,.27,.34),vec3(1.,.71,.38),heat);
   vec3 tone=mix(marine,flame,smoothstep(-.5,.72,sin(.75*x+1.01*t+b*2.5+family*1.2)));
   tone=mix(tone,vec3(1.,.52,.31),umbra*(.43+.42*seed));
   col=mix(tone,vec3(.81,.95,1.),.3*heat+.33*pow(seed,4.));
   float intensity=.23+.73*heat+.31*crest;
   strength=fade*(.16+open*.77+lift*.245)*(1.-smoothstep(.7,.99,abs(d)))*smoothstep(.41,1.94,-cam.z)*(.38+.61*intensity);
   strength*=mix(.45,1.,smoothstep(-.5,1.45,y+1.73));
   strength*=motes>.5?(.15+.78*pow(seed,2.)+.65*crest)*(.25+.77*a.z)*(.27+.73*pow(1.-nearLens,2.))*(.68+.31*sin(seed*9.+t*2.+x)+.19*lift):(.24+.49*crest);
   strength*=1.+pulse*.55;
   return projectionMatrix*cam;
 }
`;function Ve(e,t){let n=new a,r=Y(4242),i=t?63e3:144e3,o=[],s=[],c=[];for(let e=0;e<i;e++){let e=r(),t=r();o.push(r(),t<.29?.5+(r()-.5)*.039:e,r(),+(r()>.55)+r())}let l=t?55:110;for(let e=0;e<l;e++){let t=r(),n=e%2+r()*.54;for(let r=0;r<=180;r++){c.push(r/180,t,.5,n);let i=e*181+r;r>0&&s.push(i-1,i)}}function d(t,r){let i=new k;i.setAttribute(`seed`,new b(t,4)),i.setAttribute(`position`,new H(new Float32Array(3*t.length/4),3)),r&&i.setIndex(s);let a=new B({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:Be+`attribute vec4 seed;void main(){gl_Position=current(seed,`+(r?`0.`:`1.`)+`);}`,fragmentShader:`varying vec3 col;varying float strength,focus;
    void main(){`+(r?`gl_FragColor=vec4(col,.23*strength);`:`float r=2.*length(gl_PointCoord-.5);float light=mix(exp(-4.5*r*r),(.44+.56*smoothstep(.61,.87,r))*(1.-smoothstep(.8,.99,r)),focus);gl_FragColor=vec4(col,light*strength);`)+`}`}),o=r?new u(i,a):new V(i,a);return n.add(o),o.frustumCulled=!1,o.renderOrder=r?2:3,i}let f=d(o,!1);return d(c,!0),{root:n,density(e){f.setDrawRange(0,Math.floor(i*e))}}}function He(e,t){let n=Y(70451),r=t?102400:244e3,i=()=>n()+n()+n()-1.5,o=new Float32Array(r*4),s=new Float32Array(r*3);for(let e=0;e<r;e++){let t=n(),r=n()*Q,a=n(),c=n();if(t<.37){let t=1.25+a*a*2.98+.013*i(),l=.36+.64*Math.cos(t*38)**2;s.set([t,r,i()*(.012+.025*a+.032*n()**6)],e*3),o.set([0,c,l*(.18+.82*n()),n()],e*4)}else t<.986?(s.set([(n()-.5)*15,i()*.075,(n()-.58)*9.4],e*3),o.set([1,c,n(),n()],e*4)):(s.set([(n()-.5)*12,(n()-.5)*7.4,n()*7.3-2.5],e*3),o.set([2,c,n(),n()],e*4))}let c=new k;c.setAttribute(`position`,new H(s,3)),c.setAttribute(`seed`,new H(o,4));let l=Array.from({length:4},()=>new L(10,10,0)),u=X(new L(0,0,-80)),d={time:e,strike:u,umbra:X(0),trail:X(l),pixels:X(1),open:X(0),fade:X(1),pulse:X(0),slant:X(-.29),bend:X(.24),aspect:X(1),swirl:X(0)},f=new B({transparent:!0,blending:2,depthWrite:!1,uniforms:d,vertexShader:`attribute vec4 seed;uniform vec3 trail[4];uniform vec3 strike;
  uniform float umbra,time,open,pixels,pulse,fade,aspect,slant,bend,swirl;
  varying vec3 tint;varying float opacity,blur;
  mat2 rotate(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    float t=time*.206;vec3 p=position;float k=seed.x,heat=seed.z;
    float light=.35,size=1.1;
    float rare=pow(seed.y,12.);
    float cold=seed.w;
    if(k<.5){
      float radius=p.x,phase=p.y+t*.66/pow(radius,1.5)+swirl*.4;
      radius+=.034*sin(phase*2.+radius*4.+t*.16);
      p=vec3(radius*cos(phase),p.z+.023*sin(phase*3.+radius*2.+t*.2),radius*sin(phase));
      p.yz=rotate(bend)*p.yz;
      p.xy=rotate(slant)*p.xy;
      size=1.+1.8*rare+.34*seed.w;
      light=(.097+.56*rare)*(.18+heat)*(.83+.26*sin(phase*4.+radius*14.))*(1.12-smoothstep(1.66,4.56,radius)*.93);
      cold=clamp(.47+.22*sin(phase*2.+t*.18)+.47*seed.w,0.,1.);
    }else if(k<1.5){
      float a=.73*p.x+.65*p.z;
      float b=-.57*p.x+.83*p.z;
      float z0=p.z;
      float wave=.43*sin(a*1.36+.63*sin(b*1.51+t)+t)+.17*cos(a*2.18+b*1.24-t*.68)+.15*sin(b*2.65+.86*cos(a+t));
      float eddy=sin(.95*a+wave*2.9+t*1.1);
      p.x+=.19*eddy;
      p.y+=wave+.18*eddy+.04*cos(b*7.+sin(a*3.)*3.+t*2.)-.015*p.z*p.z;
      p.y+=.49*sin(p.x*.58-.9)+.34*cos(.31*p.z+.48)-1.54;
      float crest=pow(max(0.,.52+.47*cos(5.4*wave+a*1.67+t*.44)),5.);
      p.y+=rare*seed.w*.58;
      size=.85+1.3*rare+.71*heat;
      float bright=.51+.47*sin(a*.83-b*.53+t*.42);
      light=(.088+.5*crest+.64*rare)*(.17+heat*heat)*(.14+bright)*(.97-.54*smoothstep(.5,3.,z0));
      cold=clamp(.43+.36*cos(a*1.43+t*.16)+.44*seed.w,0.,1.);
    }else{
      p.xy+=.13*vec2(sin(p.x+t*1.28),cos(p.y+t*.95+seed.y*6.28));
      size=1.+rare*3.6; light=.12+.53*heat*heat;
    }
    vec4 eye=modelViewMatrix*vec4(p,1.);
    vec4 clip=projectionMatrix*eye;
    vec2 response=vec2(0.);
    float pressure=0.;
    for(int j=0;j<4;j++){
     vec2 dv=clip.xy/max(.1,clip.w)-trail[j].xy;dv.x*=aspect;
     float h=trail[j].z*exp(-dot(dv,dv)*15.);
     response+=h*vec2(dv.x-.33*dv.y,dv.y+.33*dv.x);
     pressure+=h;
    }
    // The pressure wave and the optical displacement share screen coordinates.
    float age=max(0.,time-strike.z);
    if(age<1.6){
      vec2 v=(clip.xy/max(clip.w,.1)-strike.xy)*vec2(aspect,1.);
      float d=length(v),r=(1.-exp(-age*3.4))*.87;
      float impulse=exp(-abs(d-r)*16.)*smoothstep(0.,.045,age)*exp(-age*2.9);
      float draw=exp(-d*d*8.)*sin(age*11.)*exp(-age*4.);
      response+=((v+.3*vec2(-v.y,v.x))/(d+.035))*(.44*impulse-.051*draw);
      pressure+=1.33*impulse;
    }
    eye.xy+=response*.91;
    eye.z+=pressure*(.058+heat*.12);
    // Tidal acceleration peels particles off the plane as the camera crosses it.
    float field=open*open;
    eye.xy=rotate(umbra*.13*heat)*eye.xy;
    eye.xy=rotate(field*(heat-.28)*.82)*eye.xy;
    eye.z+=field*seed.w*1.41;
    float distanceToLens=-eye.z;
    float coc=abs(distanceToLens-5.15);
    blur=smoothstep(1.85,4.14,coc)*(.38+.62*seed.w);
    float twinkle=.77+.23*sin(t*4.+seed.y*62.);
    size*=pixels*clamp(5.51/max(.1,distanceToLens),.42,4.6);
    gl_PointSize=clamp(size*(1.+blur*1.45+pressure*.18),.82,19.);
    gl_Position=projectionMatrix*eye;
    tint=mix(vec3(.98,.59,.32),vec3(.31,.75,.91),smoothstep(.17,.7,cold));
    tint=mix(tint,vec3(.84,.92,1.),seed.y*.43);tint=mix(tint,vec3(.99,.61,.32),umbra*.7);
    if(k>1.5&&seed.z<.5)tint=vec3(.76,.74,.99);
    opacity=light*(.127+.73*open+min(.40,pressure*.39))*(k<.5?1.56:k>1.5?1.2:.79)*twinkle*(1.-.68*blur)*fade*(1.+pulse*.7+pressure*.48);
    opacity*=smoothstep(.46,1.84,distanceToLens)*(1.-smoothstep(8.,13.,distanceToLens));
  }`,fragmentShader:`varying vec3 tint;varying float opacity,blur;
 void main(){
   vec2 uv=(gl_PointCoord-.5)*2.;float d=length(uv);
   float c=1.26*exp(-4.5*d*d);
   float ring=(1.-smoothstep(.75,1.,d))*(.54+.33*smoothstep(.4,.84,d));
   gl_FragColor=vec4(tint,opacity*mix(c,ring,blur));
 }`}),p=new V(c,f);p.frustumCulled=!1,p.renderOrder=3;let m=new a,h=Ve(d,t),g=ze(d,t);m.add(p,h.root,g.root);let _=Le(l);return{u:d,particles:m,strike(e,t,n){u.value.set(e,t,n)},wake:_.target,reset:_.reset,step(e){_.advance(e,d.aspect.value)},setDensity(e){c.setDrawRange(0,Math.floor(r*e)),h.density(e),g.density(e)}}}var Ue=`
 varying vec3 ray;
 uniform sampler2D mist;
 uniform float clock,shadow,approach,inspection;
 void main(){
   vec3 sky=normalize(ray);
   vec2 p=vec2(sky.x+.31*sky.z,sky.y-.56*sky.z);
   vec3 a=texture2D(mist,p*.56+.3+clock*.00019).xyz-.5;
   vec3 b=texture2D(mist,mat2(.8,.6,-.6,.8)*p*1.18+.47*a.zy).xyz-.5;
   vec3 c=texture2D(mist,p*4.5+.15*b.xz+.2).xyz-.5;
   float layer=dot(sky,normalize(vec3(-.23,1.,-.45)))+.25*a.y+.13*b.z+.05*c.x;
   float horizon=exp(-9.*abs(layer));
   float cut=exp(-45.*abs(layer-.045+.25*b.x));
   float pearl=clamp(.31+.95*a.z+.74*b.x+1.3*c.r,0.,1.3);
   vec3 tint=mix(vec3(.16,.26,.38),vec3(.37,.29,.24),.5+.43*sin(6.*sky.y+1.3*a.x));
   vec3 fog=tint*(.069+.046*approach)*(.46+pearl)*(.38+.88*horizon);
   fog+=tint*horizon*pearl*(.058+.11*approach)*(1.-cut*.95);
   fog+=vec3(.012,.021,.038)*(.61+2.*a.x*a.x);
   gl_FragColor=vec4(fog*inspection*(1.+.23*shadow),1.);
 }
`,We={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Ge(){let e=Y(14905),t=Z(),n=Z(),r=Z(),i=27300,a=new Float32Array(i*3),o=new Float32Array(i*4),s=()=>e()+e()+e()-1.5,c=Z(),l=new F;for(let i=0;i<28;i++){let u=-.57+.93*s(),d=i*2.399963,f=16+16*e();t.set(f*Math.cos(u)*Math.sin(d),f*Math.sin(u),-f*Math.cos(u)*Math.cos(d)),n.copy(t).normalize(),r.set(e()-.5,e()-.5,e()-.5).normalize(),l.setFromUnitVectors(Z(0,1,0),n.applyAxisAngle(r,1.59*e()));let p=e()*Q,m=.87+1.58*e(),h=1.85+1.73*e(),g=e();for(let n=0;n<975;n++){let r=i+n*28,u=e()**1.33,d=p+h*Math.log(u+.09)+n%2*Math.PI+s()*(.32+.058/(u+.03));c.set(Math.cos(d)*u,s()*.043,Math.sin(d)*u).multiplyScalar(n?m:0).applyQuaternion(l).add(t),c.toArray(a,3*r),o.set([g,e(),u,+(n===0)],4*r)}}let u=new k;return u.setAttribute(`position`,new H(a,3)),u.setAttribute(`seed`,new H(o,4)),u}function Ke(){let e=Y(9824),t=21500,n=new Float32Array(t*3),r=new Float32Array(t*3);for(let i=0;i<t;i++){let t=e()*Q,a=e()*2-1,o=Math.sqrt(1-a*a),s=3+67*e();n.set([o*Math.sin(t)*s,a*s,o*Math.cos(t)*s],i*3),r.set([e(),e(),e()],i*3)}let i=new k;return i.setAttribute(`position`,new H(n,3)),i.setAttribute(`spark`,new H(r,3)),i}function qe(e,t){let n=new l(new q(97,40,20),new B({depthWrite:!1,depthTest:!1,side:1,uniforms:t,vertexShader:`varying vec3 ray;
     void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Ue}));n.renderOrder=-9,e.add(n);let r=Ge(),i=Ke(),a=new V(r,new B({...We,uniforms:t,vertexShader:`
      attribute vec4 seed;
      uniform float pixels,shadow,approach,fabric,inspection;
      varying vec3 shade;varying float glow;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float depth=-eye.z;
         float scale=clamp(24./max(.1,depth),.72,2.6);
         glow=seed.w;
         gl_Position=projectionMatrix*eye;
         vec2 screen=gl_Position.xy/max(.13,depth);
         float side=smoothstep(.27,.79,length(screen));
         float fade=smoothstep(2.,11.,depth)*(1.-smoothstep(32.,54.,depth));
         float edge=(1.-smoothstep(.53,.99,seed.z));
         shade=mix(vec3(.54,.75,1.),vec3(.95,.69,.39),seed.x);
         shade*=inspection*side*fade*(.84-.4*shadow)*(.214*seed.y*edge+glow*.81+.079*fabric*edge);
         gl_PointSize=clamp((1.7+seed.y+glow*35.)*scale*pixels,1.,68.);
      }
    `,fragmentShader:`
      varying vec3 shade;varying float glow;
      void main(){
         vec2 p=gl_PointCoord*2.-1.;
         float d=length(p);
         float light=mix(exp(-5.*d*d),exp(-18.*d)+.38*exp(-4.*d),glow);
         gl_FragColor=vec4(shade*light*(1.-smoothstep(.78,1.,d)),1.);
      }
    `})),o=new V(i,new B({...We,uniforms:t,vertexShader:`
      attribute vec3 spark;
      uniform float pixels,clock,shadow,approach,inspection;
      varying vec3 shade;varying float flare;
      void main(){
         vec4 eye=modelViewMatrix*vec4(position,1.);
         float z=-eye.z,d=smoothstep(.2,2.,z);
         float luminosity=pow(spark.x,8.);
         flare=pow(spark.x,119.);
         float light=(.11+.48*luminosity+.65*flare)*d*(.83+.17*sin(spark.z*71.+clock));
         shade=mix(vec3(.55,.75,1.),vec3(1.,.87,.73),spark.y)*light*inspection*(.79+.37*approach-.49*shadow);
         gl_PointSize=max(1.,(1.42+luminosity*1.3+19.*flare)*pixels);
         gl_Position=projectionMatrix*eye;
      }
    `,fragmentShader:`
      varying vec3 shade;varying float flare;
      void main(){
         vec2 q=2.*gl_PointCoord-1.;
         float d=length(q);
         float s=exp(-(4.+62.*flare)*d*d)+.2*flare*exp(-3.*d);
         s+=flare*exp(-96.*min(abs(q.x),abs(q.y))-d*3.)*.41;
         gl_FragColor=vec4(s*shade*(1.-smoothstep(.81,1.,d)),1.);
      }
    `}));return a.renderOrder=-8,o.renderOrder=-7,e.add(a,o),{update(e,s){n.visible=a.visible=o.visible=t.inspection.value>1e-5,n.position.copy(e.position),r.setDrawRange(0,s?11900:r.attributes.position.count),i.setDrawRange(0,s?10700:i.attributes.position.count)}}}var Je={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function Ye(){let e=Y(7237),t=[Z(0,0,0)];for(let[n,r,i]of[[10,2.4,2.7],[30,5.3,4.8],[54,11,7.8],[56,20,12]]){let a=e()*Q;for(let o=0;o<n;o++){let s=a+o*2.39996+(e()-.5)*.42,c=2*(o+.5)/n-1,l=Math.sqrt(1-c*c),u=r+i*e();t.push(Z(u*l*Math.cos(s),u*c*.79,u*l*Math.sin(s)))}}let n=[],r=new Set;function i(e,i){let a=Math.min(e,i)*t.length+Math.max(e,i);r.has(a)||(n.push([e,i]),r.add(a))}for(let n=1;n<t.length;n++){let r=t[n],a=r.lengthSq(),o=e()<.68?3:2,s=[-1,-1,-1],c=[1/0,1/0,1/0],l=0,u=1/0;for(let e=0;e<t.length;e++){if(n===e)continue;let i=r.distanceToSquared(t[e]);if(e<n&&i<u&&t[e].lengthSq()<a&&(l=e,u=i),i>=c[o-1])continue;let d=o-1;for(;d>0&&i<c[d-1];)c[d]=c[d-1],s[d]=s[d-1],d--;s[d]=e,c[d]=i}for(let e=0;e<o;e++)i(n,s[e]);i(n,n<=10?0:l)}let a=n.length*90+t.length*21,o=n.length*4*24*2,s=new Float32Array(3*a),c=new Float32Array(4*a),l=new Float32Array(3*o),u=new Float32Array(2*o),d=0,f=0,p=Z(),m=Z();for(let[r,i]of n){let n=t[r],a=t[i].clone().sub(n),o=a.length(),h=a.clone().normalize(),g=Z(e()-.5,e()-.5,e()-.5).cross(h).normalize(),_=g.clone().cross(h),v=(e()-.5)*.51,y=(e()-.5)*.37,b=e()*Q,x=e(),S=.34+.66*e(),C=(e,t,r,i)=>{let s=Math.sin(Math.PI*e),c=s*s,l=5.4*e+b,u=(v+.047*Math.sin(l)+.039*t*Math.cos(l*2.4)+i)*o*c,d=(y+.042*Math.cos(l*1.7)+.072*t*Math.sin(l)+r)*o*s,f=n.x+e*a.x+u*g.x+d*_.x,m=n.y+e*a.y+u*g.y+d*_.y,h=n.z+e*a.z+u*g.z+d*_.z;return p.set(f,m,h)};for(let e=0;e<4;e++){let t=e===0?0:(e%2?.2:-.4)*e;for(let n=0;n<=24;n++){let r=C(n/24,t,0,0);if(n){m.toArray(l,3*f),r.toArray(l,3*f+3);let t=S*[.84,.41,.23,.14][e];u[2*f]=u[2*f+2]=t,u[2*f+1]=u[2*f+3]=x,f+=2}m.copy(r)}}for(let t=0;t<90;t++){let t=e(),n=.017+.045*e()**2;C(t,(e()-.5)*1.4,(e()+e()-1)*n,(e()+e()-1)*n).toArray(s,3*d),c[4*d]=S*(.21+e()),c[4*d+1]=x,c[4*d+2]=e(),d++}}for(let[n,r]of t.entries()){let t=.58+.41*e();for(let n=0;n<21;n++){let i=n===0?0:e()**2*(.26+.022*r.length());p.set(r.x+(e()-.5)*i,r.y+(e()-.5)*i,r.z+(e()-.5)*i).toArray(s,3*d),c[4*d]=t,c[4*d+1]=e(),c[4*d+2]=e(),c[4*d+3]=+(n===0),d++}}function h(e,t,n){let r=new k;return r.setAttribute(`position`,new H(e,3)),r.setAttribute(`ribbon`,new H(t,n)),r}return{lines:h(l,u,2),sparks:h(s,c,4)}}var Xe=`
 uniform float clock,shadow,approach,inspection,fabric,pixels;
 varying vec3 color;
 vec4 project(vec3 p,float strength,float seed,float node){
   float radius=length(p);
   vec3 q=p+vec3(.18,.32,.11)*sin(p.zxy*.53+clock*.21)*smoothstep(.0,3.,radius);
   vec4 view=modelViewMatrix*vec4(q,1.);
   float z=-view.z;
   float depth=smoothstep(.5,3.,z)*(1.-smoothstep(13.,47.,z));
   float phase=radius*.089-clock*.147;
   float front=cos(6.283185*phase);
   float pulse=pow(.5+.5*front,17.);
   float sub=.72+.28*cos(9.42*seed+clock*.61);
   vec3 ice=mix(vec3(.32,.63,.81),vec3(.79,.91,1.),seed);
   color=mix(ice,vec3(1.,.79,.52),pulse*.72);
   color*=strength*(.235+1.24*pulse+.16*sub)*depth;
   color*=mix(.035+.026*fabric,1.,shadow)*(1.-.79*approach);
   color+=node*vec3(.11,.14,.16)*depth*(.43+.83*shadow)*(1.-approach*.65);
   color*=inspection;
   return projectionMatrix*view;
 }
`;function Ze(e,t){let{lines:n,sparks:r}=Ye(),i=new u(n,new B({...Je,uniforms:t,vertexShader:Xe+`attribute vec2 ribbon;void main(){
     gl_Position=project(position,ribbon.x,ribbon.y,0.);
     color*=.55;
   }`,fragmentShader:`varying vec3 color;void main(){gl_FragColor=vec4(color,1.);}`})),a=new V(r,new B({...Je,uniforms:t,vertexShader:Xe+`
   attribute vec4 ribbon;varying float core;
   void main(){
     core=ribbon.w;
     gl_Position=project(position,ribbon.x,ribbon.y,core);
     float near=clamp(12./max(gl_Position.w,.5),.72,2.);
     gl_PointSize=(1.17+2.21*ribbon.z+core*(29.+17.*shadow))*pixels*near;
     color*=.34+core*4.7;
   }`,fragmentShader:`
   varying vec3 color;varying float core;
   void main(){
     vec2 p=2.*gl_PointCoord-1.;
     float d=length(p);
     float beam=.78*exp(-46.*d)+.21*exp(-10.*d)+.047*exp(-3.*d);
     beam+=.065*exp(-98.*abs(p.y)-4.*abs(p.x));
     float light=mix(exp(-4.6*d*d),beam,core);
     gl_FragColor=vec4(color*light*(1.-smoothstep(.7,1.,d)),1.);
   }`}));return e.add(i,a),{update(e){let n=t.shadow.value>.003;i.visible=t.inspection.value>1e-5&&(n||!e&&t.approach.value<.98),a.visible=t.inspection.value>1e-5&&(n||!e),i.rotation.y=a.rotation.y=t.clock.value*.008}}}var Qe={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function $e(){let e=Y(3381),t=document.createElement(`canvas`);t.width=1024,t.height=2048;let n=t.getContext(`2d`,{alpha:!1});n.fillStyle=`black`,n.fillRect(0,0,t.width,t.height),n.textAlign=`center`,n.textBaseline=`middle`,n.font=`500 25px Consolas, monospace`,n.fillStyle=`#fff`;for(let t=0;t<32;t++)for(let r=0;r<64;r++){let i=t*32+16,a=r*32+16;if(!(e()<.12)){if(e()<.13){let t=2+Math.floor(e()*4);for(let r=0;r<t;r++)n.fillRect(i-5+e()*3,a-7+r*4.1,3+e()*9,1.45)}else n.fillText(`0123456789010101980713+=<>:±÷×`[Math.floor(e()*30)],i,a)}}let r=new W(t);return r.wrapS=r.wrapT=G,r}function et(e,n){let r=$e(),i=Y(800),a=new Float32Array(1240),o=new Float32Array(930);for(let e=0;e<310;e++){let t=Q*i(),n=5.2+19*i(),r=n*Math.cos(t),s=n*Math.sin(t);o.set([r,(i()-.5)*21,s],e*3),a.set([i(),i(),i(),i()],e*4)}let s=new I,c=new U(1,1,1,16);s.index=c.index,s.attributes=c.attributes,s.setAttribute(`origin`,new t(o,3)),s.setAttribute(`seed`,new t(a,4));let u=new B({...Qe,side:2,uniforms:{...n,types:X(r)},vertexShader:`
      uniform float clock,fabric,shadow,approach,inspection;
      attribute vec3 origin;
      attribute vec4 seed;
      varying vec2 glyph;
      varying vec3 mask;
      void main(){
        vec3 p=origin;
        float t=clock*(.26+.74*seed.y);
        float stepSize=.145+.17*seed.z;
        float shift=position.y*24.*stepSize;
        p.y+=shift+.23*sin(.24*t+61.*seed.z);
        vec2 radial=normalize(p.xz);
        float fall=exp(-.13*abs(p.y));
        p.xz-=radial*fall*(1.2+1.7*seed.z);
        p.xz+=vec2(-radial.y,radial.x)*(.53*sin(p.y*.41+t*.13+seed.z)+.38*fall);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        vec2 right=normalize(vec2(viewMatrix[1].y,-viewMatrix[1].x));
        eye.xy+=right*position.x*stepSize;
        gl_Position=projectionMatrix*eye;
        float z=-eye.z;
        vec2 ndc=gl_Position.xy/max(.1,z);
        float peripheral=smoothstep(.18,.77,length(ndc));
        float vis=smoothstep(.86,4.2,z)*(1.-smoothstep(24.,46.,z));
        float lum=(.44+.56*pow(seed.w,3.))*(.079+.94*peripheral);
        float wave=.5+.5*cos(6.283185*(uv.y*.67+.26*t+seed.x));
        float pulse=exp(-wave*9.6)+.58*exp(-wave*54.);
        float edge=smoothstep(.0,.16,uv.y)*(1.-smoothstep(.76,1.,uv.y));
        float gain=1.49-.22*fabric-.79*shadow+.18*(1.-inspection);
        float near=1.-smoothstep(2.,6.8,z);
        mask=vec3(vis*lum*edge*max(.18,gain)*(1.-approach*.63),pulse,near);
        glyph=vec2((floor(seed.x*32.)+uv.x)/32.,uv.y*.375+seed.y+clock*(.023+.083*seed.w));
      }
    `,fragmentShader:`
      uniform sampler2D types;
      varying vec2 glyph;
      varying vec3 mask;
      void main(){
        float digit=texture2D(types,glyph,mask.z*1.5).r;
        float pulse=.29+.93*mask.y;
        vec3 tint=mix(vec3(.63,.76,.82),vec3(1.,.93,.78),.67*mask.y);
        gl_FragColor=vec4(tint*digit*mask.x*pulse,1.);
      }
    `});u.forceSinglePass=!0;let d=new l(s,u);return d.frustumCulled=!1,d.renderOrder=4,e.add(d),{pattern:r,update(e){s.instanceCount=e?185:310},dispose(){r.dispose()}}}function $(e,t){let n=new U(91,91,110,110),r=new B({...Qe,uniforms:t,side:2,vertexShader:`
     uniform float clock,shadow;
     varying vec2 chart;varying vec3 world;
     void main(){
       chart=position.xy;
       float r=length(chart);
       float a=atan(chart.y,chart.x);
       float curve=sin(chart.x*.36+clock*.072)*cos(chart.y*.28-clock*.068);
       float dip=6.7/(.42+r*.44);
       float y=-.7-dip+curve*(.72+.44*shadow)+.38*sin(2.*a+.77*r-.21*clock);
       vec2 p=chart*mat2(cos(y*.052),sin(y*.052),-sin(y*.052),cos(y*.052));
       world=vec3(p.x,y,p.y);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
     }
   `,fragmentShader:`
     varying vec2 chart;varying vec3 world;
     uniform float clock,fabric,shadow,approach;
     float strands(vec2 st,float width){
        vec2 footprint=max(fwidth(st),vec2(.0001));
        vec2 d=abs(fract(st+.5)-.5)/footprint;
        vec2 h=(1.-smoothstep(vec2(.0),vec2(width),d))*(1.-smoothstep(vec2(.096),vec2(.88),footprint));
        return max(h.x,h.y);
     }
     void main(){
        float d=length(chart);
        float grid=strands(chart*2.,.89)*.32+strands(chart*.5,1.1)*.68;
        float turn=fract(.064*d-.056*clock+.5)-.5;
        float hot=exp(-59.*turn*turn)*.55+.58;
        float iso=exp(-1.18*abs(d-7.6));
        float val=hot*grid*(.139+.108*iso)*smoothstep(2.8,6.7,d)*(1.-smoothstep(15.,37.,d));
        val*=.92*(1.-.53*fabric)*(1.-.55*shadow)*(1.-.91*approach);
        gl_FragColor=vec4(vec3(.60,.77,.83)*val,1.);
     }
   `});r.forceSinglePass=!0;let i=new l(n,r);i.renderOrder=-5,e.add(i)}function tt(e,t){let n=[],r=[];function i(e,t,i,a,o,s=0){r.push(e*Math.cos(t),s,e*Math.sin(t),a*Math.cos(i),s,a*Math.sin(i)),n.push(o,t,o,i)}for(let[e,t]of[[5.71,.59],[5.78,.27],[5.94,.31],[6.28,.43],[8.45,.095]])for(let n=0;n<750;n++){let r=Q*n/750,a=Q*(n+1)/750;e===5.94&&n%4>1||e===6.28&&Math.cos(r*5)<-.48||i(e,r,a,e,t)}for(let e=0;e<360;e++){let t=e/360*Q,n=e%30==0,r=e%5==0;i(5.81,t,t,5.81+(n?.34:r?.144:.047),n?.99:r?.82:.48),n&&(i(5.58,t,t,2.95,.074),i(6.23,t-.018,t+.018,6.23,.7),i(6.23,t-.018,t,6.35,.7),i(6.23,t+.018,t,6.35,.7))}let a=new k;a.setAttribute(`position`,new b(r,3)),a.setAttribute(`lumen`,new b(n,2));let o=new B({...Qe,uniforms:t,vertexShader:`
      attribute vec2 lumen;
      uniform float clock,fabric,approach,shadow;
      varying vec3 light;
      void main(){
        float blaze=pow(max(0.,cos(lumen.y*3.+clock*.27)),8.);
        light=mix(vec3(.54,.69,.77),vec3(1.,.92,.68),blaze);
        light*=lumen.x*(.53+.74*blaze)*(1.-.53*fabric)*(1.-smoothstep(.0,.62,approach))*(1.-.92*shadow);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`varying vec3 light;void main(){gl_FragColor=vec4(light,1.);}`}),s=new u(a,o);return s.renderOrder=2,e.add(s),()=>{s.visible=t.approach.value<.63,s.rotation.y=-.034*t.clock.value}}function nt(e,t){let n=et(e,t);$(e,t);let r=tt(e,t);return{digits:n.pattern,update(e){n.update(e),r()},dispose:n.dispose}}var rt=6.7,it=e=>3.94*Math.log(.165+e)+.18*Math.sin(10*e+1)-.4,at=`
 uniform sampler2D mist;
 uniform float approach,clock,shadow,inspection;
 varying vec2 p;
 void main(){
   float r=length(p);
   if(r>1.)discard;
   float theta=atan(p.y,p.x);
   float bend=theta-(3.94*log(.165+r)+.18*sin(10.*r+1.)-.4);
   vec3 a=texture2D(mist,p*.83+.57).rgb-.5;
   vec3 b=texture2D(mist,mat2(.76,.65,-.65,.76)*p*2.36+.32*a.yz+.32).rgb-.5;
   vec3 c=texture2D(mist,mat2(.44,.90,-.90,.44)*p*6.17+.21*b.xy+.007*sin(clock*.11)).rgb-.5;
   vec3 d=texture2D(mist,mat2(.89,.46,-.46,.89)*p*21.52+.29*c.yz).rgb-.5;
   float fine=texture2D(mist,mat2(.81,-.586,.586,.81)*p*65.+d.xy*.38).b-.5;
   
   float warp=bend+.69*b.x+.94*c.y+.4*d.x+.12*fine;
   float dust=clamp(.51+.74*a.z+1.42*b.z+.98*c.x+1.33*d.z+.78*fine,0.,1.28);
   float knots=clamp(.33+1.8*b.y+1.07*d.y+1.1*fine,0.,1.);
   float ridge=pow(.5+.5*cos(2.*warp),8.);
   float cloud=pow(.5+.5*cos(2.*bend-.24),4.);
   float wake=pow(.5+.5*cos(4.*warp+.11-1.07*a.z),7.);
   float lane=pow(.5+.5*cos(2.*warp+.46+c.z*1.7),42.);
   float gully=pow(.5+.5*cos(4.*warp-1.1+d.z*.75),65.);
   float veil=1.-.94*lane-.24*gully;
   float arms=(ridge*.56+cloud*.24+wake*.21+.16)*clamp(veil,.034,1.);
   float envelope=smoothstep(.019,.21,r)*(1.-smoothstep(.48,.95,r+.13*b.x+.11*d.x));
   vec3 tint=mix(vec3(.95,.8,.61),vec3(.59,.78,.94),smoothstep(.08,.64,r+a.r+b.b));
   tint+=vec3(.34,.075,.15)*knots*knots;
   vec3 light=tint*arms*envelope*(.21+1.55*dust*dust)*(.93+.54*d.y);
   vec3 pearl=vec3(1.,.89,.69);
   light+=pearl*(.42+.48*b.z)*exp(-5.3*r)*(1.-.57*lane);
   light+=mix(pearl,vec3(1.),.26)*(.79*exp(-18.*r)+1.3*exp(-47.*r));
   light*=1.-smoothstep(.84,.99,r);
   gl_FragColor=vec4(light*(1.-.81*shadow)*(.99-.19*approach)*inspection,1.);
 }
`;function ot(e){let t=Y(15870),n=new Float32Array(e*3),r=new Float32Array(e*4),i=()=>t()+t()+t()-1.5,a=[];for(let e=0;e<171;e++){let n=.127+.64*t();a.push({r:n,off:e%2*Math.PI+i()*.38,color:t()})}for(let o=0;o<e;o++){let s=t(),c=t(),l,u,d,f=t();if(s<.114)l=.22*t()**.86,u=Q*t(),d=i()*(.104-l*.32),f=t()*.46;else if(s<.42)l=.032+.89*t()**.69,u=Q*t(),d=i()*(.023+.031*l);else if(s<.83)l=.037+.87*t()**.83,u=it(l)+o%2*Math.PI+i()*(.22+.078/(l+.08))+.061,d=i()*(.013+.04*l),f=.42+.58*t();else{let e=a[o%a.length];l=e.r+i()*.043,u=it(l)+e.off+.081*i(),d=i()*.022,f=e.color}let p=l*Math.cos(u),m=l*Math.sin(u);n[3*o]=rt*p,n[3*o+1]=rt*(d+.022*l*l*Math.sin(3*u)),n[3*o+2]=rt*m,r[4*o]=c,r[4*o+1]=f,r[4*o+2]=t(),r[4*o+3]=o/e}let o=new k;return o.setAttribute(`position`,new H(n,3)),o.setAttribute(`seed`,new H(r,4)),o}var st={transparent:!0,depthWrite:!1,depthTest:!1,blending:2};function ct(e,t){let n=new a;e.add(n);let r=new l(new U(rt*2,rt*2),new B({...st,uniforms:t,vertexShader:`
    varying vec2 p;
    void main(){p=vec2(uv.x,1.-uv.y)*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `,fragmentShader:at}));r.rotation.x=-Math.PI/2,r.renderOrder=-3,n.add(r);let i=93500,o=new V(ot(i),new B({...st,uniforms:t,vertexShader:`
    attribute vec4 seed;
    uniform float pixels,approach,shadow,clock,inspection;
    varying vec3 chroma;
    varying float near,flare;
    void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      float r=length(position.xz)/6.7;
      float z=-view.z;
      float rare=pow(seed.x,19.);
      float grand=pow(seed.x,195.);
      float visibility=(1.-smoothstep(.64,.96,r))*smoothstep(.014,.084,r)*smoothstep(.08,.73,z);
      float fades=1.-smoothstep(.49+.5*approach,.665+.45*approach,seed.w);
      vec3 c=mix(vec3(1.,.73,.52),vec3(.59,.83,1.),seed.y);
      c=mix(c,vec3(.86,.91,.98),.41-.21*approach);
      float shimmer=.89+.11*sin(43.3*seed.z+clock*(.8+seed.z));
      chroma=c*(.061+.27*seed.z*seed.z+.68*rare+.56*grand)*visibility*fades*shimmer*(1.-.74*shadow);
      chroma*=inspection*(.94-.51*smoothstep(.44,1.,seed.w));
      near=clamp(10./max(.3,z),.67,6.);
      flare=grand;
      gl_PointSize=max(1.,pixels*(1.26+.78*rare+6.1*grand)*sqrt(near));
      gl_Position=projectionMatrix*view;
    }
   `,fragmentShader:`
    varying vec3 chroma;varying float near,flare;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float d=dot(q,q),r=sqrt(d);
      float sun=exp(-d*(4.+flare*16.));
      float bloom=flare*(.45*exp(-2.9*r)+.22*exp(-22.*min(abs(q.x),abs(q.y))));
      gl_FragColor=vec4(chroma*(sun+bloom)*(1.-smoothstep(.82,1.,r)),1.);
    }
   `}));o.renderOrder=-2,n.add(o);let s=new l(new U(1,1),new B({...st,uniforms:t,vertexShader:`
   varying vec2 p;uniform float approach;
   void main(){
      vec4 c=modelViewMatrix*vec4(0.,0.,0.,1.);
      p=uv-.5;c.xy+=p*vec2(6.,3.)*(1.-.69*approach);
      gl_Position=projectionMatrix*c;
   }`,fragmentShader:`
   varying vec2 p;uniform float shadow,inspection;
   void main(){
      vec2 a=abs(p);float r=length(p*vec2(2.,1.));
      float light=.8*exp(-r*12.)+.36*exp(-a.y*541.-a.x*6.)+1.36*exp(-r*74.);
      gl_FragColor=vec4(mix(vec3(1.,.91,.74),vec3(.67,.85,1.),shadow)*light*inspection*(1.-smoothstep(.25,.49,r)),1.);
   }`}));return s.renderOrder=-1,n.add(s),{update(e){n.visible=t.inspection.value>1e-5,n.rotation.y=.14+t.clock.value*.011,o.geometry.setDrawRange(0,Math.min(i,Math.ceil(i*(e?.42:.681+t.approach.value*.34))))}}}function lt(t={}){let n=new ne,i=new e(49,1,.035,155);n.background=new N(0);let a={mist:X(De()),pixels:X(1),clock:X(0),inspection:X(0),fabric:X(0),approach:X(0),shadow:X(0)},o=ct(n,a),s=nt(n,a),c=Ze(n,a),l=qe(n,a),u=e=>r.clamp(e,0,1),d=!1;n.onBeforeRender=e=>{let t=e.getRenderTarget()?.height||e.domElement.height;a.pixels.value=r.clamp(t/820,.7,1.85)};function f({time:e=0,aspect:n=1,px:f=0,py:p=0,peel:m=0,depth:h=0,dark:g=0,travel:_=0,focus:v=0,low:y=!1}={}){if(d)return;let b=i.aspect=Math.max(.16,n),x=u(v),S=u(h),C=u(g),w=Q*(_-Math.floor(_)),T=t.reduced?0:e,E=y||t.quality===`performance`||t.fx===`low`;a.clock.value=T,a.approach.value=x,a.shadow.value=C,a.fabric.value=S,a.inspection.value=r.smoothstep(Math.max(m,C,S,x),0,.19);let D=w+.12*f+.052*Math.sin(T*.14)+.64*S+x*.69,O=.66-.12*S+.08*p+.18*Math.sin(w)+.021*Math.sin(T*.18),k=r.lerp(O,.135+.032*p+.047*Math.sin(w),x),A=Math.max(1,1.12/b**.86),j=r.lerp((13.7-2.1*S+1.05*C)*A,3.16,x),M=j*Math.cos(k);i.position.set(Math.sin(D)*M,Math.sin(k)*j,Math.cos(D)*M),i.up.set(0,1,0),i.lookAt(0,-.22*x,0),i.rotateZ(-.28+.13*C-.19*S+.17*x+.038*f),i.fov=49+x*20+C*4,i.updateProjectionMatrix(),i.updateMatrixWorld(),o.update(E),s.update(E),c.update(E),l.update(i,E)}return f(),{scene:n,camera:i,digits:s.digits,update:f,dispose(){d||(d=!0,n.onBeforeRender=()=>{},s.dispose(),a.mist.value.dispose(),ye(n),n.clear())}}}var ut=`
uniform sampler2D gas;
uniform float epoch,turns,latitude,spinAngle;
const float TAU_B=6.2831853;

vec2 advanceRay(vec2 ray,float angle){
  float dt=angle/12.;
  vec2 cs=vec2(cos(dt),sin(dt));
  for(int i=0;i<12;i++){
    ray.y+=.75*dt*ray.x*ray.x;
    ray=vec2(dot(cs,ray),ray.y*cs.x-ray.x*cs.y);
    ray.x=min(ray.x,2.);
    ray.y=min(3.,ray.y+.75*dt*ray.x*ray.x);
  }
  return ray;
}
float cloud(vec2 st){return texture2D(gas,st).r;}
float filamentMap(vec2 st){
  // The disk wraps at ±pi. Estimate gradients before sampling so that
  // the mip level remains continuous at the polar seam.
  vec2 dx=dFdx(st),dy=dFdy(st);
  dx.x-=round(dx.x);dy.x-=round(dy.x);
  return textureGrad(gas,st,dx,dy).r;
}
vec3 dustSky(vec2 p){
  vec2 drift=vec2(.03*turns,.0);
  p+=drift;
  vec2 n=texture2D(gas,p*.14+.13).gb-.5;
  vec2 st=p+vec2(.14,-.18)*n;
  float dust=cloud(.28*st+.07)*.51+cloud(st*.61)*.28+cloud(st*1.38)*.145+cloud(st*3.9)*.065;
  float band=exp(-abs(p.y-.12*p.x-.26*n.x+.21)*3.3);
  vec3 nebula=mix(vec3(.098,.157,.237),vec3(.47,.206,.122),smoothstep(.35,.95,dust));
  nebula*=max(0.,dust-.31)*(band*1.38+.29);
  float stars=0.;
  for(int i=0;i<3;i++){
    vec2 q=p*(73.+float(i)*87.)+27.15*float(i);
    vec2 h=fract(sin(mod(vec2(dot(floor(q),vec2(13.5,1.38)),dot(floor(q),vec2(9.43,44.7))),337.))*1837.392);
    vec2 d=fract(q)-.16-h*.68;
    float light=pow(max(.0,h.x),28.);
    stars+=light*(.27-.067*float(i))*exp(-dot(d,d)*134.);
  }
  return vec3(.009,.013,.019)+nebula+stars*vec3(.87,.94,1.);
}

vec4 radiance(float r,vec2 dir,float side,float level){
  float inner=smoothstep(2.58,3.38,r);
  float outer=1.-smoothstep(4.,20.,r);
  float radius=max(r,2.);
  vec2 uv=normalize(vec2(dir.x,dir.y/max(.044,latitude)))*side;
  float phi=atan(uv.y,uv.x)/TAU_B;
  float speed=turns*.093*pow(3./radius,1.44);
  // Crossing the angular seam is continuous because every texture has
  // repeating integer harmonics in its first coordinate.
  float a=phi-speed;
  float u=log(radius)*.57;
  vec2 st=vec2(a,u);
  float draft=filamentMap(st*vec2(1.,2.15))-.5;
  float v=u+.012*draft+.002*sin(18.85*a+2.*u);
  float gran=filamentMap(vec2(a,v*1.7));
  float filament=filamentMap(vec2(2.*a,v*5.3));
  float lace=filamentMap(vec2(5.*a,v*13.7));
  float density=.28+.49*gran+.34*filament+.25*lace;
  float threads=.64+.36*sin(v*561.+9.*gran+3.*lace)*(1.-smoothstep(.002,.006,fwidth(v)));
  float drift=.80+.37*threads+.24*filamentMap(vec2(a*3.,v*7.));
  float radial=inner*outer*pow(3.65/radius,1.62);
  float hotSide=clamp(.48-.51*dir.x,.0,1.);
  float doppler=.54+1.15*hotSide*hotSide;
  float intensity=radial*drift*density*density*doppler;
  float heat=clamp(pow(3.5/radius,.68)*(.76+.23*hotSide)+.24*(density-.9),0.,1.);
  vec3 rgb=mix(vec3(.69,.23,.104),vec3(1.,.59,.298),smoothstep(.11,.76,heat));
  rgb=mix(rgb,vec3(1.,.96,.835),smoothstep(.62,1.05,heat));
  vec3 light=rgb*intensity*level;
  return vec4(light,inner*outer*(.56+.35*heat));
}
vec3 hole(vec2 q,vec2 sourceUV,vec2 centre,float radius,vec2 axis,float distant){
  vec2 p=mat2(cos(spinAngle),-sin(spinAngle),sin(spinAngle),cos(spinAngle))*q;
  float rr=max(length(p),.0005);
  vec2 dir=p/rr;
  float b=rr*2.59808;
  float deflect=.78/max(.16,rr)-.8*log(max(.0002,1.-1./rr));
  vec2 st=vec2(sin(deflect),cos(deflect));
  vec2 source=q*radius*2.35+q/rr*(st.x*.368+.055*deflect);
  vec3 bg=dustSky(source+vec2(.022*turns,.035*latitude));
  if(distant>.0){
    vec2 bent=sourceUV+q/rr*radius*(.38*st.x+.1*deflect)/axis;
    bg=mix(bg,texture2D(starscape,clamp(bent,.001,.999)).rgb,distant);
  }
  float shadow=smoothstep(1.001,1.017,rr);
  vec3 light=bg*shadow;
  if(rr>.16){
    float theta=atan(latitude,-dir.y);
    vec2 first=advanceRay(vec2(0.,1./b),theta);
    if(first.x>.045&&first.x<.52){
      vec4 layer=radiance(1./first.x,dir,1.,1.64);
      light=light*(1.-layer.w)+layer.rgb;
    }
    if(rr>.97&&rr<2.26){
      vec2 second=advanceRay(first,3.141593);
      if(second.x>.045&&second.x<.49&&rr>1.){
         vec4 layer=radiance(1./second.x,dir,-1.,1.14);
         light+=layer.rgb*.86;
      }
    }
  }
  float rr1=abs(rr-1.015);
  float front=exp(-abs(p.y+.22)*2.3);
  float arc=pow(max(0.,1.-.5*(dir.x+1.)),1.65);
  float ring=(exp(-rr1*164.)*.83+exp(-rr1*27.)*.26+exp(-rr1*5.)*.080);
  light+=vec3(1.,.68,.408)*ring*(.41+arc+front*.27);
  float halo=exp(-abs(rr-1.24)*1.8)*(.079+.14*arc)*smoothstep(.84,1.38,rr);
  light+=vec3(1.,.5,.259)*halo;
  light+=vec3(.35,.144,.054)*exp(-abs(p.y+.35)*2.2-abs(p.x+.96)*.45)*smoothstep(.71,1.04,rr+front*.28);
  vec3 outputLight=1.-exp(-light*1.32);
  return outputLight;
}
`;function dt(){let e=new Uint8Array(1048576),t=931742,n=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(262144),i=[.4,.25,.155,.104,.06,.031];for(let e=0;e<6;e++){let t=8<<e,a=t-1,o=Float32Array.from({length:t**2},n);for(let n=0;n<512;n++){let s=n*t/512,c=s|0,l=s-c,u=l*l*(3-2*l),d=c*t,f=(c+1&a)*t;for(let s=0;s<512;s++){let c=s*t/512,l=c|0,p=l+1&a,m=c-l,h=m*m*(3-2*m),g=o[d+l]*(1-h)+o[d+p]*h,_=o[f+l]*(1-h)+o[f+p]*h;r[s+n*512]+=i[e]*(g+(_-g)*u)}}}for(let t=0;t<262144;t++)e[4*t]=Math.max(0,Math.min(255,Math.round(127.5+(r[t]-.5)*367))),e[4*t+1]=255*r[(t+111333)%262144],e[4*t+2]=255*r[(t+82476)%262144],e[4*t+3]=255*n();return e}var ft=`
varying vec2 v;
uniform sampler2D starscape,structure;
uniform vec2 diskCentre,hand;
uniform vec4 chrono;
uniform sampler2D inscriptions;
uniform float horizon,ratio,diskSize,portal,folding,exterior,peel,veilLevel,echo;
`+Se+ut+`
float scratch(vec2 p){
  vec2 k=floor(p);
  float d=1.,e=1.;
  for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
    vec2 cell=k+vec2(i,j);
    vec2 jitter=texture2D(gas,(cell+.5)/512.).ga;
    vec2 rel=cell+.12+.78*jitter-p;
    float dist=dot(rel,rel);
    e=min(e,max(d,dist));d=min(d,dist);
  }
  return sqrt(e)-sqrt(d);
}
// Re-use the physical Matrix's mipmapped typesheet. Polar projection lets each
// strand accelerate outwards along the light cone without a screen-space wipe.
float sequence(float angle,float depth,float lanes,float drift,float seed){
  float col=(angle/TAU_B+.5)*lanes;
  float id=floor(col);
  vec3 salt=texture2D(gas,(vec2(id,seed)+.5)/512.).rgb;
  float speed=.4+.8*salt.z;
  float wall=depth*lanes*.123-drift*speed;
  float line=wall+salt.y*124.;
  float digit=texture2D(inscriptions,vec2((floor(salt.x*32.)+fract(col))/32.,line/64.)).r;
  float head=fract(.047*line);
  float trail=smoothstep(.09,.58,head)*(1.-smoothstep(.95,1.,head));
  return digit*trail*(.32+.81*smoothstep(.82,.96,head))*smoothstep(.36,.84,salt.y);
}
void main(){
  vec2 axis=vec2(ratio,1.);
  vec2 c=v-.5;
  vec2 warp=vec2(.0),split=vec2(0.);
  if(exterior>.001||portal>.001)waterBend(v,warp,split);
  vec2 uv=v+.5*warp;
  vec2 rel=(uv-diskCentre)*axis;
  float r=length(rel);
  float tunnel=folding;
  float sweep=portal;
  vec2 q=(uv-.5)*axis;
  float rho=max(.0005,length(q));
  float angle=atan(q.y,q.x);
  if(tunnel>.001){
    float theta=tunnel*(.46+.74*exp(-rho*3.));
    q=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q;
  }
  vec2 inner=.5+q/axis*(1.-tunnel*(.31+.76*exp(-rho*2.2)));
  vec2 fieldUV=inner;
  float signalLight=0.;
  if(echo>0.&&echo<4.8){
    float s=echo/4.8;
    float wave=rho-1.18*(1.-exp(-2.35*s));
    float amp=(1.-s)*smoothstep(.0,.08,s);
    signalLight=amp*(exp(-31.*abs(wave))+.34*exp(-48.*abs(wave+.061)));
    fieldUV-=q*signalLight*.105;
    uv-=q*signalLight*.017;
  }
  vec2 cut=(v-hand)*axis;
  float cutRadius=length(cut);
  float mask=0.,filament=0.,fissure=0.,heat=0.;
  vec2 normal=vec2(0.);
  if(peel>.0005){
    vec2 ink=cut*mat2(.74,.25,-.51,1.21);
    float a=atan(ink.y,ink.x);
    float dist=length(ink);
    vec2 turbulence=texture2D(gas,ink*.51+.022*epoch).gb-.5;
    float grain=cloud(ink*.81+.12*turbulence-.015*epoch)-.5;
    float ray=cloud(vec2(a/TAU_B+epoch*.014,dist*.15))-.5;
    float size=peel*(.45+.13*min(2.,ratio));
    float wound=dist-size*(1.+.8*ray+.39*grain+.078*sin(a*5.+epoch*.62));
    float lip=exp(-abs(wound)*31.);
    float life=smoothstep(.0,.27,peel);
    mask=(1.-smoothstep(-.018,.017,wound))*life;
    normal=(cut/max(.02,cutRadius)+turbulence*.64)*life;
    float edge=1.-smoothstep(.0,.265,abs(wound));
    if(edge>.001){
      float shard=scratch(ink*7.5+turbulence*.22);
      float sharp=1.-smoothstep(.001,.019,shard);
      fissure=sharp*edge*life*(.4+.6*grain);
      mask=max(mask,fissure);
      uv+=normal*(.019*edge+lip*.051+.021*fissure);
      fieldUV-=normal*(.013+.029*edge);
    }
    heat=lip*life;
    filament=exp(-abs(wound+.009)*220.)*life;
  }
  float drive=chrono.x;
  float rim=smoothstep(.075,.625,length(c));
  float pulse=0.;
  if(drive>.001){
     // Expand and twist actual starlight. Pin the centre and limit displacement
     // at the outer border so the panorama never samples beyond its edge.
     float bell=sin(chrono.y*3.6-rho*8.);
     pulse=exp(-19.*abs(rho-.18-.54*chrono.z))*chrono.z;
     float twist=drive*(.024*bell+.01*chrono.z)*rim;
     mat2 wind=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
     uv=.5+(wind*(uv-.5))*(1.-drive*(.076*rim+.038*pulse+.015*bell*rim));
  }
  vec3 outside=vec3(0.);
  if(portal<.999||peel>.001){
    if(exterior<.999)outside=texture2D(starscape,uv).rgb;
    if(diskSize>.0002){
      vec2 p=(uv-diskCentre)*axis/max(.0001,diskSize);
      float k=max(exterior,1.-smoothstep(3.38,5.45,length(p)));
      if(k>.001){
         vec3 bh=hole(p,uv,diskCentre,diskSize,axis,1.-exterior);
         outside=mix(outside,bh,k);
      }
    }
  }
  if(drive>.001||chrono.w>.005){
    float logR=log(rho+.018);
    float wave=sin(logR*2.3-chrono.y*.63+angle*3.);
    float helix=angle+.097*logR+.018*wave;
    if(drive>.001){
      vec2 d=(uv-.5)*drive*rim;
      vec3 trail=texture2D(starscape,uv-d*.025).rgb*.39+
                 texture2D(starscape,uv-d*.059).rgb*.28+
                 texture2D(starscape,uv-d*.101).rgb*.2+
                 texture2D(starscape,uv-d*.155).rgb*.13;
      vec3 glass=outside;
      glass.r=texture2D(starscape,uv-d*.0065).r;
      glass.b=texture2D(starscape,uv+d*.005).b;
      float skin=drive*rim*(1.-exterior);
      outside=mix(outside,glass,skin)+skin*(trail*.64-outside*.16);
      float a=helix/TAU_B;
      float level=logR*.075-chrono.y*.14;
      float beam=texture2D(gas,vec2(a,level)).a;
      float bank=cloud(vec2(7.*a,level));
      float flash=pow(max(0.,beam),5.)*smoothstep(.37,.73,bank);
      vec3 ice=mix(vec3(.31,.68,.96),vec3(.99,.7,.43),.5+.5*wave);
      outside+=ice*drive*(rim*(.026+.58*flash)+pulse*.095);
    }
    if(chrono.w>.005){
      float edge=smoothstep(.18,.44,length(c*vec2(1.12,.88)));
      float codes=sequence(helix,logR,236.,chrono.y*9.+epoch*1.65,28.);
      codes+=.46*sequence(helix-.19*logR,logR,408.,chrono.y*7.+epoch*1.1,302.);
      outside+=vec3(.81,.90,.96)*codes*edge*chrono.w*(.64+.61*rim);
    }
  }
  if(tunnel>.001){
    float spin=angle/TAU_B+.062*cos(5.*rho+epoch)+epoch*.026;
    float phase=log(rho+.035)*.335-epoch*1.12;
    float strand=cloud(vec2(spin*12.,phase*.22));
    float thread=texture2D(gas,vec2(spin,phase*.031)).a;
    float fleck=smoothstep(.54,.91,strand)*smoothstep(.43,.72,cloud(vec2(spin*8.,phase*2.)));
    float blaze=(.042+.30*fleck+.26*thread*thread*strand)*(1.-exp(-rho*11.));
    vec3 plasma=mix(vec3(1.,.54,.32),vec3(.65,.86,1.),sweep);
    outside+=plasma*tunnel*blaze;
    outside+=plasma*tunnel*.65*exp(-abs(rho-.29)*19.);
    outside+=vec3(.49,.61,.75)*tunnel*exp(-rho*6.);
  }
  vec3 grid=texture2D(structure,clamp(fieldUV,.001,.999)).rgb;
  if(peel>.005||tunnel>.01){
     vec2 shift=(.006*heat*normal+.01*q*tunnel)/axis;
     grid.r=texture2D(structure,fieldUV+shift).r;
     grid.b=texture2D(structure,fieldUV-shift).b;
  }
  // An optical fold at the antipode. Equal and opposite radial
  // projections return progressively smaller images of the same sky.
  if(horizon>.001){
    float scale=min(1.,ratio*1.14);
    vec2 n=q/scale;
    float d=max(.001,length(n));
    float rim=.317+.044*(1.-horizon);
    float distanceToRim=d-rim;
    float side=smoothstep(-.015,.051,distanceToRim);
    vec2 radial=n/d;
    float shadow=exp(-27.*abs(distanceToRim));
    vec2 inward=.5+n*(1.+.52*shadow)*scale/axis;
    float turn=log(1.+abs(distanceToRim)*7.)*.37;
    mat2 sw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
    vec2 outward=.5-sw*radial*scale*rim*rim/(axis*d);
    vec3 mirrored=texture2D(structure,outward).rgb;
    float a=angle/TAU_B;
    vec2 arcAxis=vec2(fract(a+.5),log(1.+abs(distanceToRim)*81.));
    float strands=cloud(vec2(arcAxis.x*8.+.014*epoch,arcAxis.y*.23-.017*epoch));
    vec3 light=vec3(.83,.91,1.)*strands;
    vec3 folded=mix(texture2D(structure,inward).rgb,mirrored*.86,side);
    folded*=1.-.52*shadow;
    folded+=light*(.32*shadow+.5*exp(-420.*abs(distanceToRim))+.21*exp(-530.*abs(distanceToRim-.011)));
    grid=mix(grid,folded,horizon);
  }
  float edgeMask=smoothstep(.013,.283,dot(c,c));
  float hint=veilLevel*(.032+.32*edgeMask+.40*signalLight);
  if(diskSize>.001)hint*=smoothstep(.9,2.9,r/diskSize);
  outside+=grid*(hint+.43*chrono.w*rim);
  float inside=smoothstep(-.23,.17,sweep*1.57-.204-rho*.85);
  inside=max(inside,smoothstep(.72,1.,sweep));
  vec3 composite=mix(outside,grid,inside);
  if(peel>.001){
     vec3 other=inside>.5?outside:grid;
     composite=mix(composite,other,mask);
     composite+=vec3(.36,.59,.75)*heat*.32+vec3(.89,.95,.99)*filament*.74;
     composite+=fissure*vec3(.85,.94,1.);
  }
  composite+=signalLight*(vec3(.04,.063,.081)+grid*.85);
  composite+=tunnel*(1.-inside*.71)*vec3(.18,.24,.28)*exp(-rho*6.);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  composite+=max(exterior,inside)*(.022*(grain-.5));
  gl_FragColor=vec4(max(vec3(0.),composite),1.);
}
`,pt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),mt=e=>(e=pt(e),e*e*(3-2*e)),ht=e=>({value:e}),gt=e=>e===`singularity`||e===`matrix`,_t={fall:5.9,escape:3.8,return:3.1,approach:2.9};function vt(e,t,r){let i=e.domElement,a=we(i),o=new ae(dt(),512,512,D);o.magFilter=d,o.minFilter=v,o.generateMipmaps=!0,o.wrapS=o.wrapT=G,o.needsUpdate=!0;let s=lt(t),c=new k,u=new ae(new Uint8Array([0,0,0,255]),1,1,D);u.needsUpdate=!0,c.setAttribute(`position`,new b([-1,-1,0,3,-1,0,-1,3,0],3));let f={...a.uniforms,gas:ht(o),starscape:ht(u),structure:ht(u),inscriptions:ht(s.digits),chrono:ht(new n),horizon:ht(0),echo:ht(-10),epoch:ht(0),turns:ht(0),latitude:ht(.16),spinAngle:ht(-.16),ratio:ht(1),diskCentre:ht(new h),diskSize:ht(.25),hand:ht(new h(.5,.5)),portal:ht(0),folding:ht(0),exterior:ht(1),peel:ht(0),veilLevel:ht(1)},m=new B({uniforms:f,vertexShader:`varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:ft,depthWrite:!1,depthTest:!1,blending:0}),g=new l(c,m),_=new R;g.frustumCulled=!1;let y,x,S=``,C=``,w=0,T=0,E=0,O=!1,A=``,j=0,M=!1,N=!1,P=0,F=0,I=0,ee=0,L=0,z=.5,V=.5,te=0,ne=0,H=0,re=0,ie=0,U=0,W=0,K=0,q=0,J=0,oe=0,se=!0,ce=!1,le=-1,ue=0,de=!1,fe=!1,pe=-1,me=1,he=!1,ge=()=>t.reduced||t.fx===`off`,_e=()=>ge()||t.fast,ve=-100,ye=()=>{M=!1,N=!1,P=0};function be(e){let[t,n=``]=e.split(`/`),i=S;S=t,C=n,(i!==t||S===`singularity`)&&(te=ne=H=re=0,F=I=0),ye(),O=ge(),pe=-1,he=gt(S),w=0,j=0,le=-1,se=!O,ce=!1,K=0,(C===`edge`||i!==`matrix`)&&(q=J=oe=0),C===`galaxy`&&(K=.89),A=_e()?``:i===`singularity`&&S===`matrix`?`fall`:i===`matrix`&&S===`singularity`?`return`:i===`singularity`&&S===`system`?`escape`:i===`system`&&S===`singularity`?`approach`:``,O&&(U=+(C===`matter`),W=K),A&&r.warp?.(_t[A],!1),r.liminal?.({mode:S,section:C,journey:A,progress:j,peel:0,travel:0,done:!1,running:se,focus:W,signal:-1})}function Y(){A&&(r.endWarp?.(),r.arrive?.()),A=``,j=1,w=Math.max(8,w)}function xe(e,t,n){e&&Number.isFinite(t)&&(z=.5+.5*t,V=.5+.5*n,P<.015&&f.hand.value.set(z,V)),M=e}function X(e,t){ie=Math.max(ie,Math.min(1,Math.hypot(e-F,t-I)*8)),F=e,I=t,M&&(z=.5+.5*e,V=.5+.5*t)}function Z(e,t){M||(S===`singularity`&&(ne+=e*.0046,te=pt(te-t*.0023,-.123,.43)),S===`matrix`&&(C===`edge`?(J=pt(J-e/Math.max(250,innerWidth*.7)),se=!1,ce=!1):ne-=e*46e-5,C===`galaxy`&&(K=pt(K-t*.002)),re=pt(re+t*.005,-1.2,1.2)))}function Se(e){C===`edge`?(J=pt(e),se=!1,ce=!1):C===`galaxy`?K=pt(e):S===`singularity`&&(K=pt(e,-.35,.94))}function Ce(e){C===`edge`?Se(J+e*47e-5):S===`singularity`||C===`galaxy`?Se(K-e*75e-5):ne+=e*67e-6}function Q(e){e===`pin`&&(N=!N,z=.5,V=.5,f.hand.value.set(.5,.5)),e===`play`&&(ce||J>=.999?(J=q=0,ce=!1,se=!0):se=!se,O&&se&&Se(1)),e===`leave`&&(N=!1,M=!1),e===`skip`&&Y(),e===`ask`&&pe>=0&&(ve=T,r.transmission?.(pe))}function Te(e,n,{target:i,hit:a,motion:o,scaled:s,background:c,tempo:l}){O=ge(),_e()&&A&&Y();let u=Math.min(.063,e),d=(e,t,n)=>O?t:e+(t-e)*-Math.expm1(-n*u);w+=u,T+=u,A&&(j=pt(w/_t[A]),j>=1&&(A=``,w=Math.max(4.21,w),r.arrive?.(),r.endWarp?.()));let p=mt(j),m=A?Math.sin(j*Math.PI):0,h=+(S===`matrix`),g=+!!he,_=0;A===`fall`?(h=mt((j-.46)/.45),_=mt(j/.68)*4.1):A===`return`?(h=1-mt(j/.71),_=(1-mt((j-.13)/.87))*3.3):A===`approach`?g=p:A===`escape`&&(g=1-p);let v=(M||N)&&!A;P=d(P,+v,v?3.4:5.8),P<8e-4&&(P=0),f.hand.value.x=d(f.hand.value.x,z,19),f.hand.value.y=d(f.hand.value.y,V,19),ie*=Math.exp(-u*6),ee=d(ee,F,4.4),L=d(L,I,4.4),H=d(H,ne,5.3),U=d(U,+(C===`matter`),2.4);let y=A===`fall`?mt((j-.66)/.34):1;W=d(W,C===`galaxy`?K*y:0,1.65),C===`edge`?(se&&!O&&!A&&(J=Math.min(1,J+u/14),J>=1&&(se=!1)),q=d(q,J,6.2),J>=1&&q>.996&&(q=1,ce=!0)):q=d(q,S===`matrix`?H:0,3.7),oe=d(oe,S===`singularity`?K:0,4.1);let b=n<.82,x=l&&!O&&!A&&!c&&S===`system`,D=x?l.signal?.61*l.drive:l.force:0,k=x&&l.matrix!==`off`?l.matrix===`on`?1:D:0;x&&(ue+=u*(l.signal?l.drive*(l.signal.reverse?-1:1):Math.tanh((l.velocity||0)/54)));let R=A===`approach`?m*m:0;f.chrono.value.set(D+.88*R,ue,l?Math.sin(Math.PI*l.phase):0,x?d(f.chrono.value.w,k,6):R);let B=(.244+.02*ie*.055)*Math.min(1,n*1.16),re=S===`singularity`&&!A&&!_e()?1-mt(w/4.2):0,G=B*(1+_+.87*re+oe*.66),ae=(b?.51:.567)+.019*ee,le=(b?.57:.543)+L*.018;f.diskCentre.value.set(.5+(ae-.5)*g,.5+(le-.5)*g),f.diskSize.value=G*g,f.exterior.value=mt(g),f.portal.value=h,f.peel.value=P,f.folding.value=A===`fall`||A===`return`?m*m:0,me=A===`fall`?1-1.87*mt(j/.62):1-.65*P,E+=u*me,f.horizon.value=S===`matrix`&&C===`edge`?Math.sin(Math.PI*q)**2:0,f.epoch.value=T,f.turns.value=E,f.ratio.value=n,f.spinAngle.value=-.123+.066*ee+.037*Math.sin(T*.138)+.076*re+H*+(S===`singularity`)+m*m*.48,f.latitude.value=pt(.154+te+.074*L+.026*Math.sin(T*.19)+re*.085,.047,.71),f.veilLevel.value=O||c?0:1,fe=s<.85||t.quality===`balanced`||t.quality===`performance`||t.fx===`low`||innerWidth<650,de=he||!!A||P>.001||!O&&!c;let ye=pt(g*(1-h)*(.62+.24*oe)+D*.21+m*.64),be=A?-1:S===`singularity`?0:S===`matrix`?C===`edge`?2:1:P>.54?0:-1;return be!==pe&&(pe=be,pe>=0&&(ve=T,r.transmission?.(pe))),f.echo.value=O?-10:T-ve,r.spatial?.({world:i,hover:a,x:ee,y:L,speed:Math.min(1,ie+o+m*.57),gravity:ye,peel:P,depth:h,rate:pt(me),quiet:O}),r.liminal?.({mode:S,section:C,journey:A,progress:j,peel:P,pin:N,travel:q,done:ce,running:se,focus:W,signal:pe}),he}function Ee(e,t,n,r){return e?((e.width!==t||e.height!==n)&&e.setSize(t,n),e):new p(t,n,{depthBuffer:r})}function De(){return de?(y=Ee(y,i.width,i.height,!1),y):null}function Oe(){let t=i.width,n=i.height,r=S===`matrix`||P>.001||!!A;if(r||T-le>.042||le<0){let i=Math.min(1,Math.sqrt((r?fe?73e4:194e4:37e4)/(t*n)));x=Ee(x,Math.max(2,Math.round(t*i)),Math.max(2,Math.round(n*i)),!0),s.update({time:T,dt:Math.max(0,T-le),aspect:f.ratio.value,px:ee,py:L+re,peel:P,depth:f.portal.value,dark:U,travel:q,focus:W,low:fe||!r}),e.setRenderTarget(x),e.render(s.scene,s.camera),le=T}a.update(),f.starscape.value=he&&A!==`approach`?u:y?.texture||u,f.structure.value=x.texture,e.setRenderTarget(null),e.render(g,_)}return{view:be,update:Te,begin:De,draw:Oe,drag:Z,point:X,setPeel:xe,skip:Y,act:Q,wheel:Ce,seek:Se,get exclusive(){return he},get active(){return de},get moving(){return!!A},get open(){return N||M},get pinned(){return N},reset:ye,dispose(){a.dispose(),x?.dispose(),y?.dispose(),s.dispose(),m.dispose(),c.dispose(),o.dispose(),u.dispose()}}}var yt=`
uniform vec4 bridge;
uniform vec3 fromTint,toTint;
uniform float foldSeed;
float hotLine(float x,float spread){return spread/(spread+x*x);}
vec3 foldLight(inout vec2 uv,inout vec2 fringe,vec2 aperture,vec2 scale,out float shadow){
   float t=bridge.y,m=bridge.x;
   vec2 ax=bridge.zw,up=vec2(-ax.y,ax.x);
   vec2 p=vec2(dot(aperture,ax),dot(aperture,up));
   p.y-=.037*sin(t*6.283185);
   float r=length(p),a=atan(p.y,p.x+.00001);
   float rad=(.068+.062*min(1.,scale.x))*(.24+.76*m);
   float s=r/rad;
   vec2 normal=p/max(r,.0001);
   float twist=m*.48*exp(-s*.92);
   float y=sin(twist),x=cos(twist);
   vec2 pulled=mat2(x,y,-y,x)*p-normal*m*rad*1.04/(.28+s);
   vec2 offset=pulled-p;
   uv+=(ax*offset.x+up*offset.y)/scale;
   float limb=abs(s-1.);
   float beam=hotLine(limb,.002);
   float flare=pow(max(0.,cos(a-.7+7.4*t)),8.)+.71*pow(max(0.,sin(a+5.5*t)),12.);
   fringe+=m*(ax*normal.x+up*normal.y)*(.0019*beam+.00038)/(scale*(.3+s));
   float l=abs(p.x);
   // Faint bridge across the pupil and split images of the disk above it.
   float phase=foldSeed-t*12.;
   float u=dot(p,p)+.0006;
   float caustic=p.y*(1.-rad*rad/u);
   float bend=.21*sin(t*6.283185)+.05;
   float bias=rad*bend*(1.+.28*sin(3.*a+phase));
   float q=abs(caustic-bias);
   float strands=sin(164.*q+phase+sin(8.*p.x+phase*.32)*1.32);
   float grain=.56+.22*strands+.14*sin(391.*q+phase*2.3)+.083*cos(q*1164.+phase*4.32);
   float veil=exp(-q*29.)*(.21+.79*grain)*smoothstep(.6,1.,s);
   float light=exp(-q*235.)*.65+hotLine(q,.000003)*.65+veil*.66;
   float plane=p.y-.013*sin(p.x*7.+t*4.3)*(.24+abs(p.x));
   float hairs=hotLine(plane,.0000012)+hotLine(plane+.006,.0000014)*.33;
   float streak=hairs+.17*exp(-70.*abs(plane))+.074*exp(-22.*abs(plane));
   float weight=exp(-l*(1.96+.66*(1.-m)));
   float hot=.36+.84*flare;
   float grid=sin(a*6.+phase*1.5+limb*32.);
   float sheet=beam*(.24+.73*hot)+exp(-limb*4.8)*(.092+.16*grain+.064*grid)*hot;
   vec3 front=mix(vec3(.78,.91,1.),fromTint,.61);
   vec3 tail=mix(vec3(.86,.95,.88),toTint,.73);
   vec3 glint=mix(front,tail,smoothstep(-.21,.21,p.x+.075*cos(a+phase)));
   vec3 c=glint*(sheet*.92+weight*light*.88*smoothstep(.55,.95,s));
   c+=mix(glint,vec3(1.,.974,.88),.4)*streak*weight*(.71+.19*grain);
   c+=vec3(.74,.93,1.)*(beam*flare*1.04+hotLine(limb-.094,.00024)*.22*hot);
   c+=vec3(.87,.56,.29)*hotLine(limb-.048,.00022)*hot*.33;
   shadow=m*(1.-smoothstep(.82,1.085,s));
   return c*m;
}
`;function bt(e,t,r){let i=we(e.domElement),a=e.extensions.has(`EXT_color_buffer_float`),s=new ne,c=new _(-1,1,1,-1,0,1),u=new l(new U(2,2));u.frustumCulled=!1,s.add(u);let d=(e,t)=>new B({vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;
`+e,uniforms:t,depthTest:!1,depthWrite:!1}),f=e=>({value:e}),g=f(new h),v=f(null),y=f(0),b=d(`
   uniform sampler2D image; uniform vec2 px;uniform float first;
   vec3 readLight(vec2 p){
     vec3 c=max(texture2D(image,p).rgb,0.);
     float y=max(c.r,max(c.g,c.b));
     return c*mix(1.,smoothstep(.23,.93,y),first);
   }
   void main(){
     vec2 d=px*.85; vec3 c=readLight(v)*.28;
     c+=.18*(readLight(v+d)+readLight(v-d)+readLight(v+vec2(-d.x,d.y))+readLight(v+vec2(d.x,-d.y)));
     gl_FragColor=vec4(min(c,vec3(5.)),1.);
   }`,{image:v,px:g,first:y}),x=f(null),S=f(1),C=f(1),w=f(new L(0,0,-99)),T=f(null),E=f(0),D=f(1),O=f(0),k=f(0),A=f(1080),j=f(new n(0,0,1,0)),M=f(new N),P=f(new N),F=f(0),I=Array.from({length:4},()=>f(null)),ee=d(Se+yt+`
   uniform sampler2D frame,l0,l1,l2,l3,previous;
   uniform float reveal,aspect;uniform vec3 impact;
   uniform float age,amount,speed,opening,h;
   void main(){
     vec2 d=v-.5;
     float rr=dot(d,d);
     vec2 scale=vec2(aspect,1.);
     vec2 centre=d*scale;
     float dist=length(centre);
     float pull=speed*speed;
     float theta=.145*pull*exp(-dist*1.95);
     vec2 lensed=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*centre;
     lensed*=1.-.15*pull*dist/(.26+dist);
     vec2 offset=(lensed-centre)/scale;
     vec2 fringe=d*(rr*.0038+.0036*speed+.00034);
     vec2 q0=v+offset;
     vec2 struck=v-impact.xy;
     float len=length(struck*scale);
     float dt=age-impact.z;
     float front=.232*(1.-exp(-dt*4.8));
     float pulse=exp(-abs(len-front)*64.)*exp(-5.8*dt)*smoothstep(.0,.034,dt);
     vec2 impulse=struck/(len+.003)*pulse;
     q0+=impulse*.008;
     fringe+=impulse*.0014;
     fringe+=d*min(.007,.008*pull*dist);

     vec2 delta=vec2(0.);
     waterBend(v,delta,fringe);
     q0+=delta;
     float obscure=0.;vec3 refracted=vec3(0.);
     if(bridge.x>.0001)refracted=foldLight(q0,fringe,centre,scale,obscure);
     vec3 centreLight=texture2D(frame,q0).rgb;
     vec3 dispersed=vec3(texture2D(frame,q0+fringe).r,centreLight.g,texture2D(frame,q0-fringe).b);
     // Preserve a white core in fine glints. Very bright particles should
     // not break into independent red and green pixels during a gesture.
     vec3 c=mix(centreLight,dispersed,.55+.30*smoothstep(.17,.42,rr));
     c+=pulse*vec3(.018,.024,.026);
     if(speed>.065){
        vec2 travel=d*(.068*pull)*smoothstep(.0,.73,dist);
        vec3 smear=vec3(0.);
        for(int i=1;i<=5;i++)smear+=texture2D(frame,q0-travel*float(i)*.2).rgb*.2;
        c=mix(c,smear,min(.53,.58*pull));
     }
     vec3 a=texture2D(l0,q0).rgb*.16+texture2D(l1,q0).rgb*.28+texture2D(l2,q0).rgb*.45+texture2D(l3,q0).rgb*.78;
     vec3 streak=vec3(0.);
     for(int i=-1;i<=1;i++){
       float t=float(i);
       streak+=texture2D(l1,v+vec2(t*.024,0.)).rgb/(1.+abs(t));
     }
     c+=(a+streak*vec3(.026,.04,.055))*amount;
     if(bridge.x>.0001)c=c*(1.-.984*obscure)+refracted;
     // Keep black detail and let only the strongest highlights roll off.
     c=max(vec3(0.),c);
     vec3 toe=min(c,.68);
     c=toe+.32*(1.-exp(-max(c-.68,0.)*3.125));
     float y=dot(c,vec3(.23,.66,.11));
     c=mix(vec3(y),c,.855-.017*opening);
     c*=mix(vec3(.86,.99,1.08),vec3(1.03,1.,.98),smoothstep(.06,.6,y));
     c*=1.-(.44-.18*opening)*smoothstep(.10,.49,rr);
     float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     c+=(grain-.5)*(.017+.004*opening)*min(1.,h/650.);
     if(reveal<1.){
       float s=reveal;
       float w=smoothstep(.02,.96,s);
       float ring=smoothstep(-.25,.32,w*1.83-.28-length(d)*1.23);
       // Pull the outgoing view into the tunnel before the new scene opens.
       ring=max(ring,smoothstep(.22,.5,s));
       vec2 q=.5+(q0-.5)*(1.-.69*smoothstep(.04,.53,s));
       vec3 old=texture2D(previous,q).rgb;
       c=mix(old,c,ring);
       c+=vec3(.025,.072,.091)*sin(3.14159*ring);
     }
     gl_FragColor=vec4(c,1.);
   }`,{...i.uniforms,bridge:j,fromTint:M,toTint:P,foldSeed:F,impact:w,aspect:C,previous:x,reveal:S,frame:T,l0:I[0],l1:I[1],l2:I[2],l3:I[3],age:E,amount:D,speed:O,opening:k,h:A}),R=null,z=null,V=[],te=``;function H(){R&&(z||=new p(R.width,R.height,{depthBuffer:!1}),x.value=null,S.value=1,u.material=ee,e.setRenderTarget(z),e.render(s,c),e.setRenderTarget(null),x.value=z.texture)}let re=new h;function ie(){R?.dispose(),R=null,z?.dispose(),z=null,x.value=null,V.forEach(e=>e.dispose()),V=[],te=``}function W(){e.getDrawingBufferSize(re);let n=re.x,r=re.y,i=t.quality===`cinematic`||t.quality===`high`?2:0,s=[n,r,i].join(`/`);if(s===te)return;ie(),te=s;let c=a?m:o;R=new p(n,r,{depthBuffer:!0,type:c,samples:i}),A.value=r,V=[3,6,12,24].map((e,t)=>{let i=new p(Math.max(2,Math.ceil(n/e)),Math.max(2,Math.ceil(r/e)),{depthBuffer:!1,type:c});return I[t].value=i.texture,i}),T.value=R.texture}return{hold:H,strike(e,t,n){w.value.set(.5+e*.5,.5+t*.5,n)},draw(n,a,o,l,d,f,p,m,h){i.update(Math.max(d,h?.bend.value||0)),j.value.x=0,h&&(j.value.set(h.bend.value,h.epoch.value,h.foldAxis.value.x,h.foldAxis.value.y),M.value.copy(h.outgoing.value),P.value.copy(h.incoming.value),F.value=h.seedAngle.value);let _=r.begin();if(t.fx===`off`||t.quality===`performance`){R&&ie(),e.setRenderTarget(_),p?p(a):e.render(n,a),_&&r.draw();return}W(),e.setRenderTarget(R),p?p(a):e.render(n,a);let w=R;if(u.material=b,m){let t=V[0];g.value.set(1/R.width,1/R.height),v.value=R.texture,y.value=0,e.setRenderTarget(t),e.render(s,c),m.plate.value=t.texture,m.size.value.set(R.width,R.height),m.hasPlate.value=1;let r=a.layers.mask,i=e.autoClear;try{a.layers.set(6),e.autoClear=!1,e.setRenderTarget(R),e.render(n,a)}finally{a.layers.mask=r,e.autoClear=i,m.plate.value=null}}for(let t of V)g.value.set(1/w.width,1/w.height),v.value=w.texture,y.value=+(w===R),e.setRenderTarget(t),e.render(s,c),w=t;E.value=o,C.value=a.aspect,S.value=x.value?f:1,k.value=+!!l,O.value=d,D.value=(l?.535:.385)*(t.fx===`low`?.48:t.fx===`high`?1.24:1),u.material=ee,e.setRenderTarget(_),e.render(s,c),_&&r.draw(),i.present(e)},dispose(){i.dispose(),ie(),u.geometry.dispose(),b.dispose(),ee.dispose()}}}var xt=()=>new L,St=new E(new L,1.001),Ct=new M(new L(0,1,0),0);function wt(e,t){let n={id:``,motion:0},i=new A,a=new h,o=new re,s=new F,c=new F,l=xt(),u=xt(),d=xt(),f=xt(),p=``,m=!1,g=0,_=0,v=``;function y(e,t,n,r=!1){!e&&g>0||(!e&&p?_||=.093:_=0,(e||!p)&&(p=e,m=Number.isFinite(t)&&Number.isFinite(n),m&&a.set(t,n),g=e&&r?2.87:0))}function b(){v=n.id=p=``,n.motion=_=g=0}function x(e,t,n){let{flatten:r,spin:f,tilt:p}=e.bin.skin;p?c.copy(p.quaternion).multiply(f.quaternion):c.copy(f.quaternion),s.copy(c).invert();let h=e.root.scale.x;if(o.origin.copy(t.position).sub(e.pos).applyQuaternion(s).multiplyScalar(1/h),o.origin.y/=r,!m)return l.copy(o.origin).normalize(),`surface`;if(i.setFromCamera(a,t),o.direction.copy(i.ray.direction).applyQuaternion(s),o.direction.y/=r,o.direction.normalize(),o.intersectSphere(St,u))return l.copy(u).normalize(),`surface`;let g=e.b.id;if((g===`saturn`||g===`uranus`)&&o.intersectPlane(Ct,d)){let e=d.length();if(e>(g===`saturn`?1.12:1.4)&&e<(g===`saturn`?2.38:2.09))return l.copy(d),`belt`}return n?(l.copy(o.origin).normalize(),`surface`):``}function S(i,a,o,s,c){if(t.fx===`off`||t.reduced||c||t.clean&&(o===`earth`||p===`earth`)){b();return}i=r.clamp(i,0,.06),g>0&&(g=Math.max(0,g-i),g||(p=``)),_>0&&(_=Math.max(0,_-i),_||(p=``));let u=e[p],d=u?.bin?.skin&&(s||p===o)&&u.root.visible?x(u,a,s):``;if(!d||n.id!==p||d!==v)n.id=d?p:``,n.motion=0,v=d;else{let e=Math.min(1,f.distanceTo(l)*.162/Math.max(1e-4,i));n.motion+=(e-n.motion)*-Math.expm1(-i*8.9)}d&&f.copy(l)}return{hover:y,update:S,resonance:n,dispose:b}}var Tt={performance:3,balanced:4,auto:5,high:6,cinematic:7};function Et(e){let t=new Map;function n(){let n=Tt[e.quality]||Tt.auto;for(;t.size>n;){let e=t.keys().next().value,n=t.get(e);t.delete(e),n()}}return{visit(e,r){t.delete(e),t.set(e,r),n()},trim:n,clear(){t.clear()},get size(){return t.size}}}var Dt=86,Ot=e=>3.49*Math.log(.068+e)+.27*Math.sin(8.2*e+.24)-.15;function kt(){let e=Y(57611),t=()=>e()+e()+e()-1.5,n=54500,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*2),o=[1,.76,.48],s=[1,.91,.82],c=[.42,.71,1],l=[1,.32,.46],u=[];for(let n=0;n<134;n++){let r=.186+.63*e();u.push([r,Ot(r)+n%2*Math.PI+t()*.44,e()<.19?l:c])}for(let l=0;l<n;l++){let n=e(),d=l*3,f=e()**6,p,m,h,g,_,v;if(n<.165)p=.205*e()**1.08,m=Q*e(),h=t()*(.108-.33*p),g=e()<.68?o:s,_=f*.78,v=.44;else if(n<.51)p=.03+e()**.68*.93,m=Q*e(),h=t()*(.016+.056*(p-.52)**2),g=e()<.62?s:c,_=f*.52,v=.25;else if(n<.87)p=.08+e()**.81*.84,m=Ot(p)+l%2*Math.PI+t()*(.25+.12/(p+.06))+(e()<.22?1.26:0),h=t()*(.014+.03*p),g=e()<.58?c:e()<.79?s:o,_=f,v=.46;else{let e=u[l%u.length];p=e[0]+t()*.03,m=e[1]+(Ot(p)-Ot(e[0]))*.78+t()*.063,h=t()*.029,g=e[2],_=f,v=.55}let y=1-Math.max(0,p-.62)*2.44;r[d]=Dt*p*Math.cos(m),r[d+1]=Dt*(h+.024*p*p*Math.sin(2*m+.48)),r[d+2]=Dt*p*Math.sin(m)*(n<.165?.66:1);let b=(.38+f*1.41)*v*y;i[d]=b*g[0],i[d+1]=b*g[1],i[d+2]=b*g[2],a[2*l]=_,a[2*l+1]=p}let d=new k;return d.setAttribute(`position`,new H(r,3)),d.setAttribute(`color`,new H(i,3)),d.setAttribute(`seed`,new H(a,2)),d}var At=`
 varying vec2 p;
 uniform sampler2D veil;
 uniform float weight;
 void main(){
    float r=length(p);
    float angle=atan(p.y,p.x);
    float arms=angle-(3.49*log(.068+r)+.27*sin(8.2*r+.24)-.15);
    vec3 current=texture2D(veil,p*1.24+.63).rgb-.5;
    vec3 fog=texture2D(veil,p*2.98+current.gr*.61).rgb-.5;
    vec3 grains=texture2D(veil,p*9.78+fog.br*.18).rgb-.5;
    vec3 dust=texture2D(veil,p*28.12+grains.gb*.33).rgb-.5;
    float gas=clamp(.55+current.b+fog.b*1.38+grains.r*1.31+dust.g*1.11,.01,1.3);
    float knotted=arms+.94*fog.r+.85*grains.b+.26*dust.r;
    float strand=pow(.5+.5*cos(knotted*2.),8.);
    float spine=pow(.5+.5*cos(knotted*2.+.34+grains.r*1.3),55.);
    float wisps=pow(.5+.5*cos(4.*knotted-.53),6.);
    float stream=pow(.5+.5*cos(2.*knotted-2.41+dust.r*2.6),11.);
    float spiral=pow(.5+.5*cos(arms*2.-.24),4.);
    float edge=1.-smoothstep(.53,.99,r+.37*current.g+.21*grains.r);
    float middle=smoothstep(.05,.29,r)*edge;
    float lane=clamp(1.-.87*spine*max(.3,.94-fog.r*2.5),.15,1.);
    vec3 gasTint=mix(vec3(.96,.71,.38),vec3(.33,.65,1.),smoothstep(.03,.56,r+current.r+grains.r));
    float ribbons=.44*strand+.19*wisps+.25*spiral+.265*stream;
    vec3 glow=gasTint*(ribbons*(.22+gas*gas*1.4)+.15*gas)*middle;
    float pink=smoothstep(.18,.42,current.r+grains.r+fog.g*1.7);
    glow+=vec3(1.,.20,.30)*pink*middle*ribbons*gas;
    vec3 warm=vec3(.97,.76,.55),core=vec3(1.22,1.1,.96);
    glow+=warm*(.23+gas*.32)*exp(-r*4.);
    glow+=mix(vec3(1.,.78,.56),vec3(.36,.67,1.),smoothstep(.16,.71,r))*.26*pow(.5+.5*cos(6.*arms+.18+.54*dust.r),7.)*middle*gas;
    glow*=mix(1.,lane,smoothstep(.033,.22,r));
    glow+=vec3(.74,.36,.11)*.48*exp(-length(p*vec2(1.,1.38))*10.);
    glow+=warm*.66*exp(-r*28.)+core*1.55*exp(-r*59.);
    float cover=1.-smoothstep(.45,1.,r);
    gl_FragColor=vec4(glow,weight*cover);
 }
`;function jt(e,t){let n=De(),i=new V(kt(),new B({vertexColors:!0,depthWrite:!1,blending:2,transparent:!0,uniforms:{density:{value:1},weight:{value:0}},vertexShader:`attribute vec2 seed; uniform float density,weight;varying vec3 hue;varying float size;
    void main(){
       float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
       vec4 eye=modelViewMatrix*vec4(position*framing,1.);
       gl_Position=projectionMatrix*eye;
       float k=pow(seed.x,9.);
       size=density*(1.46+1.46*seed.x+5.*k)*clamp(158./max(1.,-eye.z),.93,2.);
       gl_PointSize=size;
       hue=color*weight*(.69+k*.55)*framing;
    }`,fragmentShader:`varying vec3 hue;varying float size;
    void main(){
      vec2 p=gl_PointCoord-.5;
      float r=dot(p,p);
      float flux=exp(-r*min(68.,size*5.+7.))+.19*exp(-r*17.);
      gl_FragColor=vec4(hue,flux);
    }`}));i.renderOrder=-6,i.onBeforeRender=e=>{let n=t.fx===`low`||t.quality===`performance`||t.fx===`off`,a=i.material.uniforms;i.geometry.setDrawRange(0,n?26500:54500),a.weight.value=i.material.opacity,a.density.value=r.clamp(e.domElement.height/960,.84,1.42)};let a=new B({side:2,forceSinglePass:!0,transparent:!0,depthWrite:!1,uniforms:{weight:{value:0},veil:{value:n}},vertexShader:`varying vec2 p;
    void main(){
      float framing=clamp(1.48*projectionMatrix[1][1]/projectionMatrix[0][0],.54,1.);
      p=(uv-.5)*vec2(2.,-2.);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position*framing,1.);
    }`,fragmentShader:At});a.addEventListener(`dispose`,()=>n.dispose());let o=new l(new U(172,172),a);return o.rotation.x=-Math.PI/2,o.renderOrder=-7,o.onBeforeRender=()=>{a.uniforms.weight.value=a.opacity},e.add(i,o),i}function Mt(e,t){let n=94e3,r=Y(23342),i=new Float32Array(n*3),a=new Float32Array(n*2);for(let e=0;e<n;e++){let t=r(),n=t<.55?3.06+r()**1.45*19:t<.78?14.9+(r()+r()-1)*2.1:14+r()*28;i.set([n,r()*Q,(r()+r()+r()-1.5)*(.16+.054*n)],e*3),a.set([r(),r()],e*2)}let o=new k;o.setAttribute(`position`,new H(i,3)),o.setAttribute(`seed`,new H(a,2));let s=X(1),c=X(-4),l=X(Z(0,0,0)),u=X(0),d=new V(o,new B({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:t,gain:s,radius:c,focusPoint:l,impulse:u},vertexShader:`
   attribute vec2 seed;uniform float time,gain,radius,impulse;uniform vec3 focusPoint;
   varying float intensity; varying vec3 col;
   void main(){
     float r=position.x,a=position.y+time*(.16/sqrt(r)+seed.y*.003);
     float settling=1.-smoothstep(9.,41.,r);
     float arc=.5+.5*cos(r*1.63-a*3.+.35*sin(a*4.+.84*r)+time*.077);
     float cold=smoothstep(3.,22.,r);
     float contour=exp(-abs(radius-r)*4.2);
     float h=position.z*(1.+.2*sin(6.*a-.13*time));
     vec3 pos=vec3(r*cos(a),h,r*sin(a));
     pos.y+=.5*cos(2.*a+r*.26)*cold;
     float pulse=exp(-abs(length(pos-focusPoint)-mod(time*5.,8.))*.71)*impulse;
     vec4 eye=modelViewMatrix*vec4(pos,1.);
     gl_Position=projectionMatrix*eye;
     float rare=seed.x*seed.x*seed.x*seed.x;
     gl_PointSize=clamp((.95+rare*1.91+contour*1.88)*62./max(1.,-eye.z),.84,8.);
     col=mix(vec3(1.,.62,.37),vec3(.37,.68,.96),cold);
     col=mix(col,vec3(.87,.96,1.),seed.y*.47);
     intensity=gain*settling*(.18+.8*rare)*(.092+.26*arc*arc+contour+pulse*.6);
     intensity*=.83+.17*sin(a*5.+seed.y*17.+time);
   }`,fragmentShader:`varying float intensity; varying vec3 col;
    void main(){vec2 s=gl_PointCoord-.5;gl_FragColor=vec4(col,intensity*exp(-dot(s,s)*13.));}`}));d.frustumCulled=!1,e.add(d);let f=Ce(`#ff9055`,44,19,.18),p=Ce(`#d2edf9`,60,.46,.36);e.add(f,p),f.position.set(0,0,-.21),p.position.set(0,.11,-.31);let m=Ce(`#90d6ff`,8,8,.34);return e.add(m),{update({overview:e,flight:r,settings:i,node:a,dt:o}){if(d.visible=f.visible=p.visible=(e||r)&&i.fx!==`off`,!d.visible){m.visible=!1;return}let h=a?.b.track||-1,g=o?1-Math.exp(-o*6):1;c.value=h,u.value+=(Number(!!a)-u.value)*g,a&&l.value.copy(a.pos),s.value=(e?.88:.24)*(i.fx===`low`?.61:1),d.geometry.setDrawRange(0,i.quality===`performance`?24e3:innerWidth<750?45e3:n),f.material.opacity=.25*s.value,p.material.opacity=s.value*(.39+.1*Math.cos(t.value*.74)),m.visible=!!a&&e,m.visible&&(m.position.copy(a.pos),m.scale.setScalar(a.b.r*9),m.material.opacity=u.value*.67)}}}var Nt=`
 uniform vec3 earth;
 uniform vec2 px;
 uniform float head;
 vec3 pointOnPath(vec3 start, float u) {
   vec3 chord=earth-start;
   float span=length(chord);
   if(span<.01){
     float a=u*6.2831853;
     return earth+vec3(2.16*cos(a),1.22*sin(a)+.43*cos(a),-1.72*sin(a));
   }
   vec3 rise=vec3(.08*chord.z, 2.18+.216*span, -.08*chord.x);
   return mix(start,earth,u)+4.*u*(1.-u)*rise;
 }`;function Pt(e,r,i){let o=new a;o.name=`Mission returns`,o.visible=!1,e.add(o);let s={earth:{value:r.earth.pos},origin:{value:new L},px:{value:new h},head:{value:.5},reveal:{value:1},density:{value:1}},c={uniforms:s,transparent:!0,depthTest:!0,depthWrite:!1,blending:2},u=new I().copy(new U(1,2,96)),d=new t(new Float32Array(4*Object.keys(r).length),4);d.setUsage(y),u.setAttribute(`originKind`,d),u.instanceCount=0;let f=new l(u,new B({...c,side:2,forceSinglePass:!0,vertexShader:Nt+`
     attribute vec4 originKind;
     varying vec3 coord;
     void main(){
       float u=position.x+.5;
       vec4 here=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u),1.);
       vec4 nextP=projectionMatrix*modelViewMatrix*vec4(pointOnPath(originKind.xyz,u+.001),1.);
       vec2 chord=(nextP.xy*here.w-here.xy*nextP.w)/px;
       vec2 across=vec2(-chord.y,chord.x)/max(.00001,length(chord));
       float side=position.y*3.;
       here.xy+=across*side*px*here.w;
       coord=vec3(u,side,originKind.w);
       gl_Position=here;
     }`,fragmentShader:`
     varying vec3 coord;
     uniform float head,reveal;
     void main(){
       float d=abs(coord.y);
       float selected=step(1.5,coord.z);
       float finished=step(.5,coord.z)*(1.-selected);
       float wake=smoothstep(-.01,.02,head-coord.x)*(1.-smoothstep(.02,.24,head-coord.x));
       vec3 pearl=mix(vec3(1.,.63,.28),vec3(.86,.96,1.),smoothstep(.48,1.,coord.x));
       vec3 color=mix(mix(vec3(.45,.68,.86),vec3(.51,.93,.86),finished),pearl,selected);
       float stroke=exp(-d*d*2.21);
       float light=selected*(.45+.38*wake);
       float ink=stroke*(.16+.07*finished+light)+exp(-d*d*.46)*light*.15;
       float lift=mix(1.,1.-smoothstep(reveal-.08,reveal+.01,coord.x),selected);
       float dart=selected*exp(-abs(coord.x-reveal)*32.)*exp(-d*d*.41);
       gl_FragColor=vec4(color,ink*lift+dart*.39);
     }`}));f.frustumCulled=!1;let p=new n;f.onBeforeRender=e=>{e.getCurrentViewport(p);let t=s.density.value=e.getPixelRatio();s.px.value.set(2*t/p.z,2*t/p.w)};let m=Y(708),g=new Float32Array(120);for(let e=1;e<40;++e)g[e*3]=.01+.19*m(),g[e*3+1]=m()+m()-1,g[e*3+2]=m()+m()-1;let _=new k;_.setAttribute(`position`,new H(g,3));let v=new V(_,new B({...c,vertexShader:Nt+`
     uniform vec3 origin;
     uniform float density;
     varying float beacon,signalStrength;
     void main(){
       float u=head-position.x;
       beacon=1.-step(.001,position.x);
       vec4 p=projectionMatrix*modelViewMatrix*vec4(pointOnPath(origin,max(0.,u)),1.);
       p.xy+=px*position.yz*(2.+38.*position.x)*p.w;
       gl_Position=p;
       gl_PointSize=density*mix(2.2,19.,beacon);
       signalStrength=smoothstep(.0,.12,u)*(1.-smoothstep(.87,1.,u))*(1.-smoothstep(.0,.21,position.x));
     }`,fragmentShader:`
     varying float beacon,signalStrength;
     void main(){
       vec2 pos=gl_PointCoord-.5;
       float r=dot(pos,pos);
       float glow=exp(-r*29.)*.32+exp(-r*380.)*1.39;
       float alpha=mix(.72*exp(-r*12.),glow,beacon)*signalStrength;
       gl_FragColor=vec4(mix(vec3(1.,.63,.29),vec3(1.,.986,.91),exp(-r*140.)),alpha);
     }`}));v.frustumCulled=!1,v.renderOrder=1,o.add(f,v);let b=[],x=null,S=.3,C=!0;function w(e){let t=new Set(Array.isArray(e?.saved)?e.saved:[]),n=new Set(Array.isArray(e?.done)?e.done:[]),i=Object.hasOwn(r,e?.active)?r[e.active]:null;i!==x&&(S=.06,s.reveal.value=0),x=i,b=[];for(let e of Object.values(r)){let r=e.b.id;(e===x||t.has(r)||n.has(r))&&b.push({node:e,kind:e===x?2:+!!n.has(r)})}u.instanceCount=b.length,v.visible=!!x,C=!0}let T=e=>w(e.detail);return w(window.atlasPaths),window.addEventListener(`atlas:paths`,T),{update(e,t,n){if(o.visible=!!(e&&b.length),!o.visible){C=!0;return}if(C||n){for(let e=0;e<b.length;e++){let{node:t,kind:n}=b[e],r=t.pos;d.setXYZW(e,r.x,r.y,r.z,n)}d.needsUpdate=!0,C=!1}if(!x)return;s.origin.value.copy(x.pos);let r=i.reduced||i.fx===`off`;r||(S=(S+t*.192)%1),s.reveal.value=r?1.12:Math.min(1.12,s.reveal.value+t*1.52),s.head.value=r?.56:S,_.setDrawRange(0,r?1:i.fx===`low`?15:40)},dispose(){window.removeEventListener(`atlas:paths`,T),ye(o)}}}function Ft(e,t,n){let i=new a;e.add(i);let o=Et(n),u={},d=[],p=[],m=Y(153),h=()=>m()+m()+m()-1.5,_=null,v=!1,y=!1,b=new a;i.add(b);let x=Mt(b,t),C=new l(new j(1.1,1.108,112),new S({color:12124159,transparent:!0,opacity:.64,side:2,depthWrite:!1}));i.add(C);for(let e of ce){let t=new a;t.scale.setScalar(e.r),i.add(t);let n=e.angle*Math.PI/180,r=Z(e.track*Math.cos(n),0,e.track*Math.sin(n));e.parent&&r.add(u[e.parent].root.position),t.position.copy(r);let o=be(t,new q(1,36,20),new w({color:e.tint,emissive:e.tint,emissiveIntensity:e.id===`sun`?1:.08}));if(u[e.id]={root:t,bin:null,b:e,pos:t.position,phase:n,placeholder:o},e.track){let t=new s(new k().setFromPoints(Array.from({length:280},(t,n)=>Z(e.track*Math.cos(n*Q/280),0,e.track*Math.sin(n*Q/280)))),new g({color:e.parent?10861243:10928072,opacity:e.parent?.21:.245,transparent:!0,depthWrite:!1}));e.parent&&t.position.copy(u[e.parent].root.position),i.add(t),d.push({line:t,b:e})}let c=new l(new q(1.03,14,10),xe(`#fff`));c.visible=!1,c.userData.id=e.id,t.add(c),p.push(c)}let E=wt(u,n),D=Pt(i,u,n),A=new O(16773340,2);A.position.set(-6,6,9),i.add(A,new P(16777215,.12));let M=new f(new ee(1,0),new c({roughness:.96,flatShading:!0}),2e3),I=new T;for(let e=0;e<M.count;e++){let t=Q*m(),n=15.55+h()*1.23,r=.012+m()**5*.089;I.position.set(n*Math.cos(t),h()*.73,n*Math.sin(t)),I.rotation.set(m()*6,m()*6,m()*6),I.scale.set(r,r*(.52+m()*.6),r*(.51+m()*.82)),I.updateMatrix(),M.setMatrixAt(e,I.matrix),M.setColorAt(e,new N().setHSL(.09+m()*.05,.22,.42+m()*.38))}b.add(M);let L=new a;e.add(L);let R=jt(L,n);L.visible=!1;let z=Ce(`#7cadff`,14,14,.32);u.earth.root.add(z);let B=Ce(`#fdb570`,12,9,.64);u.sun.root.add(B);function V(e,t){if(v){t.dispose();return}let n=u[e];if(n.placeholder.visible=!1,n.bin=t,n.root.add(t.group),e===`saturn`||e===`uranus`){let r=e===`saturn`,i=new l(new j(r?1.12:1.4,r?2.38:2.09,84).rotateX(Math.PI*.5),new S({side:2}));i.quaternion.copy(t.skin.tilt.quaternion),i.visible=!1,i.userData.id=e,n.root.add(i),p.push(i)}}async function te(e,t){if(y)return;y=!0,_=e.saturnPass;for(let r of ce.filter(e=>e.id!==`earth`)){let i=e.createBody(r.id,{quality:n.quality,reduced:n.reduced,onAsset:t,onDetail:o.visit});V(r.id,i)}let r=await Oe();if(v){r.dispose(),r.earth.material.dispose(),r.earth.geometry.dispose();return}let i=r.earth;i.rotation.set(.35,-1.3,.12,`XYZ`);let a=r.uniforms.sun.value,s=new F;V(`earth`,{group:i,skin:{ball:i,spin:i,flatten:1,u:r.uniforms},mode(){},illuminate(e){a.copy(e).applyQuaternion(s.copy(i.quaternion).invert()).normalize()},umbra(e){e?r.uniforms.umbra.value.copy(e).applyQuaternion(s):r.uniforms.umbra.value.setScalar(0)},update(e,t,n){i.rotation.set(.35,-1.3+e*.019,.12),r.uniforms.drift.value=e*21e-5,a.copy(n).applyQuaternion(s.copy(i.quaternion).invert()).normalize()},dispose(){r.dispose(),i.material.dispose(),i.geometry.dispose()}})}function ne(e,t=1){let n=u[e];return n.pos.clone().add(Z(.05,.35,t).multiplyScalar(n.b.r))}let H=Z(0,0,1),re=Z(-.84,.5,-.09).normalize(),ie=``,U=0,W=null,G=!1;function K(e){if(!(e===W&&G&&e!==null)){if(e==null)W=null;else{W=e,G=!0,U=0;for(let e of Object.values(u)){let t=e.b;if(!t.period)continue;let n=ue(t,W);e.phase=n,e.pos.set(t.track*Math.cos(n),0,t.track*Math.sin(n)),t.parent&&e.pos.add(u[t.parent].pos)}}}}function J(e,t,i,a,{overview:s=!1,flight:c=!1,signal:l=null,peer:f=``,transfer:p=null,eclipse:m=!1,context:h=``,showRing:g=!0,galactic:_=0,spin:v=0,science:y=!1}={}){o.trim();let S=u[i],w=s?1:c?.24:0,T=n.reduced?0:e;v&&(U+=t*v*.42);for(let e of Object.values(u)){let r=e.b,o=S===e||f===e.b.id;if(r.track&&v){let t=e.phase+U*(r.parent?.48:1/Math.sqrt(r.track));e.pos.set(r.track*Math.cos(t),0,r.track*Math.sin(t)),r.parent&&e.pos.add(u[r.parent].pos)}let d=o||!s&&S?.b.parent===r.id;if(!e.restore){let a=s||o||h===`scale`?1:r.parent===i?.62:S?.b.parent===r.id?.55:.027,c=n.reduced||!t||!e.lens||h?1:1-Math.exp(-6*t);e.lens=(e.lens??1)+(a-(e.lens??1))*c,e.root.scale.setScalar(e.lens*r.r)}if(e.root.visible=!_||_<.6,h===`earthrise`&&![`moon`,`earth`].includes(r.id)&&(e.root.visible=!1),m&&(e.root.visible=!1),e.bin&&e.root.visible){if(H.copy(e.pos).negate().normalize(),!y){if(d?(H.copy(re),H.z+=r.id===`saturn`?.105:r.id===`earth`?.04:.295,(h===`surface`||h===`storm`||h===`site`)&&(H.z+=.26)):H.y+=.245,l&&(r.id===l.subject||r.id===`earth`)){let t=e.key??=Z();t.set(-.84,.56,l.wild?-.38:.18).applyQuaternion(a.quaternion).normalize(),H.lerp(t,l.blend*(l.wild?.79:.64))}if(p&&(o||f===r.id)){let{direction:e,k:t,q:n}=p,i=r.id===f?e:-e,a=p.light.set(i,.19*i+.09,-.14).applyQuaternion(n);H.lerp(a,t*.86)}H.normalize()}e.lastLight||=H.clone(),c&&t&&!h&&!y&&!G&&!n.reduced&&H.lerp(e.lastLight,Math.exp(-6.4*t)).normalize(),e.lastLight.copy(H),e.bin.update(T,t,H,+!!d)}}D.update(s&&!l&&!c&&!m&&!h&&!_,t,v||G),G=!1,b.visible=!l&&!f&&!m&&!h&&(!S||s||c),x.update({overview:s,flight:c,settings:n,node:u[ie],dt:t}),M.rotation.y=T*.009;for(let{line:e,b:n}of d){n.parent&&e.position.copy(u[n.parent].pos),e.visible=!f&&g&&w>0&&!m;let i=(ie===n.id?.84:n.parent?.11:ie?.1:.25)*w*(1-.86*(l?.blend||0));e.material.opacity=t?r.damp(e.material.opacity,i,7,t):i}if(E.update(t,a,i,s,!!(c||h||_||m)),C.visible=!!ie&&s&&(n.reduced||n.fx===`off`),C.visible){let e=u[ie];C.position.copy(e.pos),C.quaternion.copy(a.quaternion),C.scale.setScalar(e.b.r*1.14)}L.visible=_>0,R.material.opacity=.61*_,L.rotation.y=e*.006,z.visible=s,B.visible=s}return{group:i,nodes:u,objects:p,setDay:K,setup:te,update:J,galaxy:L,place:ne,resonance:E.resonance,hover(e,t,n,r){ie=e,E.hover(e,t,n,r)},pass(e){return _?.(e)},mode(e,t){u[e]?.bin?.mode(t)},dispose(){v=!0,E.dispose(),o.clear(),D.dispose();for(let e of Object.values(u))e.bin?.dispose()}}}var{smoothstep:It,lerp:Lt}=r,Rt=Math.PI*2,zt=(e,t,n)=>It(e,t,n),Bt=e=>[`saturn`,`uranus`].includes(e.id);function Vt(e,t,n){if(!e||!t||e.id===t.id)return null;let r=(t.index-e.index+n)%n,i=r===n/2?Math.sign(t.index-e.index):r>n/2?-1:1,a=e=>new N(e.tint).convertLinearToSRGB(),o=Math.min(r,n-r)/Math.max(1,n/2);return{a:e,b:t,direction:i,light:new L,source:a(e),target:a(t),duration:2.38+.39*o,tilt:.248+.128*Math.sin((t.index+e.index)*.87),phase:Rt*(.11*e.index+.137*t.index)}}function Ht(e,t,n,r){let{direction:i,tilt:a}=e.fold,o=a+.24*(.5-n)+zt(1/r,1.02,1.5)*1.02,s=Math.sin(Math.PI*n),c=new C,l=new F,u=new F;l.setFromRotationMatrix(c.lookAt(e.from,e.look,e.up)),u.setFromRotationMatrix(c.lookAt(t.eye,t.center,t.up));let d=l.clone().slerp(u,zt(n,.12,.88));d.multiply(new F().setFromAxisAngle(new L(0,0,1),i*s*s*-.31));let f=e.from.clone().lerp(t.eye,zt(n,0,1));return{eye:f,center:new L(0,0,-1).applyQuaternion(d).add(f),up:new L(0,1,0).applyQuaternion(d),fov:Lt(e.fov,t.fov,zt(n,0,1))+s*s*12,a:l,b:u,angle:o,orientation:d,dest:t}}function Ut(e,t){let n=new h,i=new L,a=i.clone(),o=new F,s=e=>({value:e}),c={bend:s(0),foldAxis:s(n),epoch:s(0),ratio:s(1),grain:s(1),outgoing:s(new N),incoming:s(new N),seedAngle:s(0)},l=Y(321732),u=8192,d=new Float32Array(u*3);for(let e=0;e<d.length;e++)d[e]=l();let f=new k;f.setAttribute(`position`,new H(d,3));let p=new V(f,new B({uniforms:c,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,vertexShader:`
   uniform float bend,epoch,ratio,grain,seedAngle;
   uniform vec3 outgoing,incoming;
   uniform vec2 foldAxis;
   varying vec3 light;
   varying float fade;
   void main(){
     float f=position.x,seed=position.z;
     float orbit=position.y*6.283185+seedAngle;
     float age=epoch-.5;
     float radius=.11+.92*f*f;
     float winding=orbit+age*(.76+.91/(radius+.067));
     float angle=winding+.21*sin(orbit*4.+radius*3.);
     vec3 p=vec3(cos(angle)*radius,(seed-.5)*(.025+.23*radius),sin(angle)*radius);
     // Turn the disk through edge-on. An inclined family shears away from it.
     float k=.24*sin(epoch*6.283185)+.062;
     if(seed>.84){p.y=(seed-.92)*.31;k+=.07+1.13*pow(f,2.);}
     float z=p.z*cos(k)-p.y*sin(k);
     float y=p.y*cos(k)+p.z*sin(k);
     vec2 q=vec2(p.x,y);
     float lens=1./(1.21-.78*z);
     q*=lens;
     q.y+=.034*sin(q.x*5.+seedAngle+age*4.)*f;
     q*=.48+.67*bend;
     q=mat2(foldAxis.x,foldAxis.y,-foldAxis.y,foldAxis.x)*q;
     q+=vec2(-foldAxis.y,foldAxis.x)*.037*sin(epoch*6.283185);
     gl_Position=vec4(2.*q/vec2(ratio,1.),0.,1.);
     float rare=pow(fract(seed*38.),19.);
     float spot=pow(.5+.5*sin(winding*3.+seedAngle+4.*age),3.);
     gl_PointSize=clamp(grain*(1.2+rare*3.1)*lens,1.,10.);
     light=mix(outgoing,incoming,smoothstep(-.6,.6,p.x));
     light=mix(light,vec3(.74,.94,1.),.21+rare*.5);
     fade=bend*(.23+.66*spot)*(.18+.72*rare+.18*seed)*smoothstep(-.73,.11,z);
   }`,fragmentShader:`varying vec3 light;varying float fade;
   void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(light,fade*exp(-16.*dot(d,d)));}`}));p.visible=!1,p.frustumCulled=!1,p.renderOrder=50,e.add(p);let m=[];function g(){for(let e of m)e.root.position.copy(e.pos),e.root.scale.copy(e.scale),e.root.visible=e.visible;m.length=0}function _(e,t,r,s,c,l){let u=t<0,d=u?c:1-c,f=u?r.from:s.dest.eye,p=u?i:a,m=e.b.r;p.subVectors(e.root.position,f).applyQuaternion(o.copy(u?s.a:s.b).invert());let h=zt(d,0,.68),g=zt(d,.45,.81),_=(.745-.176*zt(1/l,1.1,1.64))*h+(.62+l*.66)*g,v=Math.min(1,l*1.44),y=(Bt(e.b)?.267:.384)*v,b=2*Math.tan(s.fov*Math.PI/360),x=m*Math.sqrt(1+1/(y*b)**2),S=t*_*x*b,C=.061*Math.sin(2*Math.PI*c)*x*b,w=zt(d,.01,.49),T=Math.max(.01,-p.z),E=Lt(T,x,w);p.x=(p.x/T*(1-w)+(n.x*S-n.y*C)/x)*E,p.y=(p.y/T*(1-w)+(n.y*S+n.x*C)/x)*E,p.z=-E,e.root.position.copy(p.applyQuaternion(s.orientation)).add(s.eye),e.root.scale.setScalar(m),e.root.visible=d<.82}function v(e,i,a,o,s,l){let{fold:d}=e,h=zt(o,.05,.48)*(1-zt(o,.51,.94)),g=t.fx;n.set(Math.cos(i.angle),Math.sin(i.angle)).multiplyScalar(d.direction),c.bend.value=h*(g===`off`?0:g===`low`?.62:1),c.epoch.value=o,c.ratio.value=s,c.grain.value=r.clamp(l/680,.8,2.25),c.outgoing.value.copy(d.source),c.incoming.value.copy(d.target),c.seedAngle.value=d.phase,f.setDrawRange(0,g===`low`||t.quality===`performance`?2380:u),p.visible=c.bend.value>.001;let v=zt(o,0,.17)*(1-zt(o,.83,1));for(let t of Object.values(a)){let n=t.root,r=t.foldPose??={root:n,pos:new L,scale:new L};r.visible=n.visible,r.pos.copy(n.position),r.scale.copy(n.scale),m.push(r),t.b.id===d.a.id||t.b.id===d.b.id?_(t,t.b.id===d.a.id?-1:1,e,i,o,s):v>.998?n.visible=!1:n.scale.multiplyScalar(1-v)}return c}return{compose:v,restore:g,reset(){p.visible=!1,c.bend.value=0}}}var Wt=`
 uniform float elapsed, power, progress, ratio, gate, roll, advance, tint, insertion;
 uniform vec2 bearing;
 const float PI=3.14159265;
 const float TAU=6.2831853;
 mat2 spin2(float a){float x=cos(a),y=sin(a);return mat2(x,y,-y,x);}
 vec2 dir(float a){return vec2(cos(a),sin(a));}
 vec2 drift(float z){
    float t=elapsed*.86;
    return (bearing+gate*vec2(.114*sin(t+z*.22),.13*cos(t*.82+.25*z)))*smoothstep(.1,7.,z);
 }
 vec4 project(vec3 p){
    return vec4((p.xy+drift(p.z)*p.z)/vec2(ratio,1.),.1,p.z);
 }
 float vein(float a,float z){
    return .53*sin(3.*a+.32*z+elapsed*.95)+.31*cos(5.*a-.71*z-elapsed*.37)+.16*cos(8.*a-.45*z+elapsed);
 }
 vec3 iridescence(float w){
    vec3 cool=mix(vec3(.15,.53,.96),vec3(.36,.23,.84),tint);
    return mix(mix(cool,vec3(.67,1.,.94),smoothstep(.1,.67,w)),vec3(1.,.59,.27),smoothstep(.79,1.,w));
 }
`,Gt=e=>({value:e}),Kt=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function qt(e,n){let r=Y(6502),i=new a;e.add(i);let o={elapsed:X(),power:X(),ratio:X(1),gate:X(),progress:X(),roll:X(),advance:X(),tint:X(),insertion:X(),bearing:Gt(new h)};function s(e,t,n,r,a=2){let s=new B({uniforms:o,vertexShader:Wt+t,fragmentShader:Wt+n,transparent:!0,blending:a,depthTest:!1,depthWrite:!1,side:2,forceSinglePass:!0}),c=new l(e,s);return c.renderOrder=r,c.frustumCulled=!1,i.add(c),c}let c=s(new U(2,2),`
 varying vec2 point;
 void main(){
   point=position.xy*vec2(ratio,1.)-drift(17.);
   gl_Position=vec4(position.xy,0.,1.);
 }`,`
 varying vec2 point;
 void main(){
   vec2 p=point;
   float a=atan(p.y,p.x+.00001),d=length(p);
   float arrive=smoothstep(.48,.88,progress);
   float radius=.077+.043*(1.-gate)+arrive*arrive*.65;
   // A real break-through. The rim clears the viewport before the last
   // particles coast to rest, even on an ultrawide display.
   float release=smoothstep(.525,.82,progress);
   radius=mix(radius,.077+release*mix(1.95,1.18*length(vec2(ratio,1.)),release),insertion);
   float x=a+roll-.5*advance;
   float warp=sin(3.*x+advance*.35)*.017+cos(2.*x-.1*advance)*.032;
   float edge=d-radius*(1.+warp);
   float streak=pow(.5+.5*sin(x+.45),3.);
   float heat=.22+.58*streak+.25*(.5+.5*cos(10.*x+72.*edge));
   float horizon=exp(-abs(edge)*175.)*.82+exp(-abs(edge)*37.)*.55;
   float core=exp(-length(vec2(p.x,p.y*3.8))*8.);
   float halo=exp(-abs(edge)*6.5);
   vec3 c=vec3(.002,.005,.016)+vec3(.046,.13,.22)*halo;
   c+=heat*horizon*mix(vec3(.23,.68,1.1),vec3(1.46,.78,.28),streak);
   c+=vec3(.38,.77,.96)*(.22+heat*.8)*exp(-abs(edge)*740.);
   c+=vec3(.6,.73,.96)*core*(.16+.6*arrive);
   c+=vec3(.7,.93,1.)*exp(-abs(p.y+.055*p.x)*540.-abs(p.x)*3.8)*(.15+arrive);
   c+=vec3(.97,.96,.81)*exp(-d*168.)*(.45+1.4*arrive);
   float openness=1.-smoothstep(.5,.79,progress)*(1.-smoothstep(-.11,.05,edge));
   openness=mix(openness,1.-smoothstep(.525,.612,progress)*(1.-smoothstep(-.052,.028,edge)),insertion);
   gl_FragColor=vec4(c,gate*openness);
 }`,81,1),u=s(new U(1,1,248,132),`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float z=.28+18.*pow(uv.y,1.83);
   float a=uv.x*TAU;
   float n=vein(a,z);
   float angle=a+.142*z+roll+.102*sin(z*.66+elapsed)+.084*n;
   float r=1.27+.27*n+.1*cos(7.*a+z*.76)+.054*cos(18.*a-.75*z+elapsed);
   r+=.11*sin(2.6*z+advance*1.55+2.*a);
   r*=1.+.34*(1.-gate)+.95*smoothstep(.58,.9,progress);
   r+=insertion*z*1.9*smoothstep(.552,.819,progress);
   sheet=vec2(a,z);
   pos=vec3(dir(angle)*r,z);gl_Position=project(pos);
 }`,`
 varying vec3 pos;varying vec2 sheet;
 void main(){
   float a=sheet.x,z=sheet.y,t=elapsed;
   float field=vein(a,z);
   float w=a+field*.108+.063*cos(z*.73+2.*a+t);
   float q=z+advance;
   float sine=sin(w*21.+4.*field+.74*sin(z*.64+3.*a+t));
   float stripe=.5+.5*cos(7.*w+2.*field);
   float rib=pow(.5+.5*sin(q*2.87+3.*a+field*1.17),11.);
   float filament=abs(sine);
   float fibre=exp(-filament*11.)*(1.-smoothstep(.08,.95,fwidth(sine)));
   float marble=.5+.5*cos(47.*w+5.*sin(12.*a+z*.32+t)+z*.74);
   vec3 N=normalize(cross(dFdx(pos),dFdy(pos)));
   float rim=pow(1.-min(1.,abs(dot(normalize(pos),N))),3.);
   float energy=.48+.52*sin(5.*a+field+z*.34+elapsed*.76);
   vec3 dye=iridescence(.45+.37*sin(w*3.-.11*z+elapsed*.34)+.21*field);
   float light=(.045+.17*stripe+.105*marble)*(.46+rim);
   light+=fibre*(.16+.39*stripe)+.21*pow(max(0.,stripe),11.)+.24*rib*stripe;
   float depth=smoothstep(.24,.86,z)*(1.-smoothstep(10.,18.,z));
   gl_FragColor=vec4(dye*light,gate*depth*(.26+.71*energy)*.82);
 }`,82);function d(e,n){let i=new I,a=new U(1,1,1,n);i.index=a.index,i.attributes=a.attributes;let o=new Float32Array(e*4);for(let e=0;e<o.length;e++)o[e]=r();return i.setAttribute(`seed`,new t(o,4)),i.instanceCount=e,i}let f=s(d(520,76),`
 attribute vec4 seed;
 varying vec4 pigment;varying float side;
 void main(){
   float a=TAU*seed.x;
   float z=.3+16.5*pow(uv.y,1.65);
   float n=vein(a,z);
   float angle=a+roll+.14*z+.13*n+.03*sin(z*1.65+5.*a+elapsed);
   float width=(.0012+.009*pow(seed.y,9.))*(1.+z*.17);
   side=uv.x*2.-1.;
   float r=(.96+.24*n+.17*seed.z+.08*cos(z*.71+seed.y*2.))
    *(1.+.44*(1.-gate)+smoothstep(.58,.88,progress));
   r+=insertion*z*1.87*smoothstep(.556,.825,progress);
   vec2 p=dir(angle)*r+dir(angle+1.14)*width*side;
   float bell=.5+.5*cos((z+advance)*(.55+.19*seed.y)+seed.w*21.);
   float light=.017+.25*pow(bell,6.)+.26*pow(seed.w,6.);
   float edge=smoothstep(.38,1.21,z)*(1.-smoothstep(10.,16.,z));
   pigment=vec4(iridescence(seed.z),light*gate*edge*(.6+.4*sin(3.*a+elapsed+z*.33)));
   gl_Position=project(vec3(p,z));
 }`,`
 varying float side;varying vec4 pigment;
 void main(){gl_FragColor=vec4(pigment.rgb,pigment.a*(1.-abs(side)));}
 `,83),p=s(d(5200,5),`
 attribute vec4 seed;varying vec4 pigment;varying vec2 coord;
 void main(){
   float k=seed.w;
   float life=fract(seed.z+advance*(.086+.038*seed.x));
   float z=.075+(1.-life)*8.5;
   float tail=uv.y*power*(.11+.95*pow(k,5.))*(.56+gate*.8);
   float depth=z+tail;
   float a=seed.x*TAU+roll*.65+gate*(depth*.054+.047*sin(depth*.93+seed.y*TAU));
   float r=.16+2.9*pow(seed.y,.73);
   float driftOut=smoothstep(.54,.94,progress)*insertion;
   a+=driftOut*(.52+.45*seed.y)+tail*driftOut*.74;
   r+=driftOut*depth*.39;
   vec2 pos=dir(a)*r;
   float w=(.00041+.00148*pow(k,7.))*(.33+depth*.4)*(1.+1.1*driftOut);
   pos+=dir(a+1.57)*w*(2.*uv.x-1.);
   float density=smoothstep(.01,.18,life)*(1.-smoothstep(.937,1.,life));
   float light=power*power*(.13+.83*pow(k,4.))*(.44+.64*life);
   vec3 col=iridescence(fract(seed.y*10.));
   pigment=vec4(mix(col,vec3(.93,.99,1.),.18+.5*k),density*light);
   coord=uv;gl_Position=project(vec3(pos,depth));
 }`,`
 varying vec4 pigment;varying vec2 coord;
 void main(){
    float v=1.-abs(2.*coord.x-1.);
    gl_FragColor=vec4(pigment.rgb,pigment.a*v*(1.-coord.y)*smoothstep(0.,.055,coord.y)*1.7);
 }`,84),m=s(d(176,32),`
 attribute vec4 seed;varying vec4 dye;varying vec2 coord;
 void main(){
   float p=smoothstep(.51,.987,progress);
   float coast=1.-(1.-p)*(1.-p);
   float span=pow(seed.z,4.);
   float j=uv.y*(.025+.69*span)*(1.-p*.78);
   float phase=seed.x<.5?-.47:2.67;
   float a=phase+coast*1.77-j*1.8+seed.z*.38+(seed.w-.5)*(.11+.6*p);
   float reach=.06+(.39+1.48*seed.y)*coast;
   float radius=reach*exp(-.75*j)*(1.+.06*sin(a*4.+seed.z));
   vec2 axis=dir(a);
   float side=uv.x*2.-1.;
   float thick=(.00125+.0036*pow(seed.w,9.))*(.65+.75*radius);
   vec2 pos=axis*(radius+side*thick)+drift(17.);
   float light=smoothstep(.515,.69,progress)*(1.-smoothstep(.77,.98,progress));
   float gain=(.1+.71*pow(seed.w,3.))*(1.-smoothstep(.02,.96,uv.y));
   dye=vec4(mix(vec3(.54,.85,1.),vec3(1.,.78,.48),step(.5,seed.x)),light*gain);
   coord=uv;
   gl_Position=vec4(pos/vec2(ratio,1.),.1,1.);
 }`,`
 varying vec4 dye;varying vec2 coord;
 void main(){
   float flank=1.-abs(2.*coord.x-1.);
   float gain=(.33*flank+1.15*pow(max(0.,flank),3.))*smoothstep(0.,.073,coord.y);
   gl_FragColor=vec4(dye.rgb,dye.a*gain);
 }`,85);return i.visible=!1,(e,t,r,a,s,l,d=!1)=>{let h=a>0&&!n.reduced&&n.fx!==`off`;if(i.visible=!!h&&e>.01&&e<.99,!i.visible)return;let g=n.quality===`performance`||n.fx===`low`,_=(g?.69:1)*a,v=Kt(.12,.435,e)*(1-Kt(d?.644:.582,d?.83:.91,e))*Math.min(1,a*1.55);o.insertion.value=+!!d,m.visible=d&&e>.5&&e<.98,m.geometry.instanceCount=g?66:176;let y=Kt(0,1,e),b=a>.85?5.9:2.45;if(o.elapsed.value=t,o.power.value=Math.sin(Math.PI*e)**1.48*_,o.ratio.value=r,o.progress.value=e,o.gate.value=v,o.tint.value=s,o.roll.value=.19*s+.63*y+Math.sin(4*e)*.09,o.advance.value=(1.1*e+y*2.34)*b,d&&e>.52){let t=.52,n=(e-t)/.48,r=1.1*t+2.34*Kt(0,1,t);o.advance.value=b*(r+4.604384*.48*n*(1-n*.5)),o.power.value=Math.max(o.power.value,_*.81*(1-Kt(.535,.977,e))),o.roll.value+=.53*Kt(.52,.967,e)}o.bearing.value.set(l.x*.114,l.y*.089),p.geometry.instanceCount=g?1450:n.fx===`high`?5200:3500,f.geometry.instanceCount=g?144:n.fx===`high`?520:360,c.visible=u.visible=f.visible=v>.002}}function Jt(e,t){let n=new a;e.add(n);let r=X(0);for(let e=0;e<5;e++){let i=new U(1,1,660,18),a=new B({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{time:t,phase:r,band:X(e)},vertexShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
     void main(){
       float a=uv.x*6.28318530718;
       float t=time*.16+phase*3.;
       float u=sin(a*7.+cos(a*5.+t)*1.8+.33*band+t);
       float f=sin(a*15.+u+t*.7)*.018+.041*u;
       float p=.33+band*.038+f+.18*sin(a*2.+t*.6)+.017*uv.y*cos(25.*a);
       float h=1.012+uv.y*(.068+.031*abs(u)+.011*cos(a*17.+t));
       vec3 ray=vec3(sin(p)*cos(a),cos(p),sin(p)*sin(a));
       amp=.55+.45*sin(4.*a+band*.3+t);q=uv;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(ray*h,1.);
     }`,fragmentShader:`varying vec2 q;uniform float band,time,phase;varying float amp;
      void main(){
       float a=q.x*6.2831853,t=time*.51+phase;
       float hair=.58+.21*sin(a*193.+cos(a*23.+t)*3.+t)+.21*sin(a*131.-t);
       float glow=smoothstep(.0,.14,q.y)*pow(clamp(1.-q.y,0.,1.),1.74);
       vec3 col=mix(vec3(.1,1.,.68),vec3(.3,.3,1.),smoothstep(.1,.72,q.y));
       col+=vec3(.92,.2,.59)*pow(max(q.y,0.),3.);
       gl_FragColor=vec4(col,glow*hair*(.26+.74*amp)*.92);
      }`}),o=new l(i,a);o.frustumCulled=!1,n.add(o)}return{hide(){n.visible=!1},draw(e,t,i){n.visible=!0,n.position.copy(e),n.rotation.set(.35,.12+.41*i,.1),n.scale.setScalar(t),r.value=i;let a=-.88+1.83*i,o=1.23+.12*Math.cos(Q*i);return{eye:e.clone().add(Z(Math.sin(a)*.75,o,Math.cos(a)*.75).multiplyScalar(t)),center:e.clone().add(Z(-.16,.91,-.06).multiplyScalar(t)),up:Z(0,1,0),fov:59}}}}var Yt=e=>Math.min(1,Math.max(0,e)),Xt=e=>Yt(e)**2*(3-2*Yt(e)),Zt=r.lerp,Qt=Z(0,1,0),$t=(e,t,n=45,r=Qt)=>({eye:e,center:t,fov:n,up:r});function en(e,t,n,r,i){let o=new a;e.add(o);let s={aurora:16,rings:15,eclipse:17,shadow:17,scale:24,earthrise:12,skim:14,sound:999999,flare:7,storm:13,pole:14,surface:9},c=be(o,new x(.014,9e-4,8,60),xe(16767634)),l=Ce(`#ffe0aa`,.11,.11,.7);c.add(l);let u=new ne,d=new a,f=Z(568,1.12,538);u.background=new N(529700),u.add(d),d.position.copy(f),d.scale.setScalar(100);let p,m=!1,h,g;async function _(){if(m)return;m=!0,h=ke(d,{suit:{value:Z(.18,.86,1)},time:n}),h.root.scale.setScalar(.01),h.root.visible=!0,h.root.rotation.y=-1.1;let e=be(d,new te(.019,64),new B({transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 q;void main(){float r=length(q-.5);gl_FragColor=vec4(.19,.83,1.,.44*exp(-r*8.)+.3*exp(-220.*abs(r-.28)));}`}));e.rotation.x=-Math.PI/2;for(let e=1;e<=4;e++){let t=be(d,new j(.01*e,.01008*e,128),xe(4757141,.32/e));t.rotation.x=-Math.PI/2,t.position.y=-16e-5}let t=be(d,new j(.009,.00925,40),xe(7068609));t.rotation.x=-Math.PI/2;let a=be(d,new K(.012,.014,.012,64),Te(n,.52,.14));a.position.y=-.006;try{let[{makeDistrict:e},t,n]=await Promise.all([oe(()=>import(`./london-district-DvbGjc4T.js`),__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url),fetch(`./geo/london-osm.json`).then(e=>e.json()),fetch(`./terrestrial/streets.json`).then(e=>e.json()).catch(()=>({roads:[]}))]);if(y)return;p=e(i,u,t,n.roads,f,innerWidth<750,{night:1,levels:[1,1,1,1,1,1],chart:1,activity:1}),r.invalidate()}catch{r.hint(`The city model could not load. The rest of the journey is available.`)}}function v(){let e=[],t=Y(471),r=[];for(let n=0;n<65e3;n++){let i=t()*Q,a=n<3e4?t()*Q:Math.floor(t()*18)*Q/18+.004*t()+i*1.8,o=n<3e4?.48+.08*t():.58;e.push(i,a,o),r.push(t(),t(),t())}let i=new k;i.setAttribute(`position`,new b(e,3)),i.setAttribute(`seed`,new b(r,3));let a={value:0},s={value:0},c=new B({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:n,level:a,band:s},vertexShader:`attribute vec3 seed;uniform float time,level,band;varying vec3 hue;
       void main(){
       float a=position.x,b=position.y,r=position.z;
       float beat=level*.65+.12*band;
       float R=1.48+sin(4.*a+time*.6)*(.22+beat)+cos(3.*a-2.*b-time*.26)*.14;
       vec3 p=vec3(cos(a)*(R+r*cos(b)),r*sin(b)+(.7+beat)*cos(a*3.+time*.52),sin(a)*(R+r*cos(b)));
       p+=normalize(p)*sin(a*24.+b*8.+time)*band*.25;
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
       gl_PointSize=1.3+seed.y*1.65+2.8*beat;
       hue=.56+.43*cos(a+b*.22+vec3(.0,2.,4.)+time*.26);
       }`,fragmentShader:`varying vec3 hue;void main(){gl_FragColor=vec4(hue,.89*exp(-12.*pow(length(gl_PointCoord-.5),2.)));}`}),l=new V(i,c);return o.add(l),l.frustumCulled=!1,{points:l,level:a,band:s}}let y=!1,S;function C(){o.visible=!1,S?.hide(),d.visible=!1,c.visible=!1;let{earth:e,moon:n,sun:i}=t.nodes;for(let t of[e,n,i])t.root.scale.setScalar(t.b.r),t.restore&&(t.pos.copy(t.restore),delete t.restore);t.nodes.earth.bin?.umbra(null),t.group.visible=!0,t.galaxy.visible=!1,g&&(g.points.visible=!1),r.hint(``),r.shutter(0)}function w(e){for(let n of Object.values(t.nodes))n.root.visible=e.includes(n.b.id)}function T(e,n,r){let i=t.nodes[e];i.restore||=i.pos.clone(),i.pos.copy(n),i.root.scale.setScalar(r)}function E(e,i,a,s,l,u,p){let m=t.nodes[s],y=m.b.r,b=m.pos,x=n.value,C=innerWidth<innerHeight,E=C?1.6:1;if(o.visible=!0,e===`aurora`)return w([`earth`]),S??=Jt(o,n),m.bin?.update(x,u,Z(-.43,-.98,.06).normalize(),1),S.draw(b,y,i);if(e===`rings`){let e=t.pass(i);if(e)return w([`saturn`,`titan`]),$t(e.position.clone().multiplyScalar(y).add(b),e.target.clone().multiplyScalar(y).add(b),58,e.up)}if(e===`sound`)return w([]),g??=v(),g.points.visible=!0,g.points.rotation.set(.54+p.y*.34,x*.17+p.x,.18),g.level.value=l.reduced?0:r.energy(),g.band.value=l.reduced?0:r.energy(!0),$t(Z(0,0,6.2*E),Z(0,0,0),48);if(e===`eclipse`||e===`shadow`){if(w([`earth`,`sun`,`moon`]),T(`sun`,Z(0,0,-18),2.42),T(`moon`,Z((i-.5)*4.78,.015,-3),.55),T(`earth`,Z(0,0,1.9),.9),e===`shadow`){let e=t.nodes.earth.bin;e?.update(x,u,Z(0,0,-1),1);let n=(i-.5)*2.86;return e?.umbra(Z(Math.sin(n),.12,-Math.cos(n)).normalize()),$t(Z(.36+.6*i,.59,-.94),Z(0,.03,1.9),44)}return t.nodes.earth.root.visible=!1,t.nodes.moon.bin?.update(x,u,Z(0,0,-1),1),$t(Z(0,0,.98),Z(0,0,-18),C?43:30)}if(e===`earthrise`){w([`earth`,`moon`]),T(`earth`,Z(.31,1.67,-11),1.35),T(`moon`,Z(0,-2.6,0),3.07),m.bin?.update(x,u,Z(-.78,.21,.32).normalize(),1);let e=3.62+i*.59;return $t(Z(-.72+i*1.15,-.45+2.13*Xt(i),e),Z(0,1.14,-5),C?50:33)}if(e===`scale`){if(_(),h?.pose(0,0,x),i<.45){w([]),d.visible=!0;let e=Yt(i/.45),t=4.2*1040**Xt(e),n=.074+1.1*e,a=2.15+1.94*Xt(e*1.15);r.hint(e<.32?`01 / Human scale`:e<.65?`02 / The riverbank`:`03 / Central London · © OpenStreetMap contributors`),r.shutter(Xt((i-.407)/.043));let o=f.clone().add(Z(0,.89,0));return{...$t(o.clone().add(Z(Math.sin(a)*t*Math.cos(n),Math.sin(n)*t,Math.cos(a)*t*Math.cos(n))),o,49),city:!0}}d.visible=!1,r.shutter(1-Xt((i-.45)/.04));let e=1.78+Xt((i-.45)/.365)**2*57,n=t.nodes.earth.bin;if(n&&i<.68){let e=Xt((i-.515)/.165);n.group.rotation.set(Zt(.898,.35,e),Zt(-Math.PI/2,-1.3+x*.019,e),.12*e),n.illuminate(Z(-.3,.66,.78).normalize())}let a=t.nodes.earth.pos.clone();if(i<.65&&w([`earth`,`moon`]),i>.77){let e=Xt((i-.77)/.23);return t.galaxy.visible=!0,t.galaxy.children[0].material.opacity=.7*e,t.galaxy.children[1].material.opacity=e,t.group.scale.setScalar(1-e*.999),$t(Z(0,28+e*117,50+e*95),Z(0,0,0),52)}r.hint(i<.549?`04 / Across a continent`:i<.69?`05 / Earth and Moon`:`06 / Solar neighbourhood`);let o=a.multiplyScalar(1-Xt((i-.56)/.225));return $t(o.clone().add(Z(0,e*.48*Xt((i-.51)/.15),e)),o,50)}if(pe[e]&&m.bin?.pointAt){let n=pe[e];t.mode(s,`site`);let r=m.bin.pointAt(n[1],n[2],1).normalize(),a=b.clone().addScaledVector(r,y*1.013),o=Qt.clone().addScaledVector(r,-r.y).normalize(),l=Z().crossVectors(r,o),d=a.clone().addScaledVector(r,y*(.86-.65*Xt(i))).addScaledVector(l,y*(1-Xt(i))*.4).addScaledVector(o,-y*.09);return c.position.copy(a),c.visible=!0,c.quaternion.setFromUnitVectors(Z(0,0,1),r),c.scale.setScalar(y*(.74+.1*Math.cos(2*x))),m.bin.update(x,u,r.clone().addScaledVector(o,.92).normalize(),1),$t(d,a,44,o)}if(e===`storm`&&m.bin?.pointAt){let e=m.bin.pointAt(...s===`jupiter`?[-21,-47]:[-19,14],1).normalize(),t=Qt.clone().addScaledVector(e,-e.y).normalize(),n=Z().crossVectors(e,t),r=Xt(i),a=Math.sin(r*Math.PI),o=b.clone().addScaledVector(e,y*(3.1-1.8*a)).addScaledVector(n,y*(.61-1.22*r));return m.bin.update(x,u,e.clone().addScaledVector(t,.5).normalize(),1),$t(o,b.clone().addScaledVector(e,y*.9),45,t)}if([`skim`,`flare`,`storm`,`surface`,`pole`].includes(e)){let t=Xt(i),n=e===`skim`||e===`storm`,r=e===`pole`?t*2.18:Math.sin(t*Math.PI)*.17-.13,a=(e===`storm`?-.76:-.92)+t*(e===`pole`?.56:1.92),o=(3.66-(3.66-(e===`flare`?1.74:n?1.19:1.64))*Math.max(0,Math.sin(i*3.14159))**.76)*y,s=Z(Math.sin(a)*Math.cos(r),Math.sin(r),Math.cos(a)*Math.cos(r)),c=Z(-Math.sin(r)*Math.sin(a),Math.cos(r),-Math.sin(r)*Math.cos(a));return $t(b.clone().addScaledVector(s,o),b.clone().addScaledVector(c,y*(e===`storm`?-.24:.75)*Math.sin(i*3.14)),47,c)}return a}return{reset(){C(),t.group.scale.setScalar(1)},draw(e,n,...i){return e===`scale`&&(t.group.scale.setScalar(1),n>.77&&r.hint(`07 / A spiral galaxy · artistic view`)),E(e,n,...i)},length:e=>s[e]||10,renderCity(e){p?p.draw(e,n.value,!0,performance.now()):i.render(u,e)},dispose(){y=!0,p?.dispose(),ye(u),ye(o)}}}var tn=new L(0,1,0),{clamp:nn,smoothstep:rn,lerp:an}=r;function on(e,t,n,r,{reverse:i=!1,pitch:a,yaw:o}={}){let s=t.nodes.earth;if(!s||n>=1)return e;let c=nn((n-.52)/.48,0,1),l=rn(c,0,1),{eye:u,center:d,up:f,fov:p}=e,m=1-rn(r,.5,1.25),h=s.b.r,g=s.pos,_=u.length(),v=Math.atan2(u.x,u.z),y=Math.asin(nn(u.y/_,-1,1)),b=i?-1:1,x=(a??y)<0?-1:1,S=g.clone().normalize(),C=g.clone().addScaledVector(S,h*(2.01+m*.89)).addScaledVector(S.clone().cross(tn),-b*h*(.81-.58*m));C.y+=x*h*(1.04+.18*m);let w=Math.atan2(C.x,C.z),T=Math.asin(C.y/C.length()),E=o??v,D=Math.atan2(Math.sin(E-w),Math.cos(E-w))+Math.atan2(Math.sin(v-E),Math.cos(v-E)),O=1-(1-c)**2*(1+1.57*c),k=rn(c,.03,.98),A=C.length()*(_/C.length())**O,j=Math.sin(Math.PI*l),M=1-rn(Math.abs(y),.08,.31),N=.144*j+.178*M*rn(c,.18,.69)*(1-rn(c,.76,1)),P=nn(an(T,y,k)+x*N,-1.55,1.55),F=w+D*rn(c,.08,.94)+b*.23*j,I=new L().setFromSphericalCoords(A,Math.PI*.5-P,F);I.lerp(u,rn(c,.934,1));let ee=g.clone().multiplyScalar(.888).lerp(d,rn(c,.01,.68)),R=tn.clone().lerp(f,rn(c,.37,1)).normalize();return R.applyAxisAngle(I.clone().sub(ee).normalize(),b*(-.23*(1-l)+.36*j)),{eye:I,center:ee,up:R,fov:an(62+m*4,p,l)+4*j}}var sn=`
uniform vec4 paths[3]; // current angle, radius, body size, signed angle to end
uniform float echo, anchor, clock, bend, show;
attribute float rank;
varying vec2 uvTrace;
varying vec4 light;
varying float kind;
void main(){
  int key=int(position.z+.5);
  vec4 track=paths[key];
  bool pin=key==2;
  bool line=rank<0.;
  float t=line?position.x:rank;
  float angle=track.x+track.w*t;
  vec2 horizontal=vec2(cos(angle),sin(angle));
  vec3 p=vec3(horizontal.x,0.,horizontal.y)*track.y;
  vec4 eye=modelViewMatrix*vec4(p,1.);
  vec3 hue=key==0?vec3(.32,.87,1.):key==1?vec3(1.,.78,.51):vec3(1.,.85,.48);
  float energy=(pin?anchor:echo)*show;
  if(line){
    // Expand projected splines across the screen-normal of their tangent.
    // This retains thread weight as the camera crosses the orbital plane.
    vec2 d=normalize((modelViewMatrix*vec4(-horizontal.y,0.,horizontal.x,0.)).xy+vec2(.00001));
    eye.xy+=vec2(d.y,-d.x)*(.177*position.y);
    energy*=pin?.56:(1.-t)*.67;
    uvTrace=position.xy;
    kind=-1.;
  }else{
    float radius=pin?1.72:1.04-.24*t;
    eye.xy+=position.xy*track.z*radius;
    if(!pin)energy*=.84-.52*t;
    uvTrace=position.xy;
    kind=pin?1.:0.;
  }
  light=vec4(hue,energy);
  gl_Position=projectionMatrix*eye;
}`,cn=`
uniform float clock,bend;
varying vec2 uvTrace;
varying vec4 light;
varying float kind;
float bell(float x){return exp(-x*x);}
void main(){
  float ink;
  if(kind<-.5){
    float y=abs(uvTrace.y);
    float t=uvTrace.x;
    float core=bell(7.*y);
    float current=bell(12.*(fract(t+.19*clock)-.5));
    ink=(core+.24*bell(1.9*y))*(.69+current*(.84+.48*bend));
  }else{
    float r=length(uvTrace);
    float a=atan(uvTrace.y,uvTrace.x);
    float rim=bell((r-.65)*19.);
    float shine=.56+.44*cos(a-.58);
    ink=rim*shine+.17*bell((r-.61)*5.)+.24*bell(r*8.);
    if(kind>.5){
      float tick=pow(abs(cos(a*2.)),164.);
      float orbit=bell((r-.81)*37.);
      float pulse=.5+.5*sin(clock*2.1);
      ink=.42*rim+bell((r-.65)*47.)+.18*bell((r-.64)*6.);
      ink+=tick*smoothstep(.71,.77,r)*(1.-smoothstep(.84,.93,r));
      ink+=orbit*(.4+.6*pulse)*smoothstep(-.46,.9,cos(a*4.+clock*.56));
      ink+=.32*shine*bell((r-.56)*28.);
    }
  }
  gl_FragColor=vec4(light.rgb*ink*light.a,1.);
}`;function ln(e,t){let r=Array.from({length:3},()=>new n),i={paths:X(r),clock:t.clock,bend:t.bend,anchor:X(),echo:X(),show:X()},a=[],o=[],s=[];for(let e=0;e<3;e++){for(let t=0;t<=128;t++){let n=s.length;a.push(t/128,-1,e,t/128,1,e),s.push(-1,-1),t<128&&o.push(n,n+1,n+2,n+2,n+1,n+3)}for(let t=e===2?4:1;t<=4;t++){let n=s.length;a.push(-1,-1,e,-1,1,e,1,-1,e,1,1,e),s.push(t/4,t/4,t/4,t/4),o.push(n,n+1,n+2,n+2,n+1,n+3)}}let c=new k;c.setAttribute(`position`,new b(a,3)),c.setAttribute(`rank`,new b(s,1)),c.setIndex(o);let u=e(`Orbit memories`,l,c,sn,cn,i);u.renderOrder=1;let d=1,f=null,p;return function(e,t,n,a,o,s,c,l){let m=e.earth.b,h=e[n]?.b,g=a?Math.sign(a):d,_=Number.isFinite(o),v=g!==d||p!==h,y=_&&f!==o;v&&(i.echo.value<=.001||l===1)&&(d=g,p=h,v=!1),y&&(i.anchor.value<=.001||l===1)&&(f=o,y=!1),i.show.value=c;let b=i.echo,x=i.anchor;if(b.value=v?Math.max(0,b.value-l*1.21):b.value+(+!!s-b.value)*l,x.value=y?Math.max(0,x.value-l*1.21):x.value+(+!!_-x.value)*l,u.visible=i.anchor.value>.002||i.echo.value>.002,!u.visible)return;let S=ue(m,t);r[0].set(S,m.track,m.r,d*Q/4),p?.period&&p!==m&&!p.parent?r[1].set(ue(p,t),p.track,p.r,d*Q/4):r[1].set(0,0,0,0);let C=(t-(f??t))/ge(m);r[2].set(S,m.track,m.r,C%1*Q)}}var un=`
uniform float clock,drift,bend,polarity,crest,visibility,style,glow;
uniform vec4 wells[MASS_COUNT],discs[MASS_COUNT];
// Preserve the projected limb of each planet even where a transparent
// fold or a loose fibre passes between that body and the camera.
float clearance(vec3 view){
  vec2 direction=view.xy/max(.001,-view.z);
  float closest=6.;
  for(int i=0;i<MASS_COUNT;i++){
    vec4 b=discs[i];
    vec2 delta=b.xy+b.z*direction;
    if(b.z<0.)closest=min(closest,dot(delta,delta)/(b.w*b.w));
  }
  return .07+.93*smoothstep(.73,3.8,closest);
}
const float tau=6.283185307;
float sq(float x){return x*x;}
float hash(float x){return fract(sin(x*191.341)*8724.54);}
mat2 rotor(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 lapse(vec2 sheet,float loft,out float pressure){
  float radius=length(sheet);
  float sun=1./(1.+sq(radius*.12));
  pressure=sun;
  float pulse=radius*.40-clock*.43+drift*1.36;
  float wave=sin(pulse)*(.8+sin(radius*.135+clock*.59)*.55);
  float swell=exp(-sq((radius-crest*48.)*.18))*bend*sin(3.14159265*crest);
  sheet=rotor(sun*(.70+.44*bend)+wave*.01+polarity*bend*.20+swell*.17)*sheet;
  vec2 shear=vec2(0.);
  for(int i=0;i<MASS_COUNT;i++){
     vec4 b=wells[i];
     vec2 d=b.xy-sheet;
     float field=b.w/(1.+dot(d,d)*b.z);
     pressure+=field;
     shear+=d*field*.41;
  }
  sheet+=shear;
  float y=-2.25-sun*(3.7+5.4*bend)-(pressure-sun)*(2.7+1.23*bend)+wave*(.16+.72*bend)+swell*2.4;
  return vec3(sheet.x,y+loft,sheet.y);
}
vec3 lace(vec3 uv,out float pressure){
  float t=uv.x,u=uv.y,k=uv.z;
  float a=tau*.25*k-1.52;
  float r=2.3+pow(max(.00001,t),1.29)*64.;
  float wave=.13*clock+1.2*k;
  float turn=.168*clock+drift*.15+1.92*k;
  float curl=sin(t*11.81+1.7*u+wave)+.34*cos(t*19.+2.9*u-turn);
  float theta=a+2.44*log(r*.189+.075)+.49*u+.093*curl+.115*cos(t*5.7-wave)+.10*sin(turn);
  float seam=sin(12.*t-2.9*u+turn);
  float rise=.46*cos(t*10.+k*2.+turn*.32)+.52*curl+.31*seam+.41*u;
  float edge=.5-.5*sin(theta);
  float loft=smoothstep(2.,32.,r)*mix(5.2,15.9,edge)*rise;
  loft+=u*(1.25+2.6*cos(t*9.+wave))*smoothstep(3.,24.,r);
  vec2 sheet=vec2(cos(theta),sin(theta))*r;
  return lapse(sheet,loft,pressure);
}
vec3 spectrum(float warm){
  vec3 cyan=mix(vec3(.22,.56,1.),vec3(.31,.77,.86),warm);
  vec3 amber=vec3(1.,.69,.37);
  float hue=smoothstep(.22,1.33,warm+.39*polarity);
  vec3 col=mix(cyan,amber,hue);
  return mix(col,vec3(.81,.935,1.),.14+smoothstep(.42,.71,warm)*(1.-smoothstep(.72,.89,warm))*.42);
}
`,dn=`
float thread(float f,float width){
  float g= max(.0002,fwidth(f));
  float d= abs(fract(f-.5)-.5);
  return (1.-smoothstep(.0,width+g*.6,d))*min(1.,width*2./g)*(1.-smoothstep(.52,.98,g));
}
float beat(float x){
  float r=abs(fract(x)-.5);
  return exp(-r*r*175.)+.8*exp(-r*r*2350.);
}
`,fn=un+`
varying vec3 weave,view;
varying float lift;
varying float pressure;
void main(){
  weave=position;
  vec3 q=lace(position,pressure);
  vec4 s=modelViewMatrix*vec4(q,1.);
  view=s.xyz;
  lift=clearance(view);
  gl_Position=projectionMatrix*s;
}`,pn=un+dn+`
varying vec3 weave,view;
varying float lift;
varying float pressure;
void main(){
  float t=weave.x,u=weave.y,k=weave.z;
  float a=u*.5+.5;
  float seed=k*1.484;
  float fade=smoothstep(.095,.285,t)*(1.-smoothstep(.65,1.,t))*smoothstep(4.,26.,-view.z);
  fade*=smoothstep(0.,.14,a)*(1.-smoothstep(.67,1.,a));
  vec3 n=normalize(cross(dFdx(view),dFdy(view)));
  float facing=max(.02,abs(dot(n,normalize(view))));
  float sheen=pow(1.-facing,3.);
  float crosslight=sin(13.*t+seed+1.4*a+clock*.18);
  float grain=a+.012*sin(15.*t+seed+clock*.23)+.004*cos(22.*t+13.*a-clock*.29);
  float pulse=beat(t*2.4-.04*clock+.11*drift+.09*a+seed);
  float dye=.54+.33*cos(grain*15.+t*7.+k)+.12*crosslight;
  vec3 col=spectrum(dye);
  float fine=thread(grain*74.,.092),broad=thread(grain*9.,.023);
  float tracer=thread(grain*117.+t*.84,.09);
  float under=thread(t*95.+a*.88,.036);
  float flare=.36+.64*sq(sin(grain*17.+3.7*t+.12*clock));
  float crossing=thread(grain*11.,.058)*thread(t*53.,.09);
  float flux=.25+.28*crosslight*crosslight+.29*pulse+.17*bend+min(pressure,1.)*.24;
  float body= (.058+.092*sheen+.14*fine+.075*tracer+.035*under)*flare;
  body+=.12*broad*(.27+flare)+.45*crossing;
  body+=.28*thread(grain*3.+.51,.008)*(.3+flare);
  body+=.12*exp(-sq((a-.55)*24.))*flare;
  float mercury=.5+hash(floor(a*79.)+k*41.)*.46;
  vec3 radiance=mix(col,vec3(.8,.95,1.),.31*sheen+.15*pulse)*flux*body*mercury;
  radiance+=col*sheen*.072;
  gl_FragColor=vec4(radiance*visibility*fade*glow*lift,1.);
}`,mn=un+`
attribute float phase;
varying vec3 light;
void main(){
 float u=position.y,t=fract(position.x-.064*drift-.002*clock);
 float k=position.z;
 float press;
 float gauss=(hash(phase*1223.)-.5)*(hash(phase*291.)-.5);
 float taper=min(1.,t*5.);
 vec3 q=lace(vec3(t,u,k),press);
 float d=pow(phase,6.);
 q+=vec3(gauss,sin(phase*882.)*.7,cos(phase*1839.))*(.1+3.5*d)*taper;
 vec4 p=modelViewMatrix*vec4(q,1.);
 gl_Position=projectionMatrix*p;
 float size=clamp(76./max(8.,-p.z),.4,2.2);
 float flicker=.54+.46*sin(clock*.74+48.*u+phase*71.);
 float fade=smoothstep(.12,.32,t)*(1.-smoothstep(.66,.97,t))*smoothstep(4.,20.,-p.z);
 fade*=clearance(p.xyz);
 float beacon=pow(phase,112.);
 light=spectrum(.54+.42*cos(u*7.+k+t*7.7)+.15*phase)*visibility*fade*(.12+flicker*.44+beacon*.98)*(.41+.26*bend);
 gl_PointSize=(1.5+1.3*d+5.1*beacon)*size;
}`,hn=`
varying vec3 light;
void main(){
 vec2 p=gl_PointCoord-.5;
 float d=dot(p,p);
 gl_FragColor=vec4(light*(.8*exp(-d*23.)+.48*exp(-d*6.7))*(1.-smoothstep(.14,.25,d)),1.);
}`,gn=un+`
varying vec2 base;
varying vec3 view;
varying float pressure;
void main(){
 base=position.xy;
 vec3 p=lapse(base,.0,pressure);
 vec4 s=modelViewMatrix*vec4(p,1.);view=s.xyz;gl_Position=projectionMatrix*s;
}`,_n=un+dn+`
varying vec2 base;
varying vec3 view;
varying float pressure;
void main(){
  float r=length(base);
  float wind=drift*.67+clock*.15;
  float fade=1.-smoothstep(31.,57.,r);
  fade*=smoothstep(4.,26.,-view.z);
  vec2 uv=base*.334;
  float x=thread(uv.x,.013),y=thread(uv.y,.013);
  float grid=max(x,y),knot=thread(uv.x,.06)*thread(uv.y,.059);
  float detail=max(thread(uv.x*4.,.013),thread(uv.y*4.,.013));
  float wave=beat(.048*r+.1*wind);
  float edge=smoothstep(.37,.87,pressure);
  vec3 col=spectrum(.29+edge*.53+.06*wave);
  float ink=.19*grid+.08*detail+.56*knot+.012+.045*wave*grid;
  float glowline=thread((r+wind*.41)*.119,.0038)*wave*.33;
  vec3 light=col*ink*(.56+wave*.26+pressure*.61+bend*.27)+vec3(.9,.93,.88)*glowline;
  gl_FragColor=vec4(visibility*fade*light*mix(.23,1.45,style),1.);
}`,vn=ve.filter(e=>e.period);function yn(e,t){let n=[],r=[];for(let i=0;i<4;i++){let a=n.length/3;for(let o=0;o<=t;o++)for(let s=0;s<=e;s++)if(n.push(s/e,2*o/t-1,i),s<e&&o<t){let t=a+o*(e+1)+s;r.push(t,t+1,t+e+1,t+e+1,t+1,t+e+2)}}let i=new k;return i.setAttribute(`position`,new b(n,3)),i.setIndex(r),i}function bn(e){let t=Y(1783),n=new Float32Array(3*e),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=t(),n[i*3+1]=(t()+t()-1)*1.05,n[i*3+2]=Math.floor(4*t()),r[i]=t();let i=new k;return i.setAttribute(`position`,new H(n,3)),i.setAttribute(`phase`,new H(r,1)),i}function xn(e,t={}){let r=new a;r.name=`Fabric of Time`,r.visible=!1,e.add(r);let i={clock:X(),drift:X(),bend:X(),polarity:X(),crest:X(),visibility:X(),style:X(),glow:X(2.4),discs:X(vn.map(()=>new n(0,0,-1,1e-4))),wells:X(vn.map(e=>new n(0,0,1/(e.r*1.2+1)**2,.32+e.r*.4)))};function o(e,t,n,i,a,o){let s=new t(n,new B({name:e,defines:{MASS_COUNT:vn.length},uniforms:o,vertexShader:i,fragmentShader:a,transparent:!0,side:2,depthWrite:!1,depthTest:!0,blending:2,forceSinglePass:!0}));return s.frustumCulled=!1,s.renderOrder=-3,r.add(s),s}let s={...i,visibility:X()},c=t.quality===`performance`||t.reduced||t.fx===`off`,u={...i,visibility:X()},d=o(`World lines`,l,new U(116,116,c?112:180,c?112:180),gn,_n,u),f=o(`Tidal silk`,l,yn(c?110:168,c?24:46),fn,pn,s),p=o(`Airborne fibres`,V,bn(c?15e3:36e3),mn,hn,s),m=ln(o,i),h=0,g=0,_=!0,v=1;function y({visible:e,dt:n=.016,days:a=0,velocity:o=0,force:c=0,direction:l=0,phase:y=0,nodes:b,camera:x,subject:S,mode:C=`silk`,echo:w=!0,anchor:T=null,low:E=!1}){if(!_)return;if(r.visible=!!e,!e){h=g=0,i.visibility.value=i.bend.value=0;return}let D=t.reduced||t.fx===`off`,O=D?1:1-Math.exp(-Math.min(.07,n)*5.6),k=i;h||(v=+!E,k.style.value=+(C===`geometry`)),h+=(1-h)*O,m(b,a,S,l||o,T,w,h,O);let A=C===`bare`||t.fx===`off`?0:1;k.visibility.value+=(A-k.visibility.value)*O,k.style.value+=(+(C===`geometry`)-k.style.value)*O,s.visibility.value=k.visibility.value*(1-k.style.value),D||(k.clock.value+=Math.min(.07,n)),k.bend.value+=((D?0:c)-k.bend.value)*O,k.polarity.value+=((l||Math.sign(o))-k.polarity.value)*O,g+=(Math.tanh(o/78)*1.65-g)*O,D||(k.drift.value+=g*Math.min(.07,n)),k.crest.value=y,v+=(+!E-v)*O,u.visibility.value=k.visibility.value*Math.max(v,k.style.value);for(let e=0;e<vn.length;e++){let t=b[vn[e].id].pos,n=k.wells.value[e];if(n.x=t.x,n.y=t.z,x){let n=k.discs.value[e].set(t.x,t.y,t.z,1).applyMatrix4(x.matrixWorldInverse);n.w=vn[e].r}}f.visible=p.visible=s.visibility.value>.002,d.visible=u.visibility.value>.002,p.geometry.setDrawRange(0,9500+Math.round((p.geometry.attributes.position.count-9500)*v))}return{update:y,dispose(){_&&(_=!1,ye(r))}}}var Sn=(e,t)=>3.2+.17*Math.hypot(e.x-t.x,e.z-t.z);function Cn(e,t,n,r=new L){let i=e[t],a=e.earth,o=Math.max(0,Math.min(1,n));return r.lerpVectors(i.pos,a.pos,o),r.y+=1.08*(i.b.r+(a.b.r-i.b.r)*o)+Sn(i.pos,a.pos)*Math.sin(Math.PI*o),r}var wn=new L(0,1,0),{clamp:Tn,smoothstep:En,lerp:Dn}=r,On=wn.clone().applyAxisAngle(new L(1,0,0),.378).applyAxisAngle(new L(0,0,1),-.289),kn=new L,An=new L,jn=new L,Mn=new L,Nn=new L;function Pn(e,t,n,r,i,a=1){let o=t[n],s=t.earth;if(!o||!s||a<=0||o===s)return e;let c=Tn(r,0,1),l=Tn(a,0,1),u=kn.subVectors(s.pos,o.pos).setY(0).length();if(u<1e-5)return e;kn.multiplyScalar(1/u),An.crossVectors(kn,wn),An.dot(s.pos)>0&&An.negate();let d=o.b.r,f=s.b.r,p=Math.min(.058,1.35*d/(u+10)),m=Math.min(.042,.81*f/(u+10)),h=c-c*Math.max(0,1-c/p)**2+(1-c)*Math.max(0,1-(1-c)/m)**2,g=1-En(i,.54,1.25),_=En(h,0,Tn(5*d/(u+10),.145,.315)),v=En(h,1-Tn(7*f/(u+10),.21,.39),1),y=Math.sin(Math.PI*h),b=Cn(t,n,h),x=En(h,.36,.795)*(1-En(h,.845,1));b.y-=(1.08+.16*g)*d*(1-_)+(1.1+.25*g)*f*v+.77*x,b.addScaledVector(kn,y*(.44*(1-.55*g)+1.15*En(h,.48,.8))),jn.copy(o.pos).normalize().negate();let S=Math.atan2(jn.dot(kn),jn.dot(An)),C=n===`mercury`?S+(S>.32?-1.13:1.13):.28+.52*jn.dot(kn),w=-.16-.4*jn.copy(s.pos).normalize().dot(kn),T=En(h,.015,.53),E=Dn(Dn(C,-1.12-.18*g,T),w,En(h,.824,1));Nn.copy(An).multiplyScalar(Math.cos(E)).addScaledVector(kn,Math.sin(E));let D=n===`mercury`?.48:n===`venus`?.31:.21;n===`saturn`&&(D=Tn((.285-On.dot(Nn))/On.y,.12,.9)),Nn.y=Dn(Dn(D,.32+.17*y,_),.45,v)+.61*x,Nn.normalize();let O=Tn(1/i,1,2.8),k=n===`saturn`||n===`uranus`,A=d*(k?5.52:4.38)*(1+(O-1)*(k?.95:.47)),j=f*4.09*(1+.51*(O-1)),M=(1+.48*y*En(h,.48,.77)+.32*En(h,.8,.912)*(1-En(h,.912,1)))*Dn(Dn(A,(4.35+.053*u)*(1+.32*g),_),j,v),N=Dn(Dn(42,52,_),44,v)+g*2,P=Dn(-.105,.084,h)+.105*Math.sin(h*Math.PI*2),F=wn.clone().applyAxisAngle(Nn,P),I=Nn.clone().multiplyScalar(M).add(b);if(l<1){Mn.subVectors(e.eye,e.center);let t=Mn.length(),n=Math.atan2(Mn.x,Mn.z),r=Math.atan2(Nn.x,Nn.z)-n,i=n+l*Math.atan2(Math.sin(r),Math.cos(r)),a=Dn(Math.asin(Tn(Mn.y/t,-1,1)),Math.asin(Nn.y),l)+.2*Math.sin(Math.PI*l);b.lerpVectors(e.center,b,l),I.setFromSphericalCoords(t*(M/t)**l,Math.PI*.5-a,i).add(b),F.lerpVectors(e.up,F,l).normalize()}let ee=I.x-b.x,L=I.z-b.z,R=ee*ee+L*L||1;for(let e in t){let{pos:r,b:i}=t[e],a=r.x-b.x,o=r.z-b.z,s=e===n||e===`earth`?1:Tn((ee*a+L*o)/R,.34,1),c=i.r*2.26,u=1-((a-s*ee)**2+(o-s*L)**2)/(c*c);if(u<=0)continue;let d=(i.r*1.85*u**2-b.y*(1-s))/s-I.y,f=i.r*.45,p=Math.max(0,d)+Math.max(0,f-Math.abs(d))**2/(4*f);I.y+=p*En(l,0,.2)*En(u,0,.18)}return{eye:I,center:b,up:F,fov:Dn(e.fov,N,l)}}var Fn=`
uniform vec3 src,dst;
uniform vec2 radii;
uniform float loft,span,head,fade,age,flow,sideway,flight;
const float pi=3.141592654;
const float tau=6.283185307;
float bell(float x){return exp(-x*x);}

vec3 fire(float t){
  vec3 gold=vec3(1.,.558,.211);
  vec3 ice=vec3(.166,.721,1.);
  return mix(mix(gold,ice,smoothstep(.2,.8,t)),vec3(.83,.91,1.),.17+.31*bell(4.*(t-.51)));
}
vec3 route(float t){return mix(src,dst,t)+vec3(0.,loft*sin(pi*t),0.);}
mat3 axes(float t){
  vec3 tangent=normalize(dst-src+vec3(0.,pi*loft*cos(pi*t),0.));
  vec3 crosswise=normalize(cross(tangent,vec3(0.,1.,0.)));
  return mat3(crosswise,cross(crosswise,tangent),tangent);
}
// The front narrows where the light meets either atmosphere.
float cone(float t){return .11+.89*smoothstep(0.,2.84,span*min(t,1.-t));}
float wake(float t){
  float q=(head-t)*span*sideway;
  float factor=.11+.41*smoothstep(-1.37,.02,q)+.37*bell(q*.27)+.19*bell(q*.90);
  return factor*(.49+.51*smoothstep(.05,.39,abs(t-head)*span));
}
vec3 strand(float t,float u,float k){
  float s=span*t;
  float hook=(t-head)*span;
  float eddy=sin(.87*s-.91*age+.64*k+u*.66);
  float pitch=.78*s+1.945*k+.45*age+.58*eddy+.83*u;
  float a=pitch+.37*sin(2.14*s+k*.68-flow)+.12*sin(3.77*s-.72*age);
  float swell=.74+.26*sin(s*1.62-flow*1.49+k*.54+u*.71);
  float packet=(1.-bell(hook*2.86))*(.52+.74*bell(hook*.31))+.043;
  float reach=(.18+.059*k)*swell*packet*cone(t);
  float r=reach*(1.+u*.29+.21*eddy);
  float flutter=.10*u+.22*sin(s*.44+u*.9+k*8.-age*.32);
  return route(t)+axes(t)*vec3(r*cos(a),r*sin(a),reach*flutter);
}
`,In=Fn+`
varying vec3 st;
varying vec4 link;
void main(){
  float t=position.x,u=position.y,k=position.z;
  vec3 v=strand(t,u,k);
  float s=t*span;
  vec3 tint=mix(fire(t),mix(vec3(.56,.83,1.),vec3(1.,.69,.49),step(.44,fract(k*.618))),.41);
  float power=.68+.32*cos(1.55*s-k*.88+age+3.*u);
  vec4 eye=modelViewMatrix*vec4(v,1.);
  float energy=wake(t)*fade*power*smoothstep(.32,1.6,-eye.z);
  st=position;link=vec4(tint,energy);
  gl_Position=projectionMatrix*eye;
}`,Ln=Fn+`
varying vec3 st;
varying vec4 link;
float wire(float x,float w){
  float px=max(.0001,fwidth(x));
  float d=abs(fract(x-.5)-.5);
  return (1.-smoothstep(0.,w+.61*px,d))*min(1.,w*1.92/px)*(1.-smoothstep(.48,.97,px));
}
void main(){
  float x=st.x*span,u=st.y,k=st.z;
  float y=u+.024*sin(3.8*x+7.*u-.71*age+k);
  float weft=.5+.5*cos(x*2.-age*.92+k*.65+u*6.);
  float spark=bell(8.*(fract(x*.32-flow*.48+k*.55)-.5));
  float wisps=wire(y*17.35,.066)*.21+wire(y*4.84,.04)*.29;
  float glint=bell(24.*(y-.22*sin(1.74*x+age+k)))*(.38+.56*spark);
  float body=.047+.084*weft+.17*glint+wisps+.24*wire(y*1.84,.021);
  float edge=1.-smoothstep(.49,1.,abs(u));
  float intensity=body*link.a*edge*(.86+spark*.67);
  gl_FragColor=vec4(mix(link.rgb,vec3(1.),glint*.6)*intensity,1.);
}`,Rn=Fn+`
varying vec2 uvRay;
varying vec4 glow;
void main(){
  float t=clamp(position.x,0.,1.);
  vec3 x=route(t);
  // Bridge each elevated photon position to the actual planetary limb.
  x.y-=abs(t-position.x)*mix(radii.x,radii.y,t)*.086;
  vec4 eye=modelViewMatrix*vec4(x,1.);
  vec2 d=normalize((modelViewMatrix*vec4(axes(t)[2],0.)).xy+vec2(.0001));
  eye.xy+=vec2(-d.y,d.x)*position.y*max(.27,-eye.z*.014);
  uvRay=vec2(t,position.y);
  glow=vec4(fire(t),fade*smoothstep(.12,.76,-eye.z)*(.10+.84*wake(t)));
  gl_Position=projectionMatrix*eye;
}`,zn=Fn+`
varying vec2 uvRay;
varying vec4 glow;
void main(){
  float t=uvRay.x;
  float y=abs(uvRay.y),w=max(.028,fwidth(uvRay.y)*.72);
  float flash=bell(9.*(fract(t*span*.19-flow*.33)-.5));
  float axis=bell(y/w)*(.64+.55*flash);
  float mist=.19*bell(y*5.)+.077*bell(y*2.2);
  gl_FragColor=vec4((glow.rgb*mist+mix(glow.rgb,vec3(1.),.56)*axis)*glow.a,1.);
}`,Bn=Fn+`
attribute float seed;
varying vec3 radiance;
void main(){
  float h=seed;
  float t=fract(position.x+1.81*flow/span);
  float loose=pow(h,5.);
  float behind=fract(position.x+flow*.09);
  bool local=fract(h*125.)<.41;
  if(local){
    float q=(behind*behind*4.7-.23)*sideway;
    float tail=head>.5?-1.:1.;
    t=head-q/span;
    if(t<0.||t>1.)t=head+tail*abs(q)*.74/span;
    t=clamp(t,0.,1.);
  }
  vec3 v=strand(t,position.y,position.z);
  vec3 variance=vec3(sin(h*399.45),cos(h*1104.93),sin(h*140.31));
  v+=variance*(.018+1.19*loose)*(.10+.90*cone(t));
  float distanceToCore=abs(head-t)*span;
  float plasma=bell(distanceToCore*.6);
  float shimmer=.42+.58*pow(.5+.5*cos(age*3.39+seed*359.),3.);
  float firefly=pow(fract(h*718.),41.);
  float fadeEnds=smoothstep(.0,.38,min(t,1.-t)*span);
  vec4 eye=modelViewMatrix*vec4(v,1.);
  float brilliance=(.22+.62*firefly)*shimmer*fadeEnds*smoothstep(.4,1.4,-eye.z);
  float size=clamp(8./max(.2,-eye.z),.58,1.48);
  gl_PointSize=size*(1.44+loose+.62*plasma+firefly*3.9);
  radiance=mix(fire(t),vec3(.88,.91,1.),.42*plasma)*brilliance*fade*(.13+1.23*wake(t));
  if(local)radiance*=.47*(.24+.76*sin(pi*behind))*(.16+.84*abs(sideway));
  gl_Position=projectionMatrix*eye;
}`,Vn=`
varying vec3 radiance;
void main(){
  vec2 c=gl_PointCoord-.5;
  float r=dot(c,c);
  gl_FragColor=vec4(radiance*(.81*exp(-r*31.)+.28*exp(-r*9.))*(1.-smoothstep(.16,.25,r)),1.);
}`,Hn=Fn+`
varying vec3 uvShell;
varying vec4 signalTint;
void main(){
  float a=tau*position.x,t=.5+.5*position.y,k=position.z;
  float phi=t*1.42;
  vec3 normalDir=vec3(cos(a)*sin(phi),cos(phi),sin(a)*sin(phi));
  float r=mix(radii.x,radii.y,k);
  float delay=(k==0.?head:1.-head)*span;
  vec3 center=mix(src,dst,k)-vec3(0.,r*1.08,0.);
  vec3 v=center+normalDir*r*(1.012+.002*sin(48.*phi-age*2.1));
  float intensity=.24*bell(delay*.20)+.76*bell(delay*.43);
  float facing=dot(normalDir,normalize(cameraPosition-v));
  signalTint=vec4(fire(k),fade*intensity*smoothstep(-.015,.1,facing));
  uvShell=vec3(a,t,k);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,Un=Fn+`
varying vec3 uvShell;
varying vec4 signalTint;
void main(){
  float a=uvShell.x,t=uvShell.y;
  float ripple=t*4.2-.41*age;
  float stripe=fract(ripple+.022*sin(a*9.+t*5.-age*.5)+.01*cos(21.*a-3.*age));
  float pulse=bell((stripe-.5)*7.)*.14+bell((stripe-.5)*32.)*.47;
  float gleam=.4+.6*pow(.5+.5*cos(a*6.+t*9.-age),2.);
  float power=bell(t*5.)*.46+(.021+gleam*pulse)*(1.-smoothstep(.02,.92,t));
  gl_FragColor=vec4(signalTint.rgb*signalTint.a*power,1.);
}`,Wn=Fn+`
varying vec3 harmonic;
varying vec4 waveform;
void main(){
  float a=position.x*tau,w=position.y,k=position.z;
  float q=fract(.36*age+k/4.);
  float d=q*(1.83+flight*.96);
  float s=sideway*(k==1.?-.37:1.);
  float taper=cone(head);
  float r=(.075+1.47*pow(q,.84))*(.24+.76*taper);
  float twist=a-1.6*q+.44*age;
  float shimmer=.034*sin(a*5.+age*1.24)+.009*cos(a*13.-age*2.1)+.055*cos(a*2.+age);
  r*=1.+w*.38+shimmer;
  float t=clamp(head-s*d/span,0.,1.);
  float fromTip=abs(t-head)*span/max(.01,d);
  float wave=cos(2.*twist+q);
  vec3 ray=vec3(cos(a)*r,sin(a)*r,s*(.44*w+.19*wave)*q);
  vec3 v=route(t)+axes(t)*ray;
  harmonic=vec3(twist,w,q);
  float energy=fade*bell(q*1.25)*smoothstep(.0,.15,q)*(1.-smoothstep(.64,1.,q))*fromTip*(1.21+.47*flight);
  waveform=vec4(mix(fire(head),vec3(.79,.91,1.),.36),energy);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(v,1.);
}`,Gn=Fn+`
varying vec3 harmonic;
varying vec4 waveform;
void main(){
  float a=harmonic.x,w=harmonic.y,q=harmonic.z;
  float crest=w+.08*cos(4.*a+age)+.023*sin(13.*a-2.*age);
  float spark=.16+pow(.5+.5*cos(a*3.+q*4.+.41*age),2.)*.95;
  float fine=bell(44.*crest)*.85+bell(8.*crest)*.26+bell(2.7*crest)*.14;
  float secondary=bell(53.*(crest-.24))*.34+bell(55.*(crest-.345))*.12;
  gl_FragColor=vec4(waveform.rgb*waveform.a*spark*(fine+secondary),1.);
}`,Kn=Fn+`
varying vec2 uvLight;
void main(){
  vec4 eye=modelViewMatrix*vec4(route(head),1.);
  vec2 tangent=normalize((modelViewMatrix*vec4(axes(head)[2],0.)).xy+vec2(.00001));
  uvLight=position.xy;
  float reach=(1.14+.17*flight)*clamp(-eye.z*.24,.48,1.25);
  eye.xy+=mat2(tangent,vec2(-tangent.y,tangent.x))*position.xy*reach;
  gl_Position=projectionMatrix*eye;
}`,qn=Fn+`
varying vec2 uvLight;
void main(){
  vec2 v=uvLight;
  float r=length(v);
  float a=atan(v.y,v.x+.000001);
  float rays=pow(.5+.5*sin(a*9.+age*.65),3.)*.12+.04*sin(28.*a+age);
  float caustic=.123+.008*sin(4.*a+age*2.3)+.011*cos(2.*a-age*.64);
  float glint=bell((r-caustic)*94.)+.56*bell((r-caustic)*44.);
  float ring=glint*(.55+.45*cos(a*5.-1.7*age));
  float flare=bell(279.*v.y)*bell(1.94*v.x)*.54+.14*bell(42.*v.y)*bell(3.2*v.x);
  float spike=bell((v.x+.36*v.y)*143.)*bell(v.y*6.7)*.29;
  float heart=bell(r*23.)*2.47+bell(r*12.)*.47+bell(r*6.9)*.23;
  vec3 lum=fire(head);
  vec3 light=mix(lum,vec3(.98,.98,1.),.68)*heart;
  light+=lum*(.54*ring+.14*bell(r*2.83)*(1.+rays)+.043*bell(r*1.8));
  light+=mix(vec3(.58,.85,1.),lum,.39)*(flare+spike);
  gl_FragColor=vec4(light*(1.-smoothstep(.66,.98,r))*fade,1.);
}`;function Jn(e,t,n,r=!1){let i=[],a=[];for(let o=0;o<n;o++){let n=i.length/3;for(let s=0;s<=e;s++)for(let c=0;c<=t;c++){let l=r?s===0?-1:s===e?2:(s-1)/(e-2):s/e;if(i.push(l,2*c/t-1,o),s<e&&c<t){let e=n+s*(t+1)+c;a.push(e,e+t+1,e+1,e+1,e+t+1,e+t+2)}}}let o=new k;return o.setAttribute(`position`,new b(i,3)),o.setIndex(a),o}function Yn(e){let t=new k,n=Y(351),r=new Float32Array(e*3),i=new Float32Array(e);for(let t=0;t<e;t++)r[t*3]=n(),r[t*3+1]=n()*2-1,r[t*3+2]=Math.floor(n()*8),i[t]=n();return t.setAttribute(`position`,new H(r,3)),t.setAttribute(`seed`,new H(i,1)),t}function Xn(e,t={}){let n=new a;e.add(n),n.name=`Light echoes`,n.visible=!1;let i={src:X(new L),dst:X(new L),radii:X(new h),loft:X(),span:X(),head:X(),fade:X(),age:X(),flow:X(),sideway:X(1),flight:X()};function o(e,t,r,a,o=l){let s=new o(t,new B({name:e,uniforms:i,vertexShader:r,fragmentShader:a,transparent:!0,blending:2,side:2,depthWrite:!1,depthTest:!0,forceSinglePass:!0}));return s.frustumCulled=!1,s.renderOrder=4,n.add(s),s}let s=t.quality===`performance`||t.fx===`low`||t.reduced||globalThis.innerWidth<680,c=o(`Chromatic plasma`,Jn(s?205:315,s?6:12,8),In,Ln);o(`Photon filament`,Jn(258,1,1,!0),Rn,zn);let u=o(`Photon debris`,Yn(s?12500:28500),Bn,Vn,V),d=o(`Polar interference`,Jn(112,38,2),Hn,Un),f=o(`Wavefronts`,Jn(124,7,4),Wn,Gn);o(`Caustic`,new U(2,2),Kn,qn);let p=null,m,g=1,_=1,v=!0;function y({visible:e,nodes:a,subject:o=`saturn`,p:s=0,blend:l=1,dt:h=.016,low:y=!1,quiet:b=!1,playing:x=!1,reverse:S=!1}){if(!v)return;if(n.visible=!!(e&&l>.001&&a?.[o]&&a?.earth&&o!==`earth`),!n.visible){p=null;return}let C=b||t.reduced||t.fx===`off`,w=Math.min(.09,Math.max(0,h)),T=C?1:-Math.expm1(-5.4*w),E=r.clamp(s,0,1),D=p===null||m!==o,O=D?0:E-p;D?(m=o,g=S?-1:1,_=+!y):x?g=S?-1:1:Math.abs(O)>1e-6&&(g=Math.sign(O)),p=E;let k=i;k.head.value=E,k.fade.value=l,k.loft.value=Sn(a[o].pos,a.earth.pos),k.radii.value.set(a[o].b.r,a.earth.b.r),Cn(a,o,0,k.src.value),Cn(a,o,1,k.dst.value),k.span.value=Math.max(2*k.loft.value,k.src.value.distanceTo(k.dst.value)),k.flight.value+=((!C&&(x||Math.abs(O)>1e-4)?1:0)-k.flight.value)*T,k.sideway.value+=(g-k.sideway.value)*T,C||(k.age.value+=w*(.72+.41*k.flight.value),k.flow.value+=w*(.28+.61*k.flight.value)*k.sideway.value),_+=(+!y-_)*T,u.geometry.setDrawRange(0,8200+Math.round((u.geometry.attributes.seed.count-8200)*_)),u.visible=f.visible=t.fx!==`off`,c.visible=t.fx!==`off`,d.visible=Math.min(E,1-E)*k.span.value<13}return{update:y,dispose(){v&&(v=!1,ye(n))}}}function Zn(e){let t=[];for(let e=0;e<9;e++)for(let n=0;n<144;n++)t.push(n/144,e,0,(n+1)/144,e,0);let n=new k;n.setAttribute(`position`,new b(t,3));let r={a:{value:new L},b:{value:new L},rise:{value:0},pulse:{value:0},presence:{value:0}},i=new B({transparent:!0,blending:2,depthWrite:!1,uniforms:r,vertexShader:`
    uniform vec3 a,b;
    uniform float rise,pulse;
    varying float path,opacity;
    void main(){
      float t=position.x,k=position.y,pi=3.14159265;
      path=t;
      float bow=sin(pi*t);
      float ripple=k*2.399+4.*t+pulse*4.;
      vec3 p=mix(a,b,t);
      vec3 wing=normalize(cross(a-b,vec3(0.,1.,0.)));
      p+=wing*(.055*k*sin(ripple)*bow);
      p.y+=bow*(rise+.07*k*cos(ripple));
      opacity=k<.5?.68:.087;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,fragmentShader:`
    uniform float pulse,presence;
    varying float path,opacity;
    void main(){
       float d=fract(pulse-path);
       float line=exp(-d*17.)+1.22*exp(-d*102.)+.6*exp(-(1.-d)*125.);
       vec3 tint=mix(vec3(1.,.49,.14),vec3(.19,.74,1.),smoothstep(.29,.75,path));
       gl_FragColor=vec4(tint+vec3(.32*line),presence*opacity*(.48+1.4*line));
    }`}),a=new u(n,i);return a.frustumCulled=!1,a.renderOrder=1,e.add(a),{update(e,t,n,i){a.visible=i>.001,a.visible&&(Cn(e,t,0,r.a.value),Cn(e,t,1,r.b.value),r.rise.value=Sn(r.a.value,r.b.value),r.pulse.value=n*.16+.35,r.presence.value=i)},dispose(){n.dispose(),i.dispose(),a.removeFromParent()}}}var Qn=`
  uniform float age,beat,front,pulse,energy,affinity,calm,fade;
  attribute vec4 skin;
  // Curvature travels out from each shoulder. The lateral arc contracts
  // on deep strokes to keep a constant apparent length along the edge.
  vec3 swim(vec3 p){
    float u=skin.x,v=skin.y,k=skin.z;
    float span=abs(p.x);
    float breath=.007*sin(beat*1.2+p.z*3.)+.006*pulse;
    if(k<.5){
      float s=max(0.,(span-.088)/.912);
      float t=beat-2.45*s-1.13*v+.081*p.x;
      float power=1.+.24*energy-.26*calm;
      float roll=power*(.523*sin(t)+.099*sin(t*2.+1.15))*s;
      p.x-=sign(p.x)*s*(1.-cos(roll))*.67;
      p.y+=s*(.048+.71*sin(roll))+.051*s*sin(t+1.56);
      p.y+=.045*s*v*v*sin(t*1.28-5.*v);
      p.z+=.046*s*s*sin(t-.58);
      p.y+=breath*(1.-s)*skin.w*sin(3.14159*v);
    }else if(k<1.5){
      p.x+=skin.w*(.019*sin(beat-u*1.17)+.012*energy)*u;
      p.y+=.035*u*sin(beat+.8-u*1.48)+breath;
      p.z+=.008*u*cos(beat);
    }else if(k<2.5){
      float q=age*1.48-5.32*u+.29*skin.w;
      p.x+=u*(.15*sin(q)+.031*sin(2.1*q+skin.w));
      p.y+=u*(.092*cos(q*.87)+.044*sin(q*1.62));
      p.z+=.041*u*sin(q+.35);
    }else if(k<3.5){
      float q=beat-u*2.65-abs(skin.w)*.31;
      p.x+=sign(skin.w)*u*.048*sin(q);
      p.y+=u*(.074*cos(q)+.013*sin(v*2.+q));
    }else p.y+=breath;
    return p;
  }
`,$n=Qn+`
  varying vec4 st;
  varying vec3 eye;
  void main(){
    st=skin;
    eye=(modelViewMatrix*vec4(swim(position),1.)).xyz;
    gl_Position=projectionMatrix*vec4(eye,1.);
  }
`,er=`
  varying vec4 st;
  varying vec3 eye;
  uniform float age,beat,front,pulse,energy,affinity,calm,fade;
  float bell(float x){return exp(-x*x);}
  float arc(float d,float width){
    float aa=max(fwidth(d)*.62,.00001);
    return (1.-smoothstep(width-aa,width+aa,abs(d)))*min(1.,width/aa);
  }
  float comb(float z,float width){
    float aa=max(.005,fwidth(z)*.56);
    return (1.-smoothstep(width-aa,width+aa,abs(fract(z+.5)-.5))) * min(1.,width/aa);
  }
  void main(){
    vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
    vec3 ray=normalize(eye);
    float edge=pow(1.-clamp(abs(dot(ray,n)),0.,1.),2.2);
    vec3 r=reflect(ray,n);
    float z=.38*r.x-.71*r.y-.33*r.z;
    float spec=.14*bell((z-.57)*2.8)+.65*bell((z-.67)*17.)+.22*bell((z+.41)*6.);
    vec3 gold=vec3(1.,.49,.112),teal=vec3(.23,.82,.94),opal=vec3(.79,.89,1.);
    float u=st.x,v=st.y,k=st.z;
    float light=.58+.19*affinity+.13*sin(beat-1.)+.34*pulse;
    vec3 color;
    float alpha;
    if(k<.5){
      if((gl_FrontFacing&&st.w<0.)||(!gl_FrontFacing&&st.w>0.))discard;
      float x=abs(2.*u-1.);
      float inner=bell(x*4.6);
      float crown=length(vec2(x/.18,(v-.337)/.263));
      float arch=pow(max(.001,x),.78)+.07*sin(v*4.+x*3.);
      float shell=bell((arch-.29)*10.);
      float veinPhase=arch*19.6+v*(.3+2.3*x)+.38*sin(x*12.+v*4.);
      float veins=comb(veinPhase,.036);
      float micro=comb(veinPhase*3.8+.4*sin(veinPhase*2.1),.048);
      float nerve=1.-smoothstep(.05,.48,abs(v-.57));
      float flow=bell((fract(.117*veinPhase-age*.16+.06*v)-.5)*12.);
      float cusp=arc(v-.08-.22*sin(3.14159*x),.005);
      float doppler=bell((x-.4-.35*sin(beat*.62))*7.);
      float caustic=bell((v-.26-.31*x)*7.);
      float ripple=.5+.5*sin(74.*v+4.2*sin(veinPhase*.57)+45.*arch-age*.86);
      float raycell=comb(veinPhase*(1.+smoothstep(.32,.98,v))+.21*sin(4.8*v+veinPhase),.037);
      float tide=1.-exp(-front*1.24);
      float radius=length(vec2(x,(v-.347)*(.67-.41*x)));
      float echo=bell((radius-1.385*tide)*22.)*smoothstep(.0,.12,tide);
      float line=arc(v-.035,.009)+.72*arc(v-.975,.004);
      float ridge=arc(arch-.28,.006)+.65*arc(arch-.324,.004);
      float gills=comb((v+.17*sin(8.*x))*23.,.125)*shell*nerve;
      vec3 shellColor=mix(vec3(.038,.117,.172),vec3(.073,.256,.327),caustic+.22*inner);
      color=shellColor*(.81+.26*inner+.57*doppler);
      float prism=.5+.5*cos(5.*x+4.*v+2.1*edge+sin(age*.49));
      color+=mix(vec3(.43,.56,.92),teal,prism)*(.20*edge+.23*light*shell);
      color+=opal*(spec*(.34+.29*prism)+.13*edge);
      color+=mix(teal,opal,flow)*(.64*veins+.19*micro)*(.31+.42*nerve+.73*flow+.44*pulse);
      color+=mix(opal,teal,prism)*(.28*cusp+.71*line+.49*ridge+.33*gills);
      color+=teal*(.38*raycell+.11*ripple)*smoothstep(.38,.64,v)*(.5+.7*flow);
      float synapse=bell((fract(veinPhase*.34+.13*sin(v*6.)-age*.096)-.5)*26.);
      color+=gold*(.18+.42*pulse)*synapse*nerve;
      color+=mix(gold,opal,.52)*(.29+.64*veins+.4*micro+.17*flow)*echo;
      float rim=bell(v*13.)+.48*bell((v-.965)*17.);
      color+=mix(teal,opal,.44)*rim*(.39+.22*light);
      // A luminous heart with a pair of shell ridges and a pulse
      // propagating down an articulated spine.
      float ring=arc(crown-.53-.03*sin(beat),.023)+.53*arc(crown-.76,.011);
      float spine=bell(x*43.)*(.61+.39*cos(v*46.-age*2.3))*smoothstep(.16,.7,v);
      float seed=bell(length(vec2(x*37.,(v-.347)*18.)));
      float wash=bell(crown*1.64);
      color*=1.-smoothstep(.08,.36,inner)*.16-.68*wash;
      color+=gold*(.57*ring+.71*spine+wash*.41+seed*.96+.21*ridge+.19*gills)*light;
      color+=mix(gold,vec3(1.),.43)*(.23*seed+.12*spine);
      alpha=clamp(.27+.37*inner+.19*edge+.23*rim+.11*micro+.38*veins+.21*spec+.41*line+.4*ridge+.2*shell+.28*wash+.25*echo+.1*light,.0,.97);
    }else if(k<1.5){
      float rim=bell(v*18.)+bell((v-1.)*18.);
      color=mix(vec3(.108,.375,.451),opal,.61*edge+spec+.69*rim+.28*u);
      color+=gold*(.43*bell((u-.87)*9.)+.08*comb(v*7.,.12));
      alpha=.51+.22*edge+.26*rim;
    }else if(k<3.5){
      float centre=bell((v-.5)*8.);
      float rim=bell(v*15.)+bell((v-1.)*15.);
      float dash=bell((fract(u*2.5-.41*age+.2*st.w)-.5)*7.);
      color=mix(teal,opal,.28+.7*spec);
      if(abs(st.w)<.5)color=mix(gold,opal,.23+.3*centre);
      color*=.71+.37*centre+.27*rim+.65*dash;
      alpha=(.18+.23*centre+.41*rim+.2*spec+.21*dash)*(1.-smoothstep(.59,1.,u))*(.84+.27*light);
      if(k>2.5)alpha*=.54;
    }else{
      color=mix(vec3(.016,.056,.078),mix(gold,teal,.3),.86*edge)+opal*spec;
      color+=teal*.51*arc(v-.57,.045);
      alpha=.95;
    }
    gl_FragColor=vec4(max(color,0.),clamp(alpha*fade,0.,1.));
  }
`,tr=Qn+`
  attribute vec4 lit;
  varying vec4 lamp;
  void main(){
    vec4 point=modelViewMatrix*vec4(swim(position),1.);
    gl_Position=projectionMatrix*point;
    float size=lit.x*length(modelViewMatrix[0].xyz)*projectionMatrix[1][1]*410./max(gl_Position.w,.04);
    float twinkle=.57+.43*sin(1.7*age+lit.w*83.+skin.x*2.);
    float bright=lit.z>.5?.62+.36*energy+.55*pulse+.12*twinkle:(.45+1.1*twinkle)*min(1.,size*.83);
    gl_PointSize=min(152.,max(1.24,size));
    if(lit.z>2.5){
      float count=affinity*7.;
      float rank=lit.z-2.;
      bright*=1.72*smoothstep(rank-.82,rank-.03,count);
    }
    if(lit.z>1.5){
      // The lower lens lives on the other side of the disc. Its light
      // comes through at grazing angles rather than casting a second sun.
      vec3 up=normalize(normalMatrix*vec3(0.,skin.w,0.));
      bright*=.56*smoothstep(-.28,.43,dot(normalize(-point.xyz),up));
    }
    lamp=vec4(lit.y,lit.z,bright*fade,lit.w);
  }
`,nr=`
  varying vec4 lamp;
  void main(){
    float d=length(2.*gl_PointCoord-1.);
    vec3 rgb=mix(vec3(.39,.85,1.),vec3(1.,.59,.224),lamp.x);
    float weight=(1.-smoothstep(.0,1.,d));
    if(lamp.y>.5)weight*=.69*exp(-5.9*d)+.3*exp(-d*d*6.);
    if(lamp.y>2.5){
      vec2 p=abs(gl_PointCoord*2.-1.);
      weight+=.93*exp(-21.*d*d)+.57*exp(-31.*min(p.x,p.y)-3.1*d);
      rgb=vec3(1.,.584,.206);
    }
    gl_FragColor=vec4(rgb,weight*lamp.z);
  }
`,rr=e=>Math.sin(e*Math.PI),ir=e=>Math.exp(-e*e);function ar(e,t,n){let r=Math.abs(e),i=ir(r*3.7),a=(1-r)**.61,o=.485-.7*r**1.42-.036*ir(r*10)-a*(.98-.94*r+.38*r*r-.155*ir((r-.5)*4.5))*t;return[e,n*(Math.sqrt(Math.max(0,rr(t)))*(.012*a+.087*i*(.84+.23*Math.cos((t-.38)*Math.PI))))+.022*rr(t)*a+.032*i*(1-2*t),o]}function or(e,t,n){let r=(n-.52)*(2.4+2.63*t),i=.052*(1-t)**.4+.007,a=.157+.055*rr(t*.96)-.033*t+i*Math.sin(r),o=.015+.062*t-.046*rr(t)+i*(1-Math.cos(r)),s=.338+.32*t+.035*n*t;return[e*a,o,s]}function sr(e,t,n){let r=Math.abs(e),i=Math.sign(e),a=[1.65,1.29,.96,.68][r],o=Math.max(0,1-t)**.56*(r===0?.009+.018*ir((t-.77)*9):.018+.017*rr(t))+18e-5,s=t*8.6+Math.PI*r*.42;return[i*(r*.034+t*(.063+r*.045)+.052*rr(t*1.63)*rr(t))+(2*n-1)*o*Math.sin(s),-.019+.029*rr(t)*Math.cos(t*9+r)+(2*n-1)*o*Math.cos(s),-.29-t*a]}function cr(e,t,n){let r=Math.sign(e),i=Math.abs(e)-1,a=.123+i*.049+(.086+i*.021)*rr(t*.75),o=(1-t)**.68,s=-.177+.039*i-(.53-i*.043)*t;return[r*(a+(n-.5)*.098*o),.03*rr(t)*Math.cos(i*1.3)+(n-.5)*o*.038,s]}function lr(e,t,n){let r=Q*t,i=Math.PI*(n-.5),a=Math.cos(i);return[e*(.203+.023*a*Math.cos(r)),.041+.022*Math.sin(i),.355+.03*a*Math.sin(r)]}function ur(e){let t=[],n=[],r=[];function i(e,i,a,o,s){let c=n.length/4;for(let l=0;l<=i;l++){let u=l/i;for(let d=0;d<=e;d++){let f=d/e;if(t.push(...s(f,u)),n.push(f,u,a,o),d<e&&l<i){let t=c+l*(e+1)+d,n=t+e+1;r.push(t,t+1,n,n,t+1,n+1)}}}}for(let t of[-3,-2,-1,0,1,2,3])i(e?44:83,e?2:5,2,t,(e,n)=>sr(t,e,n));for(let t of[-3,-2,-1,1,2,3])i(e?19:33,e?2:6,3,t,(e,n)=>cr(t,e,n));for(let t of[-1,1])i(e?25:40,e?7:12,1,t,(e,n)=>or(t,e,n));for(let t of[-1,1])i(e?64:112,e?20:42,0,t,(e,n)=>ar(2*e-1,n,t));for(let e of[-1,1])i(16,9,4,e,(t,n)=>lr(e,t,n));let a=new k;return a.setAttribute(`position`,new b(t,3)),a.setAttribute(`skin`,new b(n,4)),a.setIndex(r),a.boundingSphere=new E(new L(0,0,-.62),1.69),a}function dr(){let e=Y(1289),t=[],n=[],r=[];function i(i,a,o,s,c=0){t.push(...i),n.push(...a),r.push(o,s,c,e())}let a=[[0,.668],[-.325,.45],[.325,.45],[-.533,.552],[.533,.552],[-.762,.422],[.762,.422]];for(let e=0;e<a.length;e++){let[t,n]=a[e];for(let r of[-1,1]){let a=ar(t,n,r),o=[(t+1)*.5,n,0,r];i(a,o,.091,1,3+e),i(a,o,.021,1,3+e)}}for(let t of[-1,1]){if(t>0)for(let e of[-1,1]){let t=ar(0,.347,e);t[1]+=.003*e,i(t,[.5,.347,0,e],.205,1,2),i(t,[.5,.347,0,e],.042,1,2)}i(or(t,.94,.38),[.94,.38,1,t],.064,.35,1),i(ar(t*.97,.06,1),[.5+t*.485,.06,0,1],.09,0,1);for(let n=0;n<34;n++){let r=(n+1)/35,a=.034+.012*rr(r*2);i(ar(t*r,a,1),[.5+t*r*.5,a,0,1],.004+e()*.006,n%4==0?.9:.03)}}for(let t=0;t<970;t++){let t=(e()-.5)*1.99,n=.036+.93*e(),r=e()>.45?1:-1,a=ar(t,n,r);a[1]+=.001*r,i(a,[(t+1)/2,n,0,r],.002+e()**3*.009,e()>.81?.9:.05)}for(let t=0;t<580;t++){let t=e(),n=e(),r=Math.floor(e()*7)-3,a=sr(r,t,n),o=.005+.071*t*t;a[0]+=o*(e()-.5),a[1]+=o*(e()-.5),i(a,[t,n,2,r],.002+e()**4*.007,r===0?.8:0)}let o=new k;return o.setAttribute(`position`,new b(t,3)),o.setAttribute(`skin`,new b(n,4)),o.setAttribute(`lit`,new b(r,4)),o.boundingSphere=new E(new L(0,0,-.62),1.69),o}function fr({low:e=!1}={}){let t=new a,n=e;t.name=`Wildlight • opaline ray`;let r=Object.fromEntries([`age`,`beat`,`front`,`pulse`,`energy`,`affinity`,`calm`,`fade`].map(e=>[e,{value:+(e===`fade`)}])),i={uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1},o=new B({...i,name:`Opal mantle`,vertexShader:$n,fragmentShader:er,side:2});o.forceSinglePass=!0;let s=new l(ur(e),o),c=new V(dr(),new B({...i,name:`Phosphorescent cells`,vertexShader:tr,fragmentShader:nr,blending:2}));s.renderOrder=6,c.renderOrder=7,t.add(s,c);let u=!0,d=0,f=.73,p=!0,m=4,h=!1;function g({time:e=0,dt:i=.016,pulse:a=0,energy:o=0,affinity:s=0,calm:l=0,opacity:g=1,quiet:_=!1,low:v=n}={}){if(!u||(t.visible=g>.001,!t.visible))return;let y=Math.min(.09,Math.max(0,i)),b=_||p?1:-Math.expm1(-y*6);p&&!_&&(d=e,f+=e*1.67),p=!1,a>.43&&!h?(m=0,h=!0):a<.17&&(h=!1),m=_?4:Math.min(4,m+y),r.front.value=m,r.pulse.value+=(a-r.pulse.value)*(_?1:-Math.expm1(-y*18)),r.energy.value+=(o-r.energy.value)*b,r.affinity.value+=(s-r.affinity.value)*b,r.calm.value+=(l-r.calm.value)*b,_||(d+=y,f+=y*(1.67+.91*r.energy.value-.56*r.calm.value)),r.age.value=d,r.beat.value=f,r.fade.value=g,c.geometry.setDrawRange(0,v?540:c.geometry.attributes.lit.count)}return{root:t,update:g,dispose(){u&&(u=!1,ye(t))}}}function pr(e){let t=3700,n=Y(7162),r=new H(new Float32Array(t*3),3).setUsage(y),i=new Float32Array(t*4);for(let e=0;e<t;e++)r.setZ(e,-20),i.set([n(),n(),n(),e%4],e*4);let a=new k;a.setAttribute(`position`,r),a.setAttribute(`seed`,new H(i,4));let o={age:{value:0},ratio:{value:1},brightness:{value:1},px:{value:1}},s=new B({uniforms:o,depthWrite:!1,depthTest:!1,transparent:!0,blending:2,vertexShader:`
 attribute vec4 seed;uniform float age,ratio,brightness,px;varying vec4 colour;
 void main(){
   float t=age-position.z;
   if(t<0.||t>3.5){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;colour=vec4(0.);return;}
   vec3 p=vec3(position.x*ratio,position.y,0.);
   float loose=step(1.5,seed.w);
   float flow=position.z*5.+t*.68;
   float spread=(.002+.007*t)*seed.w+loose*t*.058;
   p.xy+=vec2(cos(flow+seed.x*4.),sin(flow+seed.x*4.))*spread;
   p.y+=t*t*.019*(.2+seed.y);
   p.z-=.07*t*seed.x;
   float fade=exp(-t*(.67+.23*seed.y))*(1.-smoothstep(2.2,3.5,t));
   float light=step(.92,seed.z);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
   gl_PointSize=clamp(px*(1.78+2.2*seed.y+light*4.2+8.*(1.-step(.5,seed.w))),1.,18.);
   colour=vec4(mix(vec3(.43,.84,1.),vec3(1.,.67,.26),step(.6,seed.x)),fade*brightness*(.73+.65*light));
 }`,fragmentShader:`varying vec4 colour;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);
   gl_FragColor=vec4(colour.rgb,colour.a*(.27*exp(-4.*d)+.84*exp(-16.*d)));
 }`}),c=new V(a,s);c.frustumCulled=!1,c.renderOrder=10,e.add(c);let l=0,u=0,d=-10,f=0,p=!1,m=!1;function h(e,n,i,a){if(!p)return;i-d>.22&&(l=e,u=n);let o=Math.hypot((e-l)*a,n-u);if(o<.002&&i-d<.045)return;let s=Math.min(62,Math.max(1,Math.ceil(o*282)));for(let a=1;a<=s;a++){let o=a/s;for(let a=0;a<4;a++)r.setXYZ(f,l+(e-l)*o,u+(n-u)*o,i),f=(f+1)%t}l=e,u=n,d=i,m=!0}function g(e,t,n,i){p=n>.01,p||(d=-10),c.visible=p&&e-d<3.5,c.visible&&(o.age.value=e,o.ratio.value=t,o.brightness.value=n,o.px.value=i,m&&=(r.needsUpdate=!0,!1))}return{stamp:h,draw:g}}var mr=`
uniform float age,pulse,aspect,veil,pixels,time,known,span;
uniform vec3 head;
uniform vec2 contact;
uniform vec3 ink;
uniform vec3 history[40];
attribute vec4 seed;
varying vec3 tone;
varying float flash;
const float pi=3.14159265;
const float tau=6.2831853;
float bell(float x){return exp(-x*x);}
void main(){
  float a=seed.x,b=seed.y,c=seed.z,k=seed.w;
  float amp=1.,size=1.;
  vec3 w=vec3(0.);
  vec3 color=mix(vec3(.28,.77,1.),vec3(.88,1.,1.),c);
  if(position.x<.5){
    // Depth-partitioned shoals flutter in each other's wake.
    float j=floor(k*6.);
    float d=fract(time*(.018+.003*j)+.32*j+(a-.5)*.29);
    float route=d*tau;
    float y=.29+.45*cos(.63*j+time*.133)+.24*sin(route*2.+j*1.3);
    float swim=(b-.5)*.31*(.38+.6*c);
    w=vec3((d*2.-1.)*(aspect+.62),y+swim+.021*sin(a*27.+time*3.),-.26-.34*c);
    w.x+=.083*cos(time*.24+j*2.+b);
    vec3 delta=w-head;
    w+=delta*.64*exp(-4.1*dot(delta,delta));
    float beat=bell((d-.52)*2.4);
    amp=(.034+.59*pow(c,5.))*(.45+.55*beat)*(.55+.45*cos(time*1.42+b*73.));
    size=.75+2.36*pow(c,4.);
    color=mix(color,ink,.3+.3*sin(j));
  }else if(position.x<1.5){
    // Continuously sample the bent path left behind the wings.
    float u=fract(a+time*.083);
    float index=u*38.99;
    int i=int(floor(index));
    w=mix(history[i],history[i+1],fract(index));
    float side=k>.5?1.:-1.;
    float r=(.058+.33*u)*b;
    float theta=11.*u+tau*c+time*.43;
    w.x+=span*(.66*side*(1.-u)+r*cos(theta)-.8*u);
    w.y+=span*(.47*u+.16*sin(6.*u+time*.5+.61*side)+r*sin(theta));
    w.z-=span*(.43+.31*sin(5.*u))*u;
    amp=sin(u*pi)*(.11+.24*c)*(1.+1.3*pulse);
    size=.68+1.67*b*b;
    color=mix(color,ink,smoothstep(.5,1.,c));
  }else if(position.x<2.5){
    // Propagating signal and a softer, larger surface returning from the heart.
    float reply=step(.53,k);
    float t=(age-reply*1.035)/mix(1.42,2.67,reply);
    float angle=tau*a+.11*time;
    float r=(.025+1.64*(1.-exp(-max(0.,t)*1.58)))*mix(.67,1.,reply);
    r+=.024*sin(8.*angle+time)*r+.089*(b-.5)*r*c;
    vec2 origin=mix(contact,head.xy,reply);
    w=vec3(origin+vec2(cos(angle),sin(angle))*r,.02+.07*cos(angle*2.+t*3.));
    amp=sin(pi*clamp(t,0.,1.))*(.16+.56*b)*(.28+.89*pow(.5+.5*cos(angle*3.+t),3.));
    size=1.14+2.46*c;
    color=mix(ink,vec3(.63,.95,1.),reply);
  }else if(position.x<3.5){
    float t=clamp((age-a*.4)/.92,0.,1.);
    vec2 to=head.xy-contact;
    vec2 n=normalize(vec2(-to.y,to.x)+.001);
    float wave=sin(pi*t);
    w=vec3(contact+to*t+n*wave*(.145*cos(k*8.)+.033*b),head.z*t+.12*wave);
    amp=wave*(.22+.44*b);
    size=1.+1.88*c;
    color=mix(ink,vec3(.89,1.,1.),t);
  }else{
    // One persistent satellite per distinct reply, each with a tiny tail.
    float i=position.y;
    float f=position.z;
    float radius=(.81+.17*cos(i*2.3+time*.3))*span;
    float theta=i*2.39996+time*(.34+.025*i)-f*.41;
    w=head+vec3(cos(theta),.53*sin(theta)+.21*sin(time*.38+theta),.54*sin(theta))*radius;
    w.xy+=vec2((b-.5)*f,(c-.5)*f)*.036;
    color=mix(ink,vec3(1.,.96,.76),c);
    size=f<.001?13.:1.27+1.6*b;
    amp=step(i+.25,known)*((f<.001?1.27:.56)*(1.-f))*(.78+.27*sin(time*1.3+i));
  }
  vec4 mv=modelViewMatrix*vec4(w,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*pixels*.94/max(.2,1.-w.z*.38),1.,24.);
  tone=color*amp*veil*(position.x==2.?2.3:1.65);
  flash=step(5.,size);
}`,hr=`varying vec3 tone;varying float flash;
void main(){
  vec2 d=gl_PointCoord*2.-1.;
  float rr=dot(d,d);
  float value=exp(-rr*4.)*.94;
  if(flash>.5)value=exp(-rr*39.)*1.4+.35*exp(-rr*3.5)+.58*exp(-min(abs(d.x),abs(d.y))*29.-rr*2.);
  gl_FragColor=vec4(tone*value,1.);
}`;function gr(e){let t=Y(73079),n=[],r=[];function i(e,i=0,a=0){n.push(e,i,a),r.push(t(),t(),t(),t())}for(let e=0;e<7;e++)for(let t=0;t<80;t++)i(4,e,t/80);for(let e=0;e<14e3;e++)i([0,2,0,1,2,0,1,3,0,1][e%10]);let a=new k;a.setAttribute(`position`,new b(n,3)),a.setAttribute(`seed`,new b(r,4));let o=Object.fromEntries([`age`,`pulse`,`aspect`,`veil`,`pixels`,`time`,`known`,`span`].map(e=>[e,{value:1}])),s=Array.from({length:40},()=>new L);o.history={value:s},o.head={value:new L},o.contact={value:new h},o.ink={value:new N};let c=new V(a,new B({vertexShader:mr,fragmentShader:hr,uniforms:o,transparent:!0,depthWrite:!1,blending:2}));c.frustumCulled=!1,c.renderOrder=8,e.add(c);let l=-10;return function({time:e,age:t,dt:n,aspect:r,pixels:i,opacity:u,head:d,span:f,color:p,known:m,pos:h,pulse:g,low:_,reset:v}){if(v||e<l)for(let e of s)e.copy(d);if(e-l>.042||v){for(let e=39;e>0;e--)s[e].copy(s[e-1]);l=e}o.head.value.copy(d),s[0].copy(d),o.contact.value.set(h[0]*r,h[1]),o.ink.value.set(p),o.known.value=m,o.time.value=e,o.pulse.value=g,o.age.value=t,o.span.value=f,o.pixels.value=i,o.aspect.value=r,o.veil.value=u,c.visible=u>.001,a.setDrawRange(0,_?6600:14560)}}var{clamp:_r,smoothstep:vr,lerp:yr}=r,br={saturn:`#ffd697`,mercury:`#f6e8e6`,venus:`#f4a86b`,mars:`#ff916e`,jupiter:`#ffb281`,uranus:`#8bffe6`,neptune:`#6dbbff`},xr=new L,Sr=new L,Cr=new L;function wr(e,t,n,r){let i=e.eye.distanceTo(e.center);Cr.subVectors(e.eye,e.center).normalize(),Sr.crossVectors(e.up,Cr).normalize(),xr.crossVectors(Cr,Sr).normalize();let a=i*Math.tan(e.fov*Math.PI/360);return e.center.addScaledVector(Sr,-a*t*n.x*r),e.center.addScaledVector(xr,-a*n.y*r),e}function Tr(e,t,n,r,i,a){let o=Pn(e,t,n.world,0,r,n.blend),s=n.blend*n.meet,c=vr(r,.65,1.24),l=.018*Math.sin(a*.36),u=Math.exp(-(((n.age-2.72)/1.39)**2)),d=yr(.27,.535,c)+i.x*.052+l,f=yr(.37,.056,c)+i.y*.042-.017*Math.cos(.33*a);return o.fov+=s*((n.world===`saturn`?4.6:10.5)+u*2.4),wr(o,r,{x:d,y:f},s)}function Er(e,t){let n=new a,r=new a;n.name=`Wildlight • tide pool`,n.add(r),e.add(n);let o=fr({low:t.quality===`performance`||innerWidth<650});r.add(o.root);let s=gr(r),c=pr(r),l=new h,u=new h,d=new L,f=new i(0,0,0,`ZXY`),p=!1,m=!1,g=0,_=-20,v=0,y=0,b=0,x=-1,S=0,C=0,w=0,T=0,E=.5,D={x:0,y:0,visible:!1,r:.01},O=me();function k(e,t,n){Number.isFinite(e)&&Number.isFinite(t)&&(v=Math.min(1,v+Math.hypot(e-l.x,t-l.y)*.64),l.set(e,t),_=g,n&&c.stamp(e,t,g,D.aspect||1))}function A(){n.visible=!1,m=!1,D.visible=!1}function j({camera:e,dt:i,time:a,wild:h,signal:k,tempo:j,overview:M,mode:N,low:P,height:F,width:I,arriving:ee,hover:L,quiet:R,world:z}){(h&&x!==h.callId||p&&!h)&&(O=me(),x=h?.callId??-1),h?.answered&&O.bonds.length!==h.bonds.length&&(O=me());let B=!!h,V=!m||p!==B,te=h?h.bonds.length:O.bonds.length;if(!B&&(!(te>0&&(N===`artifact`||N===`system`||N===`world`))||t.fx===`off`)){A(),p=B;return}n.visible=!0,p=B,m=!0;let ne=R?0:Math.min(.083,Math.max(i,0));g+=ne,v*=Math.exp(-ne*2.6);let H=e.aspect,re=Math.tan(e.fov*Math.PI/360),ie=vr(H,.61,1.27),U=R?0:g,W=h?.age??40,G=R?0:vr(W,.12,1.45)*(1-vr(W,3.5,6.4)),K=R?0:.76*Math.exp(-((((h?.note??30)-.35)/.34)**2))+Math.exp(-(((W-1.22)/.39)**2))+.53*Math.exp(-(((W-2.73)/.49)**2)),q=o.root,J=Math.min(1,Math.max(0,(g-_)/3.4)),ae=B&&!R?1-vr(g-_,.38,3.7):0;u.lerp(l,V||R?1:-Math.expm1(-ne*6.8));let oe=h?.pos??[0,0],se,ce,le,ue;if(B){let e=yr(-.134,-.338,ie)+(.093+.05*ie)*Math.sin(U*.35-.13)+Math.sin(.81*U)*.022,t=yr(.005,.078,ie)+.096*Math.sin(.527*U+.69)+.028*Math.sin(1.39*U),n=yr(e,_r(u.x,-.62,.58),.82*ae),r=yr(t,_r(u.y,-.32,.51),.83*ae),i=.69*G*(1-.85*ae);se=yr(n,_r(oe[0],-.55,.48),i)*H,ce=yr(r,_r(oe[1],-.25,.51),i),le=Math.min(H*.625,.694)*(.94+.048*Math.sin(.41*U)+.26*G),ue=h.meet*(.17+.83*h.blend)}else{let e=N===`world`?1:-1,t=U*.22+(k?.p||0)*3.5;se=H*e*(.59+.145*Math.cos(t+.68)),ce=.32+.17*Math.sin(t*1.41+.8),k&&(ce+=.09*Math.sin(t*1.7),se*=.95),I<650&&(ce=.37+.062*Math.sin(t),se*=.77),le=Math.min(H*.13,.155)*(1+.1*Math.sin(.49*U)),ue=ee?0:L?.27:.71}if(V||R)S=se,C=ce,w=T=0,E=le,y=ue,b=0;else{let e=B?G>0?3.3:ae>0?4.3:2.45:2.28,t=Math.exp(-e*ne),n=w+e*(S-se),r=T+e*(C-ce);S=se+(S-se+n*ne)*t,C=ce+(C-ce+r*ne)*t,w=(w-n*e*ne)*t,T=(T-r*e*ne)*t,E+=(le-E)*-Math.expm1(-ne*2.75),y+=(ue-y)*-Math.expm1(-ne*5.3),b+=(_r(w*.84,-.58,.58)-b)*-Math.expm1(-ne*3.45)}n.position.copy(e.position),n.quaternion.copy(e.quaternion),r.position.set(0,0,-.76),r.scale.setScalar(.76*re),d.set(S,C,.048*Math.sin(U*.47)-.039),q.position.copy(d),q.scale.setScalar(E);let de=.73*Math.cos(.34*U+.4)+b+.12;f.set(.67+.12*Math.sin(U*.51)-.11*G,_r(de,-1.02,1.02),-.235+.159*Math.sin(U*.38)+.42*b,`ZXY`),q.quaternion.setFromEuler(f);let fe=R?ue:Math.min(y,ue+.12),pe=te/7;o.update({dt:ne,time:U,pulse:K,energy:_r(.1+v*.46+G*.42+Math.abs(w)*.14,0,1),affinity:pe,calm:J,opacity:fe,quiet:R,low:P}),s({time:U,dt:ne,age:W,aspect:H,pixels:_r(F/840,.72,1.8),head:d,span:E,color:br[h?.world||k?.subject||z||O.last]||`#f3dbba`,known:te,pos:oe,pulse:K,low:P||!B,reset:V,opacity:t.fx===`off`?0:fe*(B?1:.35)}),c.draw(U,H,B&&!R?fe:0,_r(F/890,.81,1.8));let he=1-d.z*re;D.x=S/(H*he),D.y=C/he,D.visible=fe>.25,D.r=E*.85,D.aspect=H}function M(e,t){let n=D;return n.visible&&Math.hypot((e-n.x)*n.aspect,(t-n.y)*1.26)<n.r}return{draw:j,hide:A,hit:M,pointer:k,dispose(){o.dispose(),ye(n)}}}var Dr=r.clamp,Or=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,kr=e=>{let t=Dr(e,0,1);return t*t*(3-2*t)},Ar=Math.PI/180;function jr(t,n,i){let o=document.createElement(`canvas`),s=o.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!s)throw Error(`Graphics acceleration unavailable`);let c=new ie({canvas:o,context:s,antialias:!0,alpha:!1});c.setClearColor(198153),t.prepend(o),o.tabIndex=0,o.setAttribute(`aria-label`,`3D environment. Drag to orbit, pinch or scroll to zoom. Use the arrow keys to turn.`);let l=new ne,u=new e(46,1,.005,600),d=new AbortController,f=d.signal,p=X(0),m=Ee(n),g=Pe(p,$,n),_=He(p,innerWidth<740),v=vt(c,n,i),y=bt(c,n,v),b=new h,x=new a;x.add(g.root,_.particles),l.add(m.sky,x);let S=Ft(l,p,n),C=en(l,S,p,i,c),w=Ut(l,n),T,E=me().bonds.length,D=-1e3,O,k,j,M=null,N=0,P=0,I=0,ee=Z(),L=_.u,R=qt(l,n),z,B,V=!0,te=!1,H=0,re=0,U=0,W=``,G=``,K=``,q=null,J=0,ae=!0,ue=1,pe=0,ge=0,ve=0,be=0,Y=0,xe=0,Se=``,Ce=!1,Q,we=!1,Te=0,De=!1,Oe=!1,ke=0,Ae,je=0,Me=0,Ne=0,Fe=0,Ie=0,Le=0,Re=!1,ze=0,Be=0,Ve=new Map(Object.entries(se(`cameras`,{})||{})),Ue=new Map,We=new h,Ge=new A,Ke=Z(0,0,0),qe={yaw:0,pitch:.5,zoom:1},Je={...qe},Ye={eye:Z(0,0,5),center:Z(0,0,0),up:Z(0,1,0),fov:46},Xe=new Map,Ze=new Map,Qe=new Map,$e=`http://www.w3.org/2000/svg`,et=document.createElementNS($e,`svg`);et.setAttribute(`aria-hidden`,`true`),et.setAttribute(`class`,`guides`),t.append(et);for(let e of ce){let n=document.createElement(`button`);n.className=`orbtag`,n.hidden=!0,n.dataset.go=`world/`+e.id,n.innerHTML=`<i></i><span>`+e.name+`</span>`,n.setAttribute(`aria-label`,`Visit `+e.name),n.onpointerenter=()=>{Se=e.id,S.hover(Se),$()},n.onpointerleave=()=>{Se=``,S.hover(``),$()},t.append(n),Xe.set(e.id,n);let r=document.createElementNS($e,`line`);et.append(r),Ze.set(e.id,r)}function $(){V||document.hidden||te||H||(H=requestAnimationFrame(ht))}function tt(){z=t.clientWidth||innerWidth,B=t.clientHeight||innerHeight,u.aspect=z/B,u.updateProjectionMatrix();let[e,r,i]=he[n.quality]||he.auto,a=Math.min(Math.max(devicePixelRatio,n.quality===`auto`?1:1.12),e,Math.sqrt((n.quality===`auto`?208e4:r*135e4)/(z*B)))*ue;c.setPixelRatio(a),c.setSize(z,B,!1),L.pixels.value=Math.min(1.8,a*B/850+.24),_.setDensity(i*(n.fx===`low`?.66:1)*(n.quality===`auto`?.84*ue:1)),$()}function nt(){if(!Q){let e=Object.assign({"./bodies.js":()=>oe(()=>import(`./bodies-BauvtHy6.js`),__vite__mapDeps([8,1,2]),import.meta.url)})[`./bodies.js`];e&&(Q=e().then(e=>S.setup(e,()=>{$()})).then(()=>{Ce=!0,G&&K&&!q&&S.mode(G,K),$()}).catch(e=>i.error(e)))}}function rt(){(n.reduced||n.fx===`off`)&&_.reset(),n.reduced&&(Ne=0,Fe=0,ae=!1,xe=0,ct()),ue=1,pe=ge=ve=be=Y=0,tt()}function it(e,t,n,r={}){e.addEventListener(t,n,{...r,signal:f})}function at(){let e=Z(0,0,0),t=Z(0,1,0),r=le(G),i=u.aspect<.85,a=58.85*Math.max(1.045,(i?1.28:1.52)/u.aspect)*Math.max(1,fe/35.66)/Je.zoom,o=48;if(r){let t=S.nodes[r.id];e.copy(t.pos),a=([`saturn`,`uranus`].includes(r.id)?6.68:r.id===`sun`?4.22:3.96)*Math.max(1,(r.id===`saturn`?1.04:.94)/u.aspect)*r.r/Je.zoom,a=Math.max(r.r*(r.id===`saturn`?2.6:1.15),a),o=41}let s=Z(Math.sin(Je.yaw)*Math.cos(Je.pitch),Math.sin(Je.pitch),Math.cos(Je.yaw)*Math.cos(Je.pitch)),c=e.clone().addScaledVector(s,a);if(!n.reduced&&W!==`artifact`){let e=xe?0:r?.r*.042||.55;c.x+=e*(b.x+.48*Math.sin(U*.24)),c.y+=e*(b.y+.34*Math.sin(U*.36))}return r?i?e.y-=a*.092:e.addScaledVector(Z().crossVectors(s,t).normalize(),a*.147):(e.y-=a*(i?.029:.028),t.applyAxisAngle(s,i?-.85:-.14)),{eye:c,center:e,up:t,fov:o}}function ot(){W&&W!==`artifact`&&!K&&(Ve.set([W,G,K].join(`/`),{...qe}),de(`cameras`,Object.fromEntries(Ve)))}function st(e,t=!0){we=!1,je=0,De=Oe=!1,Te=0,i.eclipse(!1),t&&ot();let[r,a,s]=e.split(`/`);E=me().bonds.length,v.view(e);let c=W,l=G,d=!!(K||s),f=d&&a===l&&[`rings`,`skim`,`surface`,`flare`,`storm`,`pole`,`jezero`,`olympus`].includes(s||K)&&(!K||!s);d&&!f&&c&&t&&!n.reduced&&!n.fast&&y.hold(),G&&S.mode(G,`normal`),W=r,G=r===`world`?a:``,K=s||``,o.style.cursor=W===`artifact`?`pointer`:`grab`,Se=``,S.hover(``),C.reset(),Ne=Fe=0,Re=!1;for(let e of Xe.values())e.hidden=!0;if(et.style.display=`none`,gt(W)){q=null,J=0,xe=0,Le=U,We.set(0,0),i.progress(0,!1),$();return}if(W===`artifact`){q=null,J=0,ze=U,_.reset(),Me=0,We.set(0,0),xe=0,Le=U,i.progress(0,!1),$();return}nt(),t||(Ve.delete([W,G,K].join(`/`)),de(`cameras`,Object.fromEntries(Ve)));let p=G?{sun:-.35,mercury:.18,venus:.2,earth:-.22,moon:.11,mars:.32,saturn:-.15,jupiter:.16,uranus:-.42,neptune:.31,io:.28,europa:.32,titan:-.26}[G]??0:0,m=t&&Ve.get([W,G,K].join(`/`))||{yaw:p,pitch:G?G===`saturn`?.26:.14:.415,zoom:1};Object.assign(qe,m),Object.assign(Je,qe),G&&K&&S.mode(G,K===`rings`?`normal`:K);let h=c===`artifact`&&r===`system`,g=c===`system`&&r===`system`||n.reduced||n.fast||!c||!t,b=U,x=!g&&!d&&c===`world`&&r===`world`&&n.fx!==`off`?Vt(le(l),le(G),ce.length):null,w=!g&&!d&&c===`system`&&r===`world`&&n.fx!==`off`,T=r===`system`&&a!==`light`&&a!==`wild`&&!c&&t&&!n.reduced&&!n.fast&&n.fx!==`off`&&!window.atlasPaths?.active,D=T?3.35:g||gt(c)?0:x?x.duration:w?2.24:h?6.1:f?1.57:d?G===l?1.16:1.95:G===l?.72:G?2.84:2.12;D>1.2&&!n.reduced&&n.fx!==`off`&&i.warp?.(D,c===`artifact`,x),q=D?{start:b,duration:D,fold:x,approach:w,intro:h,entry:T,stageChange:d,continuity:f,from:u.position.clone(),look:Ye.center.clone(),up:u.up.clone(),fov:u.fov,fromBody:l}:null,Le=U+D,J=0,ae=!n.reduced,Be=0,(!q||d)&&K&&S.mode(G,K),n.reduced&&K&&(J=K===`eclipse`||K===`shadow`?.5:K===`earthrise`?.87:K===`rings`?.47:.61),i.progress(0,!!q),$()}function ct(){v.moving&&v.skip(),q&&(K&&S.mode(G,K),q=null,Le=U),W===`artifact`&&(ze=U-15),Object.assign(Je,qe),Re=!0,i.progress(1,!1),i.endWarp?.(),$()}function lt(e){if(!q)return e;let t=Dr((U-q.start)/q.duration,0,1);if(t>=1)return q=null,i.progress(1,!1),i.arrive(),e;if(i.progress(t,!0),q.intro||q.entry)return on(e,S,q.entry?.52+.48*t:t,u.aspect,Je);if(q.fold)return Ht(q,e,t,u.aspect);if(q.stageChange)return e;let n=q.approach?1-(1-t*t)**4:Or(t),a=Math.sin(n*Math.PI),o=e.eye.distanceTo(q.from),s=q.from.clone().lerp(e.eye,n);s.y+=a*o*.23,s.x+=a*o*.095*Math.sin((le(G)?.index||3)*2.1);let c=q.look.clone().lerp(e.center,q.approach?kr(t*1.74):kr(t*1.15)),l=q.up.clone().lerp(e.up,n);return l.x+=(q.approach?.23:.088)*a,{eye:s,center:c,up:l.normalize(),fov:r.lerp(q.fov,e.fov,n)+a*Math.min(o*.56,14)}}function ut(e,t){let n=S.nodes[G].pos,i=kr(t),a=q.from.clone().sub(n),o=e.eye.clone().sub(n),s=a.length(),c=o.length(),l=new F().setFromUnitVectors(a.normalize(),o.normalize()),u=new F().slerp(l,i),d=r.lerp(s,c,i)+Math.min(c,s)*.065*Math.sin(Math.PI*i);return{eye:a.applyQuaternion(u).multiplyScalar(d).add(n),center:q.look.clone().lerp(e.center,i),up:q.up.clone().lerp(e.up,i).normalize(),fov:r.lerp(q.fov,e.fov,i)}}function dt(e){u.far=e.city?22e3:600,u.position.copy(e.eye),u.up.copy(e.up),u.fov=e.fov,u.near=K===`rings`?.001:K===`scale`?Dr(e.eye.distanceTo(e.center)*.035,.003,1.3):.012,u.updateProjectionMatrix(),u.lookAt(e.center),u.updateMatrixWorld(),Ye.eye.copy(e.eye),Ye.center.copy(e.center),Ye.up.copy(e.up),Ye.fov=e.fov,m.sky.position.copy(e.eye)}function ft(e,t){let a=U-ze,o=t?kr(t/.58):0,s=n.reduced||Re||t?1:1-(1-Dr(a/4.35,0,1))**3.4,c=p.value,l=!t&&(De||Oe)?1:0;Te=e?r.damp(Te,l,l?1.55:2.15,e):l;let d=kr(Te);i.formed(n.reduced||Re||a>1.28);let f=u.aspect<.91,h=Math.max(1,.616/u.aspect);b.lerp(We,1-Math.exp(-e*3.5));let v=b.x,y=b.y,S=(7.32-5.1*(1-s)-2.73*d)*h*(1-o*.829),C=(1-s)*.51+.055*v+.027*Math.sin(c*.24)-.22*d;dt({eye:Z(Math.sin(C)*S,.27+.14*y+(1-s)*.52,S*Math.cos(C)),center:Z((f?0:-.35)*s-.06*v,-.19-(f?.37:0)-.32*(1-s),-.16-o*2),up:Z(.047*(1-s),1,0),fov:43+o*28}),x.rotation.y=v*.069,g.update(c,o,Me,v,y,s,i.energy(),d),L.umbra.value=d,g.root.visible=t<.55,g.root.rotation.z=.16*(1-s),L.fade.value=(.24+.76*s)*(1-kr((t-.48)/.09)),L.pulse.value=i.energy(),L.open.value=o,L.aspect.value=u.aspect,L.slant.value=-.29+.085*v+o*.56+d*.59,L.bend.value=.22-.09*y+.064*Math.cos(.27*c)+o*.38+d*.35,L.swirl.value=Me,_.step(e),m.intensity.value=.86+o*.12}function pt(e,t){if(et.style.display=e?``:`none`,!e){Qe.clear();for(let e of Xe.values())e.hidden||=!0;return}let n=[],r=z<720,i=r?37:48,a=[],o=!!document.getElementById(`app`).dataset.task,s=!!M,c=B<510,l=s?c?99:r?224:183:c?65:r?o?Math.min(221,.33*B):s?211:185:s?158:88,d=s?c?72:r?141:114:c?78:r?o?158:116:98;for(let e of ce){if(e.parent&&window.atlasPaths?.active!==e.id){Xe.get(e.id).hidden||(Xe.get(e.id).hidden=!0,Ze.get(e.id).style.display=`none`);continue}let t=Xe.get(e.id),n=Ze.get(e.id),r=S.nodes[e.id],i=Ke.copy(r.pos).project(u),o=(.5+i.x*.5)*z,s=(.5-.5*i.y)*B,c=e.r*B*.5/Math.tan(u.fov*Ar/2)/u.position.distanceTo(r.pos);i.z>1||o<0||o>z||s<-20||s>B+10?(Qe.delete(e.id),t.hidden=!0,n.style.display=`none`):a.push({b:e,x:o,y:s,r:c,el:t,line:n})}let f={mercury:[-34,-83],venus:[20,-53],sun:[-25,15],earth:[-17,70],mars:[54,-44],jupiter:[-27,-28],saturn:[3,32],uranus:[8,28],neptune:[-4,-34]};for(let{b:e,x:u,y:p,r:m,el:h,line:g}of a){let[_,v]=B<510&&e.id===`saturn`?[73,-10]:r?f[e.id]||[0,12]:{mercury:[-37,-46],venus:[24,-31],saturn:[-62,-50],mars:[31,22],jupiter:[-27,24],earth:[-17,24],sun:[0,24]}[e.id]||[0,16],y=Dr(u+_,i,z-i),b=p+(v<0?-1:1)*m+v,x=y,S=b,C=Math.max(d+55,B-l),w=1/0,T=r?74:88;for(let e=0;e<79;e++){let t=e*2.399963,l=e===0?0:17+Math.floor((e-1)/9)*20,u=Dr(b+Math.cos(t)*l,d,C),f=Dr(y+Math.sin(t)*l*1.18,i,z-i),p=Math.abs(u-b)+Math.abs(f-y)*.8;if(s&&u<(c?106:r?158:211)&&(f<(c?197:r?215:z*.29)||f>z-(r?155:204))&&(p+=860),n.some(([e,t])=>Math.abs(e-f)<T&&Math.abs(t-u)<(r?24:28))&&(p+=1300),!r&&f<z*(o?c?.47:.34:.275)&&u>B-(o?235:222)&&(p+=600),!s&&!o&&f>z-(r?70:114)&&Math.abs(u-B*.5)<107&&(p+=450),a.some(e=>Math.abs(e.x-f)<e.r*(e.b.id===`saturn`?1.72:1)+23&&Math.abs(e.y-u)<e.r+11)&&(p+=270),p<w&&(w=p,x=f,S=u),w<26||e>=26&&w<75)break}if(n.push([x,S]),s&&t){let n=Qe.get(e.id);if(n&&Math.abs(n.x-x)+Math.abs(n.y-S)<z*.55){let e=-Math.expm1(-t*13.5);x=n.x+(x-n.x)*e,S=n.y+(S-n.y)*e}Qe.set(e.id,{x,y:S})}else Qe.delete(e.id);h.hidden=!1,h.classList.toggle(`lit`,Se===e.id),window.atlasPaths&&(h.classList.toggle(`is-target`,window.atlasPaths.active===e.id),h.classList.toggle(`is-kept`,window.atlasPaths.saved.includes(e.id))),h.style.transform=`translate3d(`+x.toFixed(1)+`px,`+S.toFixed(1)+`px,0) translate(-50%,-50%)`;let E=Math.hypot(x-u,S-p)||1;if(g.style.display=E>m+22?``:`none`,E>m+22){let e=(x-u)/E,t=(S-p)/E;g.setAttribute(`x1`,u+e*(m+2)),g.setAttribute(`y1`,p+t*(m+2)),g.setAttribute(`x2`,x-e*(11+Math.abs(e)*19)),g.setAttribute(`y2`,S-t*(11+Math.abs(e)*19))}}}function mt(){return W===`system`?M?.wild:null}function ht(e){if(H=0,te||V||document.hidden)return;let t=Math.min(.14,Math.max(0,(e-re)/1e3));re=e,(!n.reduced||K&&ae)&&(U+=t);let r=n.reduced?0:t;p.value=n.reduced?0:U;let a=r?1-Math.exp(-r*11):1;m.motion.value=p.value;let s=q?Dr((U-q.start)/q.duration,0,1):0,c=q?.intro?s:0,d=!!(q?.intro||q?.entry),f=q?.entry?.52+.48*s:s,h=q?.fold?0:q?.approach?.26:q?.continuity?.015:d?1:q?.duration>2.6?.71:q?.stageChange?q.duration>1.8?.385:.115:q?.duration>1.8?.38:.03,_=G?(le(G)?.index||0)*.37%1:.33;w.reset();let D=null;R(f,U,u.aspect,q?.fold||q?.approach?0:q?h:0,_,b,d);let A=!1,F=W===`artifact`||q?.intro&&c<.52;m.chamber.value=F?1-kr(c/.48):0,x.visible=!!F,S.group.visible=!F,S.galaxy.visible=!1,q?.intro&&n.fx===`off`?i.shutter(.5*Math.sin(Math.PI*kr((c-.42)/.2))**2):i.shutter(0),F&&q?.intro&&i.progress(s,!0),!Ue.size&&!n.reduced&&(W===`artifact`?Me+=Ne*r*60:q||(qe.yaw+=Ne*r*60,qe.pitch=Dr(qe.pitch+Fe*r*60,-1.4,1.4)),Ne*=Math.exp(-6*r),Fe*=Math.exp(-7*r)),St&&!St.active&&performance.now()-St.time>365&&(v.setPeel(!0,St.x,St.y),St.active=!0,Se=``,S.hover(``)),!M?.wild&&!M?.signal&&Ue.size===1&&!De&&!Ot&&!q&&!v.moving&&performance.now()-ke>360&&(De=!0,v.setPeel(!0,Et/z*2-1,1-Dt/B*2),W===`artifact`&&i.eclipse(!0),S.hover(``));let L=S.resonance,ne=v.update(r,u.aspect,{tempo:M,target:G,hit:L?.id||Se,motion:L?.motion||0,scaled:ue,background:!!q||!!window.atlasPaths?.active||!!K,special:K});if(ne)v.draw(),W===`singularity`&&U-Le>2.4&&nt();else if(F)ft(r,c),W===`artifact`&&U-ze>1.3&&nt();else{b.lerp(We,1-Math.exp(-3.8*r)),xe&&!q&&W!==`system`&&(qe.yaw+=r*xe*.12);for(let e of[`yaw`,`pitch`,`zoom`])Je[e]+=(qe[e]-Je[e])*a;let e=!!q,t=at();if(M&&W===`system`){let e=n.reduced?1:-Math.expm1(-3.6*r);N+=((n.reduced?0:M.force)-N)*e,P+=(+(M.view===`zenith`)-P)*e;let i=M.view===`follow`?S.nodes[M.subject]?.pos:null;ee.lerp(i?i.clone().multiplyScalar(.86):Z(),e);let a=t.eye.clone().sub(t.center),o=a.length();P>1e-4&&a.lerp(Z(.001,.996,.089).multiplyScalar(o),P).setLength(o),I+=((i?.86:0)-I)*e;let s=I;t.center.add(ee),t.eye.copy(t.center).addScaledVector(a,1-.51*s-.17*N+.28*P);let c=o*P*.069;t.eye.z+=c,t.center.z+=c,t.fov+=N*4.9,t.up.applyAxisAngle(a.normalize(),N*.085*Math.sin(U*.74))}else ee.set(0,0,0),N=P=I=0;if(W===`system`&&Je.zoom>1.18)for(let e of Object.values(S.nodes)){let n=e.b.r*1.28;t.eye.distanceToSquared(e.pos)<n*n&&t.eye.addScaledVector(t.eye.clone().sub(t.center).normalize(),n*2.1)}let c=W===`system`&&M?.signal,d=mt(),f=lt(d?Tr(t,S.nodes,d,u.aspect,b,p.value):c?Pn(t,S.nodes,c.subject,c.p,u.aspect,c.blend):t),h=W===`system`,g=q?.fold;g&&(g.q=f.orientation,g.k=kr(s/.47)*(1-kr((s-.52)/.34)));let _=!!K&&(!q||q.stageChange);if(S.update(p.value,r,G,u,{overview:h,flight:e,signal:d?{subject:d.world,blend:d.blend,wild:!0}:c,peer:g?.a.id,transfer:g,context:_?K:``,showRing:n.fx!==`off`,spin:h?xe:0,science:n.science}),_){let e=C.length(K);ae&&(J=Dr((U-Le)/e+Be,0,1)),J>=1&&ae&&(ae=!1,i.playing(!1)),f=C.draw(K,J,f,G,n,r,We),i.track(J)}if(q?.continuity&&(f=ut(f,s)),je>0&&we)R(je,U,u.aspect,1,.72,b);else if(je>0&&G===`earth`){let e=S.nodes.earth.pos,t=f.eye.clone().sub(e).normalize();f.eye.lerp(e.clone().addScaledVector(t,1.5),je),f.center.lerp(e,je),f.fov+=je*12,R(je,U,u.aspect,.62,.2,b)}q?.stageChange&&!q.continuity&&(n.fx===`off`||n.quality===`performance`)&&i.shutter(.74*(1-s)**3),dt(f),A=f.city,q?.fold&&(D=w.compose(q,f,S.nodes,s,u.aspect,o.height));let v=!!M&&h,y=ue<.83||z<680||n.quality===`performance`;v&&!j&&(j=Zn(l)),j?.update(S.nodes,M?.subject,p.value,v&&!d&&!q&&M.mode!==`bare`&&n.fx!==`off`?1-(c?.blend||0):0),(c||d)&&!k&&(k=Xn(l,n)),k?.update({visible:!!c||!!d&&d.meet<1,nodes:S.nodes,camera:u,dt:r,time:p.value,low:y,quiet:n.reduced||n.fx===`off`,...d?{subject:d.world,p:0,blend:1-d.meet}:c}),v&&!O&&(O=xn(l,n)),O?.update({days:0,velocity:0,force:0,direction:0,phase:0,mode:`silk`,subject:`mercury`,echo:!0,anchor:null,...M,visible:v,dt:r,time:p.value,nodes:S.nodes,camera:u,low:y}),pt(h&&!q&&(!M||M.labels!==!1),r),m.intensity.value=n.fx===`off`?.35:n.fx===`high`?1.48:h?1.18:.97}let ie=mt();if(!ne&&(ie||E)&&!window.atlasPaths?.active&&!K&&!je?(T??=Er(l,n),T.draw({camera:u,dt:r,time:p.value,wild:ie,signal:M?.signal,tempo:M,overview:W===`system`,mode:W,low:ue<.83||z<690||n.quality===`performance`,height:B,width:z,arriving:!!q,hover:Se,quiet:n.reduced||n.fx===`off`,world:G})):T?.hide(),!ne)try{y.draw(l,u,p.value,F,q?Math.sin(f*Math.PI)*h*(d?1-kr((f-.53)/.23):1):je>0?Math.sin(je*Math.PI)*.62:0,q?.stageChange&&!q.continuity?s:1,A?C.renderCity:null,F?g.optical:null,D)}finally{D&&w.restore()}if(i.frame(t,J,!!q,Ce),Ae){let e=Ae;Ae=null,o.toBlob(e,`image/png`)}t>0&&n.quality===`auto`&&!q&&(ve=t>.067?ve+1:0,pe+=Math.min(t,.055),ge++,(ve>=5||ge>=44)&&(pe/ge>.022&&ue>.62?(ue=Math.max(.6,ue*(ve>=5?.69:.81)),tt(),be=0,Y=U+12):ue<1&&U>Y&&pe/ge<.0182&&!v.moving?(be+=pe,be>=6&&(ue=Math.min(1,ue+.09),be=0,Y=U+8,tt())):be=0,pe=ge=ve=0)),(!n.reduced||ae&&K||Ue.size&&!De||St&&!St.active)&&$()}function _t(e){q&&ct(),K&&K!==`sound`?(J=Dr(J+Math.log(e)*.19,0,1),ae=!1,i.playing(!1),$()):W===`artifact`?e>1.06&&i.go(`system`):(qe.zoom=Dr(qe.zoom*e,.66,G?3.35:4.8),$())}function yt(e,t){if(K&&K!==`sound`){J=Dr(J+e/z,0,1),ae=!1,i.playing(!1),$();return}let r=.0048;i.move(Dr(e*.04,-1,1)),W===`artifact`?Me+=e*r:(qe.yaw-=e*r,qe.pitch=Dr(qe.pitch+t*r,-1.43,1.43)),Ne=Dr(e*r*.52,-.068,.068)*(W===`artifact`?1:-1),Fe=Dr(t*r*.45,-.037,.037),n.reduced&&(Ne=Fe=0),$()}function xt(e){let t=e.clientX/z*2-1,r=1-e.clientY/B*2;v.point(t,r),v.exclusive||v.open||v.moving?$():(!n.reduced&&n.fx!==`off`&&(We.set(t,r),W===`artifact`&&_.wake(t,r)),T?.pointer(t,r,M?.wild&&e.buttons===1),M?.wild?(o.style.cursor=`pointer`,$()):M?.signal?(o.style.cursor=`ew-resize`,$()):W===`system`&&!q?(Ge.setFromCamera({x:t,y:r},u),Se=Ge.intersectObjects(S.objects,!1)[0]?.object.userData.id||``,S.hover(Se,t,r,e.pointerType===`touch`),o.style.cursor=Se?`pointer`:`grab`):W===`world`&&!K&&!q&&S.hover(G,t,r,e.pointerType===`touch`))}let St=null,Ct=null;it(window,`pointerdown`,e=>{if(V||te||!e.isPrimary||e.button!==0)return;let t=e.target.closest?.(`#sky .orbtag,.sg-peel`);t&&(Ct=null,St={id:e.pointerId,el:t,time:performance.now(),x:e.clientX/z*2-1,y:1-e.clientY/B*2,active:!1},$())},{capture:!0}),it(window,`pointermove`,e=>{St?.id===e.pointerId&&(St.active?(v.point(2*e.clientX/z-1,1-2*e.clientY/B),$()):Math.hypot(e.clientX-z*(St.x+1)/2,e.clientY-B*(1-St.y)/2)>14&&(St=null))},{capture:!0});function wt(e){if(e.type!==`pointerup`||!v.open)return;let t=document.elementFromPoint(e.clientX,e.clientY)?.closest(`.sg-breach button`);t&&i.go(t.dataset.go)}function Tt(e){e.type===`blur`&&e.target!==window||!St||e.pointerId!=null&&St.id!==e.pointerId||(St.active&&(wt(e),v.setPeel(!1),Ct={el:St.el,until:performance.now()+510},$()),St=null)}for(let e of[`pointerup`,`pointercancel`,`blur`])it(window,e,Tt,{capture:!0});it(window,`click`,e=>{Ct&&performance.now()<Ct.until&&Ct.el.contains(e.target)&&(Ct=null,e.stopImmediatePropagation(),e.preventDefault())},{capture:!0});let Et=0,Dt=0,Ot=!1;it(o,`pointerleave`,()=>{Ue.size||(Se=``,S.hover(``),We.set(0,0),$())}),it(o,`pointerdown`,e=>{if(e.button===0){if(!n.reduced&&n.fx!==`off`){let t=e.clientX/z*2-1,n=1-e.clientY/B*2;y.strike(t,n,U),W===`artifact`&&_.strike(t,n,U)}if((q||v.moving)&&ct(),xt(e),$(),o.setPointerCapture(e.pointerId),o.dataset.pointing=`true`,o.focus({preventScroll:!0}),Et=e.clientX,Dt=e.clientY,Ue.set(e.pointerId,new h(e.clientX,e.clientY)),Ne=Fe=0,Ot=Ue.size>1,ke=performance.now(),Ue.size===2){De=!1,v.setPeel(!1);let[e,t]=Ue.values();Ie=e.distanceTo(t)}}}),it(o,`pointermove`,e=>{xt(e);let t=Ue.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.set(e.clientX,e.clientY),M?.wild)Math.hypot(Et-e.clientX,Dt-e.clientY)>9&&(Ot=!0);else if(M?.signal)Math.abs(Et-e.clientX)+Math.abs(Dt-e.clientY)>5&&(Ot=!0),Ot&&i.lightSeek((n-r*.48)/z);else if(Ue.size===2){let[e,t]=Ue.values(),n=e.distanceTo(t);v.exclusive?v.wheel((Ie-n)*3):_t(n/Math.max(Ie,1)),Ie=n}else De||v.open||(Math.abs(Et-e.clientX)+Math.abs(Dt-e.clientY)>(e.pointerType===`touch`?11:6)&&(Ot=!0),v.exclusive?v.drag(n,r):yt(n,r))}),it(o,`pointerup`,e=>{Ue.delete(e.pointerId),e.pointerType===`touch`&&S.hover(``);let t=e.clientX/z*2-1,n=1-e.clientY/B*2;if(M?.wild)i.wildCall(t,n);else if(!Ot&&!De&&!v.open&&!v.moving&&!q&&!Se&&T?.hit(t,n)){let e=M?.subject||G;i.go(_e.includes(e)?`system/wild/`+e+`/`+(M?.days||0):`system/wild`)}else M?.signal?Ot||i.lightSeek(null):(De&&wt(e),De||v.open||!Ot&&performance.now()-ke>355?(De=!1,v.setPeel(!1),i.eclipse(Oe),$()):v.exclusive||(Ot?W===`artifact`&&Dt-e.clientY>67&&Dt-e.clientY>Math.abs(e.clientX-Et)*1.2&&i.go(`system`):(xt(e),W===`artifact`?i.go(`system`):Se&&W===`system`&&i.go(`world/`+Se))))}),it(o,`lostpointercapture`,e=>{Ue.delete(e.pointerId),De&&(De=!1,v.setPeel(!1),i.eclipse(Oe),$())}),it(o,`pointercancel`,e=>{Ue.delete(e.pointerId),De=!1,v.setPeel(!1),S.hover(``),$()}),it(o,`contextmenu`,e=>{W===`artifact`&&e.preventDefault()});function kt(){Oe=!Oe,i.eclipse(Oe),$()}it(o,`blur`,()=>{De&&(De=!1,v.setPeel(!1),i.eclipse(Oe),$())}),it(o,`wheel`,e=>{e.preventDefault(),M?.wild?Math.abs(e.deltaY)>8&&performance.now()-D>2100&&(i.wildStep(Math.sign(e.deltaY)),D=performance.now()):M?.signal?i.lightSeek(Dr(e.deltaY,-110,110)/2500):v.exclusive?(v.wheel(e.deltaY),$()):W===`artifact`&&e.deltaY>10?i.go(`system`):q||_t(Math.exp(-Dr(e.deltaY,-150,150)*.00165))},{passive:!1}),it(o,`blur`,()=>delete o.dataset.pointing),it(o,`keydown`,e=>{delete o.dataset.pointing;let t=e.key;v.exclusive&&(t.startsWith(`Arrow`)||t===` `||t===`Enter`)?(e.preventDefault(),t===`Enter`?i.go(W===`singularity`?`matrix`:`system`):t===` `?v.act(`pin`):v.drag(t===`ArrowLeft`?40:t===`ArrowRight`?-40:0,t===`ArrowUp`?-38:t===`ArrowDown`?38:0),$()):(t.startsWith(`Arrow`)&&(e.preventDefault(),yt({ArrowLeft:-24,ArrowRight:24}[t]||0,{ArrowDown:-24,ArrowUp:24}[t]||0)),[`=`,`+`,`-`].includes(t)&&_t(t===`-`?.8:1.23),t===` `&&K&&K!==`sound`&&(e.preventDefault(),i.go(`playPass`)),t===` `&&W===`artifact`&&!e.repeat&&(e.preventDefault(),kt()),t===`Enter`&&W===`artifact`&&i.go(`system`))}),it(o,`webglcontextlost`,e=>{e.preventDefault(),te=!0,i.lost()}),it(document,`visibilitychange`,()=>{re=performance.now(),$()});let At=new ResizeObserver(tt);return At.observe(t),tt(),{view:st,skip:ct,apply:rt,zoom:_t,bend:kt,membrane(e,t){e===`seek`?v.seek(t):v.act(e),v.open&&S.hover(``),$()},get pinned(){return v.pinned},get crossing(){return v.moving},time(e,t){e??(j?.update(null,null,0,0),O?.update({visible:!1}),k?.update({visible:!1})),M=e==null?null:{...t,days:e,force:t?.force||0},S.setDay(e),$()},invalidate:$,capture(e){Ae=e,$()},dock(e,t=!1){je=e,we=t,$()},play(e){ae=e,Be=J,Le=U,J===1&&e&&(Be=J=0),$()},scrub(e){J=e,ae=!1,q&&ct(),$()},camera:()=>({mode:W,target:G,special:K,track:J,ready:Ce,quality:c.getPixelRatio(),calls:c.info.render.calls,triangles:c.info.render.triangles}),spin(e){xe=+!!e,$()},get playing(){return ae},pause(e){e&&(v.reset(),S.hover(``),i.spatial?.({}),Ue.clear(),St=null,De=!1),e&&!V&&ot(),V=e,re=performance.now(),e||$()},reaction(e){L.pulse.value=e,$()},dispose(){ot(),te=!0,cancelAnimationFrame(H),d.abort(),At.disconnect(),C.dispose(),g.dispose(),T?.dispose(),j?.dispose(),k?.dispose(),O?.dispose(),v.dispose(),y.dispose(),S.dispose(),m.dispose(),ye(l),c.dispose(),o.remove(),et.remove();for(let e of Xe.values())e.remove()}}}export{jr as startDirector};