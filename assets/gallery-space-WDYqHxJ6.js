import{$ as e,B as t,H as n,Ot as r,T as i,c as a,h as o,mt as s,nt as c,pt as l,t as u,tt as d}from"./three.module-D2qigmqQ.js";import{t as f}from"./liquid-pass-DTxSTtqz.js";var p=Math.PI*2,m=t.clamp,h=t.lerp;function g(e){return()=>((e=Math.imul(e,1664525)+1013904223)>>>0)/4294967296}function _(e){let t=17489;for(let n of e)t=t*31+n.codePointAt(0)>>>0;return t}function v(e){let t=new Set,n=new Set,r=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry),e.isInstancedMesh&&e.dispose();for(let t of Array.isArray(e.material)?e.material:[e.material])t&&(t.map&&r.add(t.map),n.add(t))});for(let e of[...t,...n,...r])e.dispose();e.removeFromParent()}function y(t,{reduced:n,onFallback:r,frame:i,resize:a,quality:o}){let s=document.createElement(`canvas`);s.setAttribute(`aria-hidden`,`true`);let c=s.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!c)return null;let d=new u({canvas:s,context:c,antialias:!0,alpha:!1}),p=new l,m=new e(39,1,.05,200);t.prepend(s);let h=f(d),g=0,_=0,y=!1,b=0,x=!0,S=1,C=new AbortController,w=C.signal,T=matchMedia(`(prefers-reduced-motion: reduce)`),E=()=>o===`performance`||innerWidth<500?1.35:1.85,D={scene:p,renderer:d,camera:m,canvas:s,signal:w,get still(){return n||T.matches},width:0,height:0,request:k},O=e=>{if(b=0,y||!x||document.hidden||!D.width||!D.height)return;let t=Math.min(.06,Math.max(0,(e-(g||e))*.001));g=e,D.still||(_+=t),i(D,_,t),d.render(p,m),h.draw(),D.still||k()};function k(){!b&&!y&&!document.hidden&&x&&(b=requestAnimationFrame(O))}function A(){let e=t.clientWidth,n=t.clientHeight;if(y||!e||!n)return;let r=o===`performance`?79e4:21e5;S=Math.min(Math.max(1,devicePixelRatio),E(),Math.sqrt(r/(e*n))),d.setPixelRatio(S),d.setSize(e,n,!1),D.width=e,D.height=n,m.aspect=e/n,m.updateProjectionMatrix(),a?.(D),k()}let j=new ResizeObserver(A),M=new IntersectionObserver(([e])=>{x=e.isIntersecting,x&&k()});j.observe(t),M.observe(t),document.addEventListener(`visibilitychange`,k,{signal:w}),T.addEventListener(`change`,k,{signal:w}),s.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),r?.()},{signal:w});function N(){y||(y=!0,cancelAnimationFrame(b),C.abort(),j.disconnect(),M.disconnect(),v(p),h.dispose(),d.dispose(),d.forceContextLoss(),s.remove())}return A(),Object.assign(D,{dispose:N})}function b(e,{count:t=18500,mirror:l=!1}={}){let u=new a,f=[],m=[],h=[],_=g(53923),v=new o,y=l?[8241904,11377914,13302742,16760469]:[16627095,15568588,10322431,8837870,7396549];for(let e=0;e<t;e++){let n=_()*p,r=_()*p,i=_(),a=_(),s=e<t*.68?.025+a*a*.99:1.8+_()*5,c=(l?9.2:6.75)+s*Math.sin(r),u=c*Math.cos(n)+s*2*(i-.5),d=c*.48*Math.sin(n)-2,g=(l?.56:1.58)*Math.sin(n*2+.4)+s*(_()+_()-1)+u*(l?.18:.24);f.push(u,g,d);let b=(.5+.43*Math.sin(n*2.6)+_()*.12)*(y.length-1);v.setHex(y[Math.floor(b)]).lerp(new o(y[Math.ceil(b)]),b%1);let x=l?.4:1;m.push(v.r*x,v.g*x,v.b*x),h.push(_(),a,i)}for(let[e,t]of[[`position`,f],[`hue`,m],[`fin`,h]])u.setAttribute(e,new i(t,3));let b={clock:{value:0},flow:{value:new r},pointer:{value:new r(-10,-10)},size:{value:1},intensity:{value:l?.55:1}},x=new c(u,new s({uniforms:b,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 hue,fin;
      uniform float clock,size;uniform vec2 pointer,flow;
      varying vec3 c; varying float strength;
      void main(){
        vec3 p=position;
        float wave=sin(clock*.45+p.x*.4+fin.x*.21);
        p.y+=.22*wave+.26*fin.y*cos(clock*.72+p.z);
        p.x+=fin.y*.2*sin(clock*.29+p.y*.51);
        vec4 v=modelViewMatrix*vec4(p,1.);
        vec4 proj=projectionMatrix*v;
        vec2 diff=proj.xy/proj.w-pointer;
        float pull=exp(-dot(diff,diff)*4.);
        proj.xy+=proj.w*pull*(flow*.18+diff*.27);
        gl_Position=proj;
        float bokeh=.65+pow(fin.x,6.)*5.;
        gl_PointSize=clamp(bokeh*size*9./max(1.,-v.z),.95,14.);
        c=hue;strength=(.13+.28*fin.z+.23*fin.x)*(1.-smoothstep(10.,19.,-v.z));
      }`,fragmentShader:`
      uniform float intensity;
      varying vec3 c;varying float strength;
      void main(){
        float r=2.*distance(gl_PointCoord,vec2(.5));
        float edge=1.-smoothstep(.82,1.,r);
        float light=.7*edge+.24*exp(-19.*r)+.25*exp(-50.*abs(r-.77));
        gl_FragColor=vec4(c,light*strength*intensity);
        #include <colorspace_fragment>
      }`}));e.add(x);let S=new n(new d(2,2),new s({uniforms:b,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}`,fragmentShader:`
      varying vec2 st;uniform float clock,intensity;
      float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      void main(){
        vec2 q=st-.5;
        float h=length(q);
        float air=.5+.5*cos(clock*.23);
        vec3 c=vec3(.019,.034,.055);
        c+=vec3(.045,.23,.26)*.78*exp(-3.6*length(q-vec2(.42,.48)));
        c+=vec3(.195,.085,.27)*.95*exp(-4.7*length(q+vec2(.42,.46)));
        c+=vec3(.13,.17,.26)*(.57+air*.06)*exp(-3.6*abs(q.y-q.x*.43+.16));
        c*=1.02-.44*h;
        c+=(noise(gl_FragCoord.xy)-.5)*.026;
        gl_FragColor=vec4(c,1.);
      }`}));return S.frustumCulled=!1,S.renderOrder=-20,e.add(S),{dust:x,uniforms:b}}export{_ as a,y as c,b as i,m as n,h as o,v as r,g as s,p as t};