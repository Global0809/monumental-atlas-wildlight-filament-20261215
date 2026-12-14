import{$ as e,B as t,D as n,c as r,f as i,kt as a,mt as o,nt as s,pt as c,s as l,t as u,ut as d,vt as f,wt as p}from"./three.module-D2qigmqQ.js";import{t as m}from"./liquid-pass-DTxSTtqz.js";import{createBody as h}from"./bodies-BauvtHy6.js";import{a as g,c as _,d as v,f as y,l as b,m as x,o as S,p as C,s as w}from"./water-DKT2-Oc0.js";function T(e){let t=[],r=new p;function i(n){let i=r.load(`./earth/`+n,e);return i.wrapS=d,t.push(i),{value:i}}let a=b(x(-1,.36,.25)),s=b(0),c=new n,l=_(c,new f(1,104,64),new o({uniforms:{day:i(`earth_day.jpg`),night:i(`earth_night.jpg`),cloud:i(`earth_clouds.png`),sun:a,clock:s},vertexShader:`varying vec2 st;varying vec3 n,v;
  void main(){st=uv;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}`,fragmentShader:`uniform sampler2D day,night,cloud;uniform vec3 sun;uniform float clock;
   varying vec2 st;varying vec3 n,v;
   void main(){
     vec3 N=normalize(n),V=normalize(v);
     float light=dot(N,sun),diff=smoothstep(-.12,.4,light);
     float fresnel=1.-clamp(dot(N,V),0.,1.);
     vec2 s=st+vec2(clock*.0005,0.);
     float vapor=texture2D(cloud,s).r;
     vec3 albedo=texture2D(day,st).rgb;
     vec3 glitter=texture2D(night,st).rgb;
     float fires=max(0.,glitter.r-.54*glitter.b-.03);
     float shadow=texture2D(cloud,s+vec2(.002,.002)).r;
     vec3 sunlit=albedo*(.4+.82*max(light,0.))*(1.-.61*shadow);
     vec3 dark=vec3(.009,.024,.04)+vec3(1.,.71,.35)*fires*2.1;
     vec3 orb=mix(dark,sunlit,diff);
     orb=mix(orb,vec3(.83,.93,1.)*(.09+diff*(.36+.62*light)),vapor*.82);
     orb+=vec3(.1,.38,.74)*pow(fresnel,1.91)*(.29+.89*diff);
     orb+=vec3(.91,.98,1.)*pow(fresnel,9.)*(.04+diff);
     gl_FragColor=vec4(orb,1.);
   }`}));return{group:c,update(e,t,n){l.rotation.set(.27,-1.74+e*.041,-.22),s.value=e,a.value.copy(n)},dispose(){c.removeFromParent(),g(c),t.forEach(e=>e.dispose())}}}function E(e,t,n){return new o({side:2,uniforms:{strength:b(t),polish:b(n),time:e},vertexShader:`varying vec3 N,V;varying vec2 st;
    void main(){st=uv;vec4 p=modelViewMatrix*vec4(position,1.);V=-p.xyz;N=normalMatrix*normal;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 N,V;varying vec2 st;uniform float time,strength,polish;
   float strip(float t,float w){return exp(-t*t/(w*w));}
   void main(){
     vec3 eye=normalize(V),n=normalize(N);
     if(dot(eye,n)<0.)n=-n;
     vec3 r=reflect(-eye,n);
     float fresnel=pow(1.-max(0.,dot(n,eye)),3.);
     float x=r.x+.37*r.z+.085*sin(.48*time),y=r.y+.37*r.x;
     vec3 bright=vec3(.74,.92,.92),deep=vec3(.063,.115,.126),gold=vec3(.91,.76,.51);
     float facet=pow(.5+.5*sin(st.y*31.41593),4.);
     vec3 c=mix(deep,bright,fresnel*.65+facet*.09);
     c+=bright*(.34*strip(x+.61,.24)+.83*strip(x+.62,.058)+.43*strip(y-.56,.084));
     c+=gold*(.72*strip(y+.65,.153)+.31*strip(x-.61,.20));
     c+=vec3(.2,.57,.72)*strip(y-.29,.34)*polish;
     gl_FragColor=vec4(c*strength,1.);
   }`})}function D(e,t){let a=E(t,.68,.68),c=E(t,.91,.47),u=new n,d=new n,p=new n;e.add(u),u.add(d,p),w(d,1.185,.017,c),w(d,1.237,.004,a);let m=[];for(let e=0;e<80;e++){let t=C*e/80,n=1.32+.029*Math.sin(3*t);m.push(x(n*Math.cos(t),n*Math.sin(t),.073*Math.cos(2*t)))}y(p,new i(m,!0),a,e=>.036+.021*Math.sin(2*e*C),e=>e*2*C,218,10),w(p,1.38,.005,a);let h=new f(.029,20,16);for(let e=0;e<2;e++)_(d,h,c).position.x=e===0?1.185:-1.185;let g=S(`#d5edea`,.41,.29,.78);p.add(g);let b=S(`#f9ddae`,.7,.032,.52);p.add(b);let T=v(2491),D=new Float32Array(22800);for(let e=0;e<D.length;e+=3){let t=T()*C,n=1.38+(T()+T()+T()-1.5)*.094;D[e]=n*Math.sin(t),D[e+1]=n*Math.cos(t),D[e+2]=(T()-.5)*.095}let O=new r;O.setAttribute(`position`,new l(D,3));let k=new s(O,new o({transparent:!0,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,depthWrite:!1,uniforms:{time:t},vertexShader:`uniform float time;varying vec3 glow;
    void main(){
     float h=fract(dot(position,vec3(194.74,47.93,35.34)));
     float proximity=pow(.5+.5*cos(3.*atan(position.y,position.x)-time*.28),5.);
     vec4 p=modelViewMatrix*vec4(position,1.);
     float power=.08+.87*proximity+.22*cos(h*62.+time*.51);
     glow=mix(vec3(.32,.64,.73),vec3(.95,.84,.6),h)*max(0.,power);
     gl_Position=projectionMatrix*p;gl_PointSize=(1.12+2.35*pow(h,7.))*6./max(-p.z,.1);
    }`,fragmentShader:`varying vec3 glow;void main(){vec2 r=gl_PointCoord-.5;gl_FragColor=vec4(glow,.73*exp(-11.*dot(r,r)));}`}));return p.add(k),(e,t,n,r,i)=>{u.rotation.set(-r*.34,n*.31,.18+.041*Math.cos(.37*e)),d.rotation.set(.27+.12*Math.sin(.28*e),.43+.14*Math.cos(e*.25),-.41+.06*Math.sin(.51*e)+.34*t,`ZXY`),p.rotation.set(-.68-.09*Math.sin(.28*e),.29+.11*Math.cos(.44*e),.64+.08*Math.sin(.19*e)-.31*t,`ZXY`),d.scale.setScalar(i?1.079:1);let a=.16*e-.43+t*.18;g.position.set(Math.sin(a)*1.38,Math.cos(a)*1.38,0),b.position.copy(g.position),k.rotation.z=.044*e}}function O(r,i,o){let s=document.createElement(`canvas`),l=s.getContext(`webgl2`,{antialias:!0,alpha:!0,powerPreference:`low-power`});if(!l)return;let d=new u({canvas:s,context:l,antialias:!0,alpha:!0});d.setClearColor(0,0);let f=m(d),p=new c,_=b(0),v=new e(28,1,.01,16);v.position.z=7;let y=D(p,_),x=new a,S=new Map,C=new n;p.add(C);let w,E=``,O=0,k=0,A=0,j=0,M=0,N=0,P=0,F=0,I=0,L=!1,R=!1;function z(){R||L||A||document.hidden||!r.isConnected||(A=requestAnimationFrame(B))}function B(e){if(A=0,R||L||!r.isConnected||document.hidden||!w)return;let n=e-k;if(!i&&k&&n<1e3/53){z();return}k=e;let a=i?0:Math.min(.06,n*.001);O+=a,_.value=O,N=t.damp(N,F,5,a),P=t.damp(P,I,5,a),M=t.damp(M,0,6,a),j=t.damp(j,0,7,a);let o=E===`saturn`||E===`uranus`;y(O,M,N,P,o);let s=E===`sun`?.774:o?.519:.904;C.scale.setScalar(s*(1-.21*Math.abs(j))),C.rotation.set(P*.17-.06,-N*.22+.33*j,-.069*M),x.set(-.8+N*.33,.47-P*.19,.32+Math.sin(O*.24)*.17).normalize(),w.update(O,a,x,.11),d.render(p,v),f.draw(),r.classList.add(`ready`),i||z()}function V(e,n){if(!(e===E||R)){if(E=e,w&&C.remove(w.group),w=S.get(e),w?S.delete(e):w=e===`earth`?T(z):h(e,{quality:`performance`,reduced:i,onAsset:z}),S.set(e,w),S.size>3){let e=S.keys().next().value;S.get(e).dispose(),S.delete(e)}C.add(w.group),i||(j=n,M=t.clamp(M+n,-1.5,1.5)),z()}}function H(){let e=Math.round(Math.min(1120,r.clientWidth*Math.min(2,Math.max(1.5,devicePixelRatio))));e>0&&d.setSize(e,e,!1),z()}let U=new ResizeObserver(H);U.observe(r),r.append(s),H();function W(){k=0,z()}document.addEventListener(`visibilitychange`,W);function G(){R||(R=!0,U.disconnect(),document.removeEventListener(`visibilitychange`,W),cancelAnimationFrame(A),s.removeEventListener(`webglcontextlost`,K),S.forEach(e=>e.dispose()),S.clear(),g(p),f.dispose(),d.dispose(),L||d.forceContextLoss(),r.classList.remove(`ready`),s.remove())}function K(e){e.preventDefault(),L=!0,G(),o()}return s.addEventListener(`webglcontextlost`,K),{select:V,move(e,t){F=e,I=t},dispose:G}}export{O as instrument};