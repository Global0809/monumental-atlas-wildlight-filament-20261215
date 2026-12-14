import{B as e,C as t,D as n,H as r,I as i,Ot as a,P as o,T as s,Tt as c,c as l,d as u,gt as d,h as f,ht as p,it as m,kt as h,mt as g,nt as _,o as v,p as y,u as b,v as x,vt as S,w as C}from"./three.module-D2qigmqQ.js";import{t as w}from"./liquid-pass-DTxSTtqz.js";import{t as T}from"./terrestrial-reflection-zATWVJ_q.js";var E=Math.PI*2,D=(...e)=>new h(...e),O=9606811,k=7633546,A=3362908,j=14129745,M=4753280,N=13091502,P=4350857,F=2043968,I=16766627,L=11990015;function R(e,i,a,o,c){let u=[],d=[],p=[],h=[],_=new n;_.position.fromArray(i),_.rotation.y=a,_.name=c,e.add(_);let y=new m,b=D(0,1,0);function S(e,n,r,i=[0,0,0],a=0){i.isQuaternion?e.applyQuaternion(i):e.applyQuaternion(y.setFromEuler(new t(...i))),e.translate(...r);let{position:o,normal:s}=e.attributes,c=new f(n),l=u.length/3;for(let e=0;e<o.count;e++)u.push(o.getX(e),o.getY(e),o.getZ(e)),d.push(s.getX(e),s.getY(e),s.getZ(e)),p.push(c.r,c.g,c.b,a);for(let t=0;t<(e.index?.count||o.count);t++)h.push(l+(e.index?e.index.getX(t):t));e.dispose()}let C=(e,t,n,r,i,a,o,s=0,c=0)=>S(new v(i,a,o),e,[t,n,r],[0,s,0],c),w=(e,t,n,r,i,a,o=i,s=12,c=0)=>S(new x(o,i,a,s,1,!1,s===4?Math.PI/4:0),e,[t,n,r],void 0,c);function T(e,t,n,r=.2,i=0){let a=D(...n).sub(D(...t)),o=a.clone().multiplyScalar(.5).add(D(...t));S(new x(r,r,a.length(),6),e,o.toArray(),y.setFromUnitVectors(b,a.normalize()),i)}return{box:C,cyl:w,line:T,bake:S,finish:()=>{let e=new l;e.setIndex(h),e.setAttribute(`position`,new s(u,3)),e.setAttribute(`normal`,new s(d,3)),e.setAttribute(`tint`,new s(p,4));let t=new g({uniforms:{night:o},side:2,vertexShader:`
        attribute vec4 tint;
        varying vec3 n,viewRay,local;varying vec4 base;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          viewRay=-p.xyz;n=normalMatrix*normal;base=tint;local=position;
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        uniform float night;
        varying vec3 n,viewRay,local;varying vec4 base;
        float grain(vec2 p){
          vec3 p3=fract(p.xyx*.1078);
          p3+=dot(p3,p3.yzx+13.13);
          return fract((p3.x+p3.y)*p3.z);
        }
        void main(){
          vec3 N=normalize(n);
          float side=max(0.,dot(N,normalize(vec3(-1.,.85,.48))));
          float rim=pow(1.-abs(dot(normalize(viewRay),N)),2.3);
          vec3 fill=mix(vec3(.54,.57,.72),vec3(.035,.069,.16),night);
          vec3 mask=base.rgb*(fill+vec3(1.,.74,.48)*side*(.84-.43*night));
          vec2 surface=vec2(local.x-local.z*1.2,local.y+.4*local.x+.24*local.z);
          float horizontal=local.y;
          float seam=abs(fract(horizontal*1.2)-.5);
          float cut=1.-smoothstep(.0,.085,seam);
          float textured=grain(floor(surface*1.45));
          mask*=.82+.26*textured-.15*cut;
          float edge=pow(1.-abs(dot(normalize(viewRay),N)),3.);
          vec3 reflected=reflect(-normalize(viewRay),N);
          float pearl=.2*.5*(1.+sin(reflected.y*29.+reflected.x*12.));
          vec3 sheen=.5+.5*cos(vec3(0.,1.9,4.0)+reflected.x*4.1+reflected.y*3.1);
          mask+=sheen*pearl*(.25+edge)*(.28+.67*night);
          mask+=.22*vec3(1.,.52,.18)*exp(-abs(local.y-4.)*.26)*night;
          mask*=.34+.66*smoothstep(.0,4.2,local.y);
          mask+=vec3(.038,.089,.146)*rim+base.rgb*base.a*(.28+night);
          gl_FragColor=vec4(mask,1.);
          #include <colorspace_fragment>
        }`}),n=new r(e,t);return _.add(n),_}}}function z(e,t){let{box:n,cyl:r,bake:i,line:a,finish:o}=R(e,[223,0,741],-.16,t,`Elizabeth Tower`);n(j,0,29,0,13.8,58,13.8);for(let e of[-1,1]){for(let t of[-1,1])n(N,e*6.7,28,t*6.7,1.45,56,1.45),r(j,e*6.9,68,t*6.9,.96,12,0,4);for(let t=-4;t<=4;t+=2)n(F,t,26,e*6.99,.98,38,.2),n(F,e*6.99,26,t,.2,38,.98)}for(let e of[5,17,27,37,47,49,62,64])n(N,0,e,0,15,.9,15);for(let e=0;e<4;e++){let t=e*Math.PI/2,n=Math.sin(t),r=Math.cos(t);i(new y(4.35,40),F,[7.67*n,55.45,7.67*r],[0,t,0]),i(new y(3.65,40),I,[7.74*n,55.45,7.74*r],[0,t,0],1.42);for(let e=0;e<12;e++){let t=e*E/12;a(F,[7.92*n+2.77*r*Math.cos(t),55.45+2.77*Math.sin(t),7.92*r-2.77*n*Math.cos(t)],[7.92*n+3.5*r*Math.cos(t),55.45+3.5*Math.sin(t),7.92*r-3.5*n*Math.cos(t)],.13)}for(let e of[2.43,.5])a(F,[8*n,55.45,8*r],[8*n+2.8*r*Math.cos(e),55.45+2.8*Math.sin(e),8*r-2.8*n*Math.cos(e)],.2)}for(let e of[-1,1])for(let t of[-1,1]){for(let r=0;r<7;r++)n(N,e*6.6,6+r*6.8,t*6.7,1.82,.48,1.82);r(N,e*6.95,55.5,t*6.95,.51,16),r(N,e*3.76,75,t*3.76,.42,6.2)}r(A,0,68.5,0,11,9,6,4),n(j,0,75,0,8.9,5,8.9);for(let e of[73,76,78])n(N,0,e,0,9.9,.54,9.9);return r(A,0,83.5,0,7.8,11,1.38,4),r(j,0,92.5,0,1.78,7,0,6,.6),o()}function B(e,t){let{box:n,cyl:r,bake:i,finish:a}=R(e,[169,0,1003],-.16,t,`Victoria Tower`);n(j,0,43,0,21.5,86,21.5);for(let e of[-1,1]){for(let t=-7;t<=7;t+=3.5)n(F,t,45,e*10.86,1.7,71,.28),n(F,e*10.86,45,t,.28,71,1.7);for(let t of[-1,1])r(N,e*10.3,46,t*10.3,1.72,92,1.39,8),r(j,e*10.3,95,t*10.3,1.96,7,0,8)}for(let e=0;e<11;e++)n(N,0,6+e*7.7,0,22.9,1.6,22.9);for(let e=-9;e<=9;e+=3)for(let t of[-1,1])r(j,e,88,t*10.7,1.22,7,0,4),r(j,t*10.7,88,e,1.22,7,0,4);return r(A,0,92,0,13,12,1,4),r(I,0,109,0,.21,22,.19,6,.66),i(new S(.8,10,6),I,[0,120,0],void 0,1),a()}function V(e,t){let{box:n,cyl:r,bake:i,finish:a}=R(e,[-36,0,-187],.041,t,`National Gallery`);n(O,0,10,-4,111,20,24),n(k,0,16,-20,40,8,28),r(M,0,23,-2,11,7);for(let e=0;e<24;e++){let t=e*E/24;r(N,10.93*Math.cos(t),23.45,-2+10.93*Math.sin(t),.39,7)}for(let e=0;e<6;e++)n(e%2?N:O,0,1.42+e*3.69,-4,113,.41,25);for(let e of[-1,1])for(let t=0;t<9;t++)r(N,e*(16+t*3.9),11.4,8.72,.48,12.6),n(N,e*(18+t*3.75),15.4,8.44,2.9,.56,1.3);i(new S(10.6,24,12,0,E,0,Math.PI/2),M,[0,26.55,-2]),r(N,0,38,-2,1.9,4,1.2),r(M,0,41,-2,1.9,2,0);for(let e=0;e<5;e++)n(k,0,1.2*e,19-e*2,31-e,1.2,8);for(let e=-3;e<=3;e++)r(N,e*3.8,11,12,1.1,12,.81,11);n(N,0,17.8,11,29,2.5,8);let o=new p;o.moveTo(-15,0),o.lineTo(15,0),o.lineTo(0,4.4),o.closePath(),i(new C(o,{depth:7,bevelEnabled:!1}),O,[0,19,8]);for(let e of[-1,1]){for(let t=0;t<9;t++)n(t%2?F:I,e*(18+t*3.75),12,8.15,1.9,6,.3,0,t%2?0:.44);r(M,e*43,21.6,-3,8,4),i(new S(7.2,20,9,0,E,0,Math.PI/2),M,[e*43,23.5,-3])}return a()}function H(e,t){let{box:n,cyl:r,bake:i,finish:a}=R(e,[710,0,-410],-.31,t,`Somerset House`);for(let e of[-1,1]){n(O,e*46,10,0,17,20,114),n(A,e*46,21.5,0,16.5,3,112),n(O,0,10,e*49,112,20,19),n(A,0,21.6,e*49,112,3.2,17),n(N,0,12,e*52,24,24,16);for(let t=-9;t<=9;t++)for(let r=0;r<3;r++)n(t%3==0?I:F,t*5,5+r*5,e*58.6,2,3,.45,0,t%3==0?.42:0)}return r(O,0,24,-48,8,5),i(new S(8,22,10,0,E,0,Math.PI/2),A,[0,26,-48]),a()}function U(e,t){let{box:n,finish:r}=R(e,[764,0,174],-.6,t,`Royal Festival Hall`);n(k,0,10,0,77,20,70),n(P,0,18,-32,77,15,12),n(N,0,26,0,80,1.4,78),n(N,0,16,-35,80,1.2,13);for(let e=-17;e<=17;e++)n(e%3==0?I:N,e*2.15,17,-38.1,.41,14,.48,0,e%3==0?.65:0);n(j,0,31,-1,53,10,43),n(O,0,36,-1,55,1.2,44);for(let e=-16;e<=16;e++)n(N,e*1.6,31,-22.65,.25,10,.36);for(let e of[-1,1]){for(let t=-11;t<=11;t++)n(F,e*26.62,31,t*1.81,.34,9,.26);for(let t=-9;t<=9;t++)n(P,e*38.61,15,t*2.92,.31,12,2.48);for(let e=0;e<5;e++)n(O,0,.6+e*.79,-44+e*1.3,57-e,1.2,2);for(let t=-14;t<=14;t++)n(t%4?F:I,t*2.49,5,e*35.1,2.24,6,.49,0,t%4?0:.92);for(let t=0;t<4;t++)n(A,e*38.7,12+t*3.27,-2,.49,.32,55)}for(let e=-9;e<=9;e++)n(N,e*3.85,21,-38.7,.39,9,.52);return n(I,0,25.41,-39.1,79,.15,.19,0,.94),r()}function W(e,t){let{box:n,cyl:r,bake:i,line:a,finish:o}=R(e,[563,0,449],Math.PI*.46,t,`London Eye`);for(let e of[-1.48,1.48])i(new c(60,.54,6,96),L,[0,75,e],void 0,1.33);for(let e=0;e<96;e++){let t=e*E/96,n=(e+1)*E/96,r=[60*Math.cos(t),75+60*Math.sin(t),1.48];if(a(N,r,[60*Math.cos(n),75+60*Math.sin(n),-1.48],.23),e%3==0){for(let e of[-1,1])a(L,r,[0,75,e*4],.115,.48);i(new u(1.72,2.16,3,8),I,[62*Math.cos(t),75+62*Math.sin(t),0],[Math.PI/2,0,0],.72)}}for(let e of[-1,1])a(N,[0,75,5],[e*32,1,23],1.8);return i(new x(3.6,3.6,13,12),A,[0,75,1],[Math.PI/2,0,0]),n(F,0,2,23,83,4,12),o()}function G(e,t){return[U,W,z,V,H,B].map(n=>n(e,t))}function K(e,t){let{line:n,box:r,finish:i}=R(e,[0,0,0],0,t,`Thames crossings`);for(let[e,t,i,a,o,s,c]of[[286,707,545,770,25,7,5999485],[369,151,611,309,27,5,A],[674,-257,849,-2,22,5,O],[1624,-384,1683,-127,24,5,j]]){let l=Math.hypot(i-e,a-t),u=-Math.atan2(a-t,i-e),d=(n,r,o)=>[e+(i-e)*n-(a-t)*o/l,r,t+(a-t)*n+(i-e)*o/l];r(F,...d(.5,8.6,0),l,1.66,o,u);for(let e=1;e<s;e++)r(O,...d(e/s,2.85,0),4,7,o+3,u);for(let t of[-1,1]){let r=t*o*.5;for(let t=0;t<s;t++){let i=e=>d((t+e)/s,1.25+6.25*Math.sin(Math.PI*e),r);for(let e=0;e<8;e++)n(c,i(e/8),i((e+1)/8),1.08);if(e===369){let e=d((t+.5)/s,26,r);for(let i=0;i<=6;i++)n(L,e,d((t+i/6)/s,10,r),.13,.43);n(N,d((t+.5)/s,7,r),e,.89)}}n(L,d(0,10,r),d(1,10,r),.29,.65);for(let e=0;e<22;e++)n(O,d(e/22,9,r),d(e/22,14,r),.19),n(I,d(e/22,14,r),d(e/22,15,r),.56,1.4)}}return i()}var{sin:q,cos:ee,PI:te,hypot:J}=Math;e.lerp;function Y(e,t,n){let r=document.createElement(`canvas`);r.width=n?1536:3072,r.height=r.width*.625;let i=r.getContext(`2d`,{alpha:!1}),a=r.width/3648;i.scale(a,a),i.translate(1130,814),i.fillStyle=`black`,i.fillRect(-1200,-900,3900,2600);let o=[],s=[],c=[],l=(e,t=0)=>{i.moveTo(e[0]-t*.91,e[1]+t*.61);for(let n=2;n<e.length;n+=2)i.lineTo(e[n]-t*.91,e[n+1]+t*.61)};i.fillStyle=`rgb(224,0,0)`;for(let[t,n]of e.buildings){if(n.length<6)continue;let e=n.map((e,t)=>t%2?-e:e),r=t||12;i.beginPath();for(let t=0;t<4;t++)l(e,r*(t+1)/4);i.fill()}i.globalCompositeOperation=`lighter`,i.lineJoin=i.lineCap=`round`;for(let e=0;e<3;e++){i.beginPath();for(let[n,r,i]of t)if(n===e){l(i);for(let t=2;t<i.length;t+=2){let[n,a,l,u]=[i[t-2],i[t-1],i[t],i[t+1]],d=J(l-n,u-a);if(d<8||d>170||!e&&t%4)continue;let f=r?10.5:.8;o.push(n,f,a),s.push(l,f,u),c.push(d,e,.5+.5*q(t*5.23+n*.34))}}for(let[t,n]of[[38,7],[21,9],[12,16],[7,36],[2,129]])i.lineWidth=t*(.64+e*.28),i.strokeStyle=`rgb(0,`+Math.round(n*(.44+.27*e))+`,0)`,i.stroke()}let u=new b(r);return u.flipY=!1,u.anisotropy=4,{texture:u,starts:o,ends:s,ticks:c}}function X(e,t,n,r){let i=new g({uniforms:r,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 state,goal;
      varying vec4 tint;
      uniform float night,t,activity,pixelRatio,era,chart,low;
      void main(){
        vec3 p=position;
        float light=1.;
        bool car=state.x>0.;
        if(car){
          float f=fract(state.z*3.+t*(4.+6.*state.z)/max(state.x,5.));
          if(state.z>.5)f=1.-f;
          p=mix(p,goal,f);
          vec2 travel=normalize(goal.xz-position.xz);
          p.xz+=vec2(travel.y,-travel.x)*sign(state.z-.5)*(1.+state.y);
          light=(.3+.7*night)*(.35+state.y*.3)*chart;
        }else{
          p.y*=.06+.94*chart;
          p.y+=sin(state.y+t*.55)*1.8;
          p.y+=sin(3.14159*activity)*(-state.x)*200.;
          p.xz+=sin(3.14159*activity)*vec2(cos(state.y),sin(state.y))*42.;
          light=(.1+night*.29+(1.-chart)*.13+sin(3.14159*activity)*.56);
        }
        float edge=max(abs(p.x-650.)/1710.,abs(p.z-180.)/1090.);
        vec4 v=modelViewMatrix*vec4(p,1.);
        float falloff=(1.-smoothstep(.63,1.01,edge))*(1.-smoothstep(2600.,5200.,-v.z));
        vec3 warm=vec3(1.,.59,.23),cool=vec3(.22,.82,1.);
        tint=vec4(car?mix(warm,cool,step(.5,state.z)):mix(vec3(.44,.53,1.),vec3(1.,.69,.28),state.z),light*falloff);
        gl_PointSize=clamp(pixelRatio*(car?12.:7.5)*1200./max(440.,-v.z),1.,32.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec4 tint;
      void main(){
        float r=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(tint.rgb,tint.a*(1.12*exp(-r*10.)+.46*(1.-smoothstep(.04,.145,r))));
      }`}),a=new l;for(let[r,i]of[[`position`,e],[`state`,t],[`goal`,n]])a.setAttribute(r,new s(i,3));return new _(a,i)}function Z(e){return new g({side:2,uniforms:e,vertexShader:`
      varying vec3 point;
      varying vec2 style;
      uniform float chart,t;
      void main(){
        point=position;
        style=uv;
        float height=smoothstep(uv.y*.16,.84+uv.y*.16,chart);
        if (style.x==1.)point.y*=.055+.945*height;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec3 point; varying vec2 style;
      uniform vec3 selected;
      uniform float t,chart,night,activity,era;
      uniform sampler2D streetmap;
      float hash(vec2 p){
        vec3 p3 = fract(p.xyx * .1031);
        p3 += dot(p3,p3.yzx + 33.33);
        return fract((p3.x + p3.y)*p3.z);
      }
      void main(){
        vec2 p=point.xz;
        vec3 n=normalize(cross(dFdx(point),dFdy(point)));
        float d=distance(p,selected.xz);
        float dist=distance(cameraPosition,point);
        float film=hash(floor(gl_FragCoord.xy))-.5;
        vec2 uv=(p+vec2(1130.,814.))/vec2(3648.,2280.);
        vec2 atlas=texture2D(streetmap,uv).rg;
        float shadow=atlas.x;
        float sun=max(0.,dot(n,normalize(vec3(.71,.53,-.35))));
        vec3 direct=vec3(.72,.54,.38);
        vec3 blue=vec3(.055,.102,.182);
        vec3 color=mix(vec3(.055,.079,.123),vec3(.009,.014,.036),night);
        if(style.x>1.5) {
          color=mix(vec3(.063,.17,.142),vec3(.004,.035,.046),night)*(.6+.5*hash(floor(p*.45)));
        }else if(style.x>.5){
          float shade=style.y;
          float height=smoothstep(8.,103.,point.y);
          if(abs(n.y)>.65){
            vec3 day=mix(vec3(.119,.155,.217),vec3(.68,.687,.702),shade);
            vec3 dusk=mix(vec3(.006,.016,.041),vec3(.037,.095,.141),shade);
            color=mix(day,dusk,night);
            color*=.8+.2*hash(floor(p*.15));
            color+=vec3(.1,.138,.157)*height;
            vec2 pt=fract(p*.175+shade);
            color*=1.-.37*step(.81,hash(floor(p*.175+shade)))*step(max(abs(pt.x-.5),abs(pt.y-.5)),.33);
          } else {
            float orientation=.5+.5*dot(n.xz,vec2(.56,-.82));
            vec2 cell=vec2(dot(p,vec2(-n.z,n.x))/(2.3+shade),point.y/(3.25+.38*shade));
            vec2 aperture=abs(fract(cell)-.5);
            float pane=(1.-smoothstep(.23,.34,aperture.x))*(1.-smoothstep(.21,.29,aperture.y));
            float win=hash(floor(cell)+shade*571.);
            vec3 warm=vec3(1.,.54,.21);
            vec3 cool=vec3(.2,.64,1.);
            float facade=.62+.39*shade;
            vec3 day=blue+direct*sun*.76;
            vec3 dusk=vec3(.002,.006,.021)+blue*orientation*.21;
            color=mix(day,dusk,night)*facade;
            color=mix(color,blue*(.17+height*.92),pane*.77);
            color+=vec3(.064,.096,.172)*height*pow(orientation,2.);
            color+=pane*smoothstep(.6,.72,win)*mix(warm,cool,step(.69,shade))*(.6+.45*win)*night;
            color*=.51+.49*smoothstep(0.,7.,point.y);
            shadow*=1.-height;
          }
        }else{
          vec2 index=abs(fract(p*.01-.5)-.5)/fwidth(p*.01);
          float wire=1.-min(1.,min(index.x,index.y));
          color+=wire*vec3(.012,.021,.027)*(.5+.5*(1.-chart));
          color+=mix(vec3(.17,.165,.17),vec3(.35,.155,.043),night)*atlas.g*.71;
          color+=night*step(.69,atlas.g)*vec3(.27,.16,.12)*hash(floor(p*.28));
        }
        color*=1.-shadow*mix(.64,.27,night);
        color+=mix(vec3(.018,.044,.093),vec3(.006,.009,.026),night)*smoothstep(180.,2900.,dist);
        float ring=abs(d-activity*390.);
        color+=vec3(.27,.57,.82)*exp(-ring*.078)*(1.-activity);
        color+=vec3(.034,.124,.14)*exp(-d*.009)+vec3(.42,.141,.036)*exp(-d*.022)*(.12+.88*step(.5,style.x)*step(style.x,1.5));
        color=mix(dot(color,vec3(.22,.56,.22))*vec3(.31,.41,.5),color,chart);
        vec2 edge=abs(p-vec2(650.,180.))/vec2(1710.,1090.);
        float fog=max(edge.x,edge.y);
        color=mix(color,vec3(.003,.008,.019),smoothstep(.61,1.02,fog));
        color+=film*min(color*.1,vec3(.008));
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`})}function Q(e){return new g({side:2,uniforms:e,vertexShader:`
      varying vec3 point;
      void main(){
        point=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 point;
      uniform float t,chart,night;
      uniform sampler2D reflection;
      uniform vec2 pixels;
      float hash(vec2 p){return fract(sin(dot(p,vec2(27.71,43.49)))*913.22);}
      void main(){
        vec2 uv=gl_FragCoord.xy/pixels;
        vec2 p=point.xz;
        float noise=hash(floor(p*vec2(.173,.86)+vec2(.031,t*.45)));
        float wave=sin(p.y*.49+2.*sin(.09*p.x+.38*t)+.84*t)+sin(p.y*1.7+p.x*.14+.61*t);
        float intensity=.065+.086*noise+wave*.024;
        vec3 deep=mix(vec3(.014,.127,.159),vec3(.004,.024,.056),night);
        vec3 base=deep*(.7+intensity)+vec3(.007,.06,.092)*smoothstep(.8,1.,noise);
        float f=pow(1.-abs(normalize(cameraPosition-point).y),1.2);
        vec2 flow=vec2(noise-.5,wave)*.0035;
        vec3 reflectionColor=texture2D(reflection,uv+flow).rgb;
        reflectionColor+=texture2D(reflection,uv+2.4*flow).rgb*.38;
        base+=reflectionColor*(.32+f*.52)*(.83+.26*noise);
        base+=vec3(.19,.49,.61)*step(1.02,noise+.051*wave)*(.085+f*.63);
        base=mix(vec3(.002,.005,.015),base,1.-smoothstep(.76,1.08,max(abs(p.x-650.)/1710.,abs(p.y-180.)/1090.)));
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`})}function $(e,t,c,u,f,p,m){let h=new n;t.add(h);let g=T(h,.25,p),_=Y(c,u,p),v=[],y=[],b={position:[],styles:[],faces:[]},x=_.starts,S=_.ticks,C=_.ends,E={...g.uniforms,t:{value:0},night:{value:m.night},selected:{value:f},pixelRatio:{value:e.getPixelRatio()},chart:{value:1},streetmap:{value:_.texture},activity:{value:1}};function D(e,t,n,r=0){let i=[];for(let t=0;t<e.length;t+=2){let n=new a(e[t],-e[t+1]);i.length&&i.at(-1).equals(n)||i.push(n)}if(i.length<3)return;let o=d.triangulateShape(i,[]),{position:s,styles:c,faces:l}=b,u=r*.61803399%1,f=s.length/3;for(let e of i)s.push(e.x,t,e.y),c.push(n,u);for(let[e,t,n]of o)l.push(e+f,t+f,n+f);if(n===1){let e=f+i.length;for(let e of i)s.push(e.x,0,e.y),c.push(n,u);for(let n=0;n<i.length;n++){let a=i[n],o=(n+1)%i.length,s=i[o];l.push(f+n,e+n,e+o,f+n,e+o,f+o),v.push(a.x,t+.14,a.y,s.x,t+.14,s.y),n%(p?7:3)==0&&(x.push(a.x,t+.8,a.y),C.push(0,0,0),S.push(-.11-u,n*6.8+r*.42,(u+n*.2)%1))}}}function O(e,t){let n=new l;n.setIndex(b.faces),n.setAttribute(`position`,new s(b.position,3)),n.setAttribute(`uv`,new s(b.styles,2)),b.faces=[],b.position=[],b.styles=[];let i=new r(n,e);return t.add(i),i}D([-16e3,-16e3,-16e3,16e3,16e3,16e3,16e3,-16e3],-.9,0),c.parks.forEach(e=>D(e,.01,2));let k=O(Z(E),t);c.buildings.forEach(([e,t],n)=>{t.length<6||e===137&&t[0]===576||e===96&&[218,179].includes(t[0])||e===19&&t[0]===711||D(t,e||12,1,n)}),O(Z(E),h);for(let e of[...c.water,...c.thames])D(e,.25,3);let A=O(Q(E),t),j=(e,t,n,r)=>{let a=new l;a.setAttribute(`position`,new s(e,3));let c=new i(a,new o({color:t,transparent:!0,opacity:n,depthWrite:!1}));return r.add(c),c};for(let e of c.thames)for(let t=2;t<e.length;t+=2)J(e[t-2]-e[t],e[t-1]-e[t+1])<118&&y.push(e[t-2],.48,-e[t-1],e[t],.48,-e[t+1]);j(y,8834273,.37,h);let M=j(v,9887743,.32,h),N=G(h,E.night),P=K(h,E.night),F=X(x,S,C,E);h.add(F);let I=w(e);return{draw(n,r,i,a){E.t.value=r,E.night.value=m.night,E.chart.value=m.chart,E.activity.value=m.activity,M.scale.y=.055+.945*m.chart,M.material.opacity=(.05+.11*m.night)*m.chart,P.visible=m.chart>.25,P.scale.y=m.chart,N.forEach((e,t)=>{e.scale.y=Math.max(1e-4,m.levels[t]),e.visible=m.levels[t]>.001}),g.render(e,t,n,[k,A,M],i,a,p?4:9),e.render(t,n),I.draw()},dispose(){I.dispose(),g.dispose(),_.texture.dispose()}}}export{$ as makeDistrict};