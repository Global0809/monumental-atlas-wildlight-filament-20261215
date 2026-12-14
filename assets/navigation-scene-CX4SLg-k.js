import{$ as e,D as t,I as n,Ot as r,c as i,h as a,kt as o,mt as s,nt as c,pt as l,s as u,t as d}from"./three.module-D2qigmqQ.js";import{t as f}from"./liquid-pass-DTxSTtqz.js";import{createBody as p}from"./bodies-BauvtHy6.js";import{i as m}from"./earth-B1317DFb.js";import{d as h}from"./water-DKT2-Oc0.js";function g(e,t,r){let a=h(818),o=r?47:91,l=new Float32Array(o*360*6),d=new Float32Array((r?9900:26e3)*3),f=0;for(let e=0;e<o;e++){let t=a();for(let n=0;n<360;n++)for(let r=0;r<2;r++)l[f++]=(n+r)/360,l[f++]=e/o,l[f++]=t}for(let e=0;e<d.length;e++)d[e]=a();let p=[];for(let r of[!0,!1]){let a=new i,o=r?d:l;a.setAttribute(`position`,new u(o,3));let f=new s({defines:r?{SPECK:1}:{},uniforms:t,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
 uniform float time,reach,beat,gap,accent,hand,ratio;
 uniform vec3 hue;
 varying vec3 tone;varying float fade;
 void main(){
   float j=position.y,h=position.z;
   float x=position.x;
   #ifdef SPECK
     x=fract(x+time*(.004+.009*h));
   #endif
   float t=time*.16;
   float a=(x-.5)*5.78+.07*sin(t+2.*j);
   float r=1.53+.83*pow(j,2.)+.085*sin(4.*a+t+j*2.);
   float ripple=sin(3.*a+8.*j+t*1.81);
   float d=j-.5;
   float curl=cos(1.6*a+6.*j+t);
   float edge=.6+.4*sin(a*3.+t-j*1.7);
   float pulse=exp(-abs(gap-j)*29.)*.91+beat*.81;
   float rise=(.29+reach*.17)*ripple+.08*curl+pulse*.062;
   vec3 p=vec3(r*cos(a),rise+d*.39,r*sin(a));
   p.xz*=1.+.16*cos(1.72*a+j*.4+t);
   p.y+=.17*cos(a*1.1-j*3.-t)+.094*hand;
   float v=fract(sin(h*247.61)*3981.);
   #ifdef SPECK
     float fly=pow(v,2.);
     p+=vec3(sin(h*64.),sin(h*89.+a+.23*t),cos(h*175.))*fly*(.226+.81*reach);
     p.xz*=1.+fly*.19;
   #endif
   vec4 eye=modelViewMatrix*vec4(p,1.);
   float sparkle=pow(max(0.,cos(a*3.-j*7.+t*.53+h*.21)),15.);
   float trace=smoothstep(.0,.09,x)*(1.-smoothstep(.80,1.,x));
   float visibility=(.24+.73*edge+.3*pulse)*trace*(.9+.74*reach);
   tone=mix(vec3(.30,.78,.82),hue,.18+.76*smoothstep(.18,.86,j));
   tone=mix(tone,vec3(1.,.95,.77),sparkle*.83);
   #ifdef SPECK
   float rare=pow(h,23.);
   gl_PointSize=clamp((1.22+rare*3.1+sparkle*.67)*ratio*6./max(-eye.z,1.),1.,11.);
   fade=visibility*(.16+rare*.5+sparkle*.66)*(.48+.46*v);
   #else
   fade=visibility*(.021+pow(h,6.)*.16+.11*sparkle)*(.42+.65*accent);
   #endif
   gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`varying vec3 tone;varying float fade;
       void main(){
         float light=fade;
         #ifdef SPECK
         vec2 d=gl_PointCoord-.5;light*=exp(-16.*dot(d,d));
         #endif
         gl_FragColor=vec4(tone,light);
       }`}),m=r?new c(a,f):new n(a,f);m.frustumCulled=!1,e.add(m),p.push(a,f)}return()=>p.forEach(e=>e.dispose())}function _(n,i,s){let c=i.reduced,u=i.quality===`performance`||i.fx===`low`,h=document.createElement(`canvas`),_=h.getContext(`webgl2`,{alpha:!0,antialias:!u,powerPreference:`high-performance`});if(!_)throw Error(`Directory uses its illustrated fallback.`);let v=new d({canvas:h,context:_,alpha:!0,antialias:!u,powerPreference:`high-performance`});h.setAttribute(`aria-hidden`,`true`),n.append(h);let y=f(v),b=new l,x=new e(32,1,.01,40),S=new t,C=new t;b.add(S,C);let w=e=>({value:e}),T={time:w(0),ratio:w(1),reach:w(0),beat:w(0),gap:w(.5),accent:w(1),hand:w(0),hue:w(new a(.89,.73,.44))},E=g(C,T,u);C.visible=i.fx!==`off`;let D=new o(-.86,.37,.24),O=new r,k=new r,A=new a,j=!0,M=0,N=0,P=0,F=0,I=null,L=null,R=0,z=0,B=0,V=0,H=1;function U(){j&&!M&&!document.hidden&&(M=requestAnimationFrame(X))}function W(){if(z=n.clientWidth,B=n.clientHeight,!z||!B)return;let e=Math.min(u?1.13:1.65,Math.max(1,devicePixelRatio),Math.sqrt(2e6/(z*B)));v.setPixelRatio(e),v.setSize(z,B,!1),T.ratio.value=e,x.aspect=z/B,x.updateProjectionMatrix(),U()}let G=new ResizeObserver(W);G.observe(n),W();let K=e=>{c||e.pointerType===`touch`||(k.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5),U())};function q(){N=0,U()}let J=e=>{e.preventDefault(),s()};window.addEventListener(`pointermove`,K,{passive:!0}),document.addEventListener(`visibilitychange`,q),h.addEventListener(`webglcontextlost`,J);async function Y(e,t=`#ffdfaa`){if(!j)return;if(A.set(t).convertLinearToSRGB(),I===e){F=.55,U();return}let n=++R;I=e;let r=()=>{j&&n===R&&U()},i;if(e===`earth`){let e=await m();i={group:e.earth,update(t,n,r){e.earth.rotation.set(.18,-1.43+t*.062,.17),e.uniforms.sun.value.copy(r).applyQuaternion(e.earth.quaternion.clone().invert()),e.uniforms.drift.value=t*41e-5},dispose(){e.dispose(),e.earth.material.dispose(),e.earth.geometry.dispose()}}}else i=p(e,{quality:u?`performance`:`high`,reduced:c,onAsset:r});!j||n!==R?i.dispose():(L?.dispose(),S.clear(),L=i,S.add(i.group),H=e===`saturn`?.692:e===`uranus`?.83:e===`sun`?.82:.967,V=+!!c,F=+!c,U())}function X(e){if(M=0,!j||!z||!B||document.hidden)return;let t=c?0:Math.min(.071,N?(e-N)*.001:.016);N=e,P+=t,O.lerp(k,1-Math.exp(-t*4.3)),V=Math.min(1,V+t*1.88),F*=Math.exp(-t*4.8),T.hue.value.lerp(A,c?1:1-Math.exp(-t*5.5)),T.time.value=P,T.hand.value=O.y,T.reach.value=F,T.beat.value*=Math.exp(-t*6.8);let r=1-(1-V)**3,i=(n.classList.contains(`composer-orbit`)?6.2:6.72)*Math.max(1,1.05/x.aspect);x.position.set(.36*O.x,.39+.28*O.y+.074*Math.sin(P*.24),i),x.lookAt(0,0,0),C.rotation.set(.18+.097*Math.sin(P*.19)+.17*O.y,.33+.1*Math.cos(P*.18),.35+.095*Math.cos(P*.23)-.09*O.x+.08*F,`ZXY`),C.scale.setScalar(1+T.beat.value*.043),L&&(S.rotation.set(.11-.18*O.y,.17*O.x-.23*(1-r),.04*Math.cos(.32*P)+.35*(1-r)),S.scale.setScalar(H*(.81+.19*r+.008*T.beat.value)),D.set(-.83+.12*O.x,.47+.28*O.y,.29+.09*Math.sin(.29*P)).normalize(),L.update(P,t,D,1)),v.render(b,x),y.draw(),L&&n.classList.add(`orb-ready`),c||U()}return U(),{show:Y,beat(e,t){c||(T.gap.value=(e+.5)/8,T.beat.value=t,U())},dispose(){j&&(j=!1,R++,cancelAnimationFrame(M),G.disconnect(),window.removeEventListener(`pointermove`,K),document.removeEventListener(`visibilitychange`,q),h.removeEventListener(`webglcontextlost`,J),L?.dispose(),E(),y.dispose(),v.dispose(),v.forceContextLoss(),h.remove(),n.classList.remove(`orb-ready`))}}}export{_ as mountNavigator};