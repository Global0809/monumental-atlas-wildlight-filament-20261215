import{$ as e,B as t,D as n,Dt as r,Et as i,H as a,L as o,M as s,Mt as c,O as l,Ot as u,R as d,T as f,U as p,X as m,c as h,f as g,h as _,k as v,kt as y,l as b,mt as x,nt as S,o as C,pt as w,t as T,tt as E,ut as D,vt as O,y as k}from"./three.module-D2qigmqQ.js";import{y as A}from"./index-BkTtHKIU.js";import{t as j}from"./terrestrial-reflection-zATWVJ_q.js";import{n as M,t as N}from"./water-DKT2-Oc0.js";import{t as P}from"./forest-figure-98Vf6Ba0.js";function F(e){let t=new Float32Array(65536);for(let n=32;n>=1;n/=2){let r=256/n,i=Float32Array.from({length:r*r},e),a=.12*n**.22;for(let e=0;e<256;e++){let o=Math.floor(e/n),s=(o+1)%r,c=e/n-o;c*=c*(3-2*c);for(let l=0;l<256;l++){let u=Math.floor(l/n),d=(u+1)%r,f=l/n-u;f*=f*(3-2*f);let p=i[o*r+u]*(1-f)+i[o*r+d]*f,m=i[s*r+u]*(1-f)+i[s*r+d]*f;t[e*256+l]+=a*(p*(1-c)+m*c)}}}let n=new Uint8ClampedArray(4*t.length);for(let r=0;r<t.length;r++)n[r*4]=t[r]*228,n[r*4+1]=128+(t[r]-t[r&-256|r+1&255])*815,n[r*4+2]=128+(t[r]-t[(r+256)%t.length])*815,n[r*4+3]=e()*255;let r=new k(new Uint8Array(n.buffer),256,256);return r.wrapS=r.wrapT=D,r.magFilter=o,r.minFilter=d,r.generateMipmaps=r.needsUpdate=!0,r}var I=`
  uniform sampler2D reliefMap;
  uniform vec3 sky,deep,sun,lightTint;
  uniform float time,haze;
  vec3 keyLight=normalize(vec3(.39,.76,-.48));
  float canopy(vec3 p){
    vec2 q=p.xz-vec2(.51,-.63)*p.y;
    float broad=texture2D(reliefMap,q*.021+time*.00076).r;
    float narrow=texture2D(reliefMap,q*.087).r;
    return smoothstep(.425,.67,.68*broad+.32*narrow);
  }
  vec3 dawn(vec3 dir){
    float shaft=pow(max(0.,dot(dir,normalize(vec3(.10,.16,-1.)))),9.);
    float disk=pow(max(0.,dot(dir,normalize(vec3(.18,.33,-1.)))),41.);
    return sky*(.19+.85*shaft+.15*smoothstep(.0,.55,dir.y))
      +sun*(.11*shaft+.68*disk+.11*pow(max(.0,dot(dir,keyLight)),6.));
  }
  vec3 mist(vec3 p,vec3 c){
    vec3 view=p-cameraPosition;
    float dist=length(view);
    vec3 dir=view/max(.01,dist);
    float depth=max(0.,dist-2.8);
    float low=1.-smoothstep(.0,3.4,p.y);
    float fog=1.-exp(-haze*.045*depth*(.87+low*.44));
    return mix(c,dawn(dir),fog*fog);
  }
`,L=t.lerp,{PI:R,cos:z,sin:B,max:V,min:H,abs:U,sqrt:W}=Math,G=2*R,K=(e,t,n)=>new y(e,t,n);function q(e){let t=e>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}var J={amazon:[`#050f11`,`#53747b`,`#8bb6a5`,`#255445`,`#e6f5ff`,`#ffb870`,1.04,12],congo:[`#0d0e15`,`#696071`,`#beac90`,`#51593b`,`#ffe9d4`,`#ffc087`,1.18,10],mist:[`#060e16`,`#5b758d`,`#96c9d7`,`#2c5155`,`#e5f5ff`,`#caf2ff`,.78,15],borneo:[`#031117`,`#40697b`,`#78bab4`,`#185659`,`#d9fff7`,`#bcfff6`,.94,13],temperate:[`#0c1017`,`#576974`,`#9caa94`,`#2b4d3f`,`#ffebd1`,`#ffc889`,.64,19],coastal:[`#09111a`,`#66707c`,`#b4b3a6`,`#3c5c4d`,`#ffebcc`,`#fbc481`,.77,8]};function ee(e,n){let[r,i,a,o,s,c,l,u]=J[e]||J.amazon,d=q(n),f=e=>new _(e).offsetHSL((d()-.5)*.021,0,0),p=f(i),m=e===`coastal`?1.72:e===`mist`?.94:e===`temperate`?1.17:1.34,h=d()*2,g=e=>.74*B(e*.21+h)-.31*B(e*.31-.1*h),v=e=>g(e)+1.04+.85*B(e*.26+h);return{deep:f(r),sky:p,light:f(a),leaf:f(o),sun:f(s),pollen:f(c),girth:l,height:u,id:e,seed:n,wave:h,path:g,water:v,level:(e,n)=>{let r=e-v(n),i=U(r),a=m*(r<0?1:1.6)+.21*B(n*.82),o=t.smoothstep(i,a-.54,a+.87),s=.22*B(e*1.4+n*.19)+.17*z(n*.92-e*.28)+.031*B(e*7.8+n*2.4),c=(.33+.37*B(n*.33+h))*t.smoothstep(i,3,9);return H(-.46+.74*o+(s+c)*o,.12+t.smoothstep(U(g(n)-e),.81,1.88)*1.74)}}}function Y(){let e=[],t=[],n=[],r=[],i=0;return{pos(r,a,o,s,c,l,u=0,d=0,f=0){return e.push(r,a,o),t.push(s,c,l),n.push(u,d,f),i++},pair(e,t,n,i){r.push(e,t,n,t,i,n)},build(){let i=new h;for(let[r,a]of[[`position`,e],[`normal`,t],[`mark`,n]])i.setAttribute(r,new f(a,3));return r.length&&i.setIndex(r),i}}}function X(e,t,n,r,i){t.length===3&&n[0]>.048&&(t=new g(t).getPoints(6),n=t.map((e,t)=>t<3?L(n[0],n[1],t/3):L(n[1],n[2],(t-3)/3)));let a=K(0,0,0),o=K(0,0,0),s=K(0,0,0),c=0,l=0,u=0;for(let d=0;d<t.length;d++){o.copy(t[H(t.length-1,d+1)]).sub(t[V(0,d-1)]).normalize(),d===0&&a.set(.32,.06,.95),s.crossVectors(a,o).normalize(),a.crossVectors(o,s).normalize();let f=t[d];d>0&&(u+=f.distanceTo(t[d-1]));for(let t=0;t<=r;t++){let o=G*t/r,p=a.x*z(o)+s.x*B(o),m=a.y*z(o)+s.y*B(o),h=a.z*z(o)+s.z*B(o),g=n[d]*(1+.068*B(5*o+u*.6)+.046*z(o*3)),_=e.pos(f.x+p*g,f.y+m*g,f.z+h*g,p,m,h,o,u,i);t||(l=_),d>0&&t>0&&e.pair(c+t-1,c+t,l+t-1,l+t)}c=l}}function Z(e,t,n,r,i,a,o,s=5){let c=0,l=z(n),u=B(n),d=o*2-1;for(let n=0;n<=s;n++){let f=n/s,p=f*r,m=i*(.005+B(f*R)**.91)*(1.34-f*.61),h=B(f*R)*(.18+o*.19)+a*f-.12*f*f,g=z(f*R)*(.18+o*.19)*R+a-.24*f,_=t.y+r*h,v=0;for(let i=-1;i<=1;i++){let a=i*m+r*.26*f*f*d,s=t.x+l*p-a*u,h=t.z+u*p+a*l,y=.47*i-.74*f*d,b=e.pos(s,_-m*(.35*U(i)-i*f*d),h,-u*y-l*g,1,l*y-u*g,o,f,i);i===-1&&(v=b),n&&i>-1&&e.pair(c+i,c+i+1,b-1,b)}c=v}}var Q=`
  varying vec3 wp,wn,f;
  attribute vec3 mark;
  uniform float time,wind;
  void main(){
    wp=position;wn=normal;f=mark;
    #ifdef LEAF
      wp+=vec3(.095*sin(time*.76+position.z*.42),.06*cos(.62*time+position.x*2.5),.04*sin(time+position.y))*f.y*wind;
    #endif
    gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);
  }`,te=`
  ${I}
  varying vec3 wp,wn,f;
  uniform vec3 leaf;
  uniform float mirrored;
  void main(){
    if(mirrored>.5&&wp.y<.0)discard;
    vec3 N=normalize(wn),V=normalize(cameraPosition-wp);
    float spot=canopy(wp);
    vec3 H=normalize(keyLight+V);
    vec3 c;
    #ifdef LEAF
      float mid=abs(f.z);
      vec4 cuticle=texture2D(reliefMap,vec2(f.z*.13,f.y*.45+f.x));
      float vein=(1.-smoothstep(.0,.034,mid))*.6+
        .29*pow(.5+.5*cos((f.y-.17*mid+.055*mid*mid)*112.),7.);
      float edge=smoothstep(.973,.996,mid);
      float holes=smoothstep(.63,.72,cuticle.r)*smoothstep(.55,.98,mid);
      if(holes>.54)discard;
      N=normalize(N+vec3(cuticle.g-.5,.0,cuticle.b-.5)*.36);
      if(dot(N,V)<.0)N=-N;
      float back=max(.0,dot(-N,keyLight));
      float front=max(.0,dot(N,keyLight));
      float gloss=pow(max(.0,dot(H,N)),29.);
      float rim=pow(clamp(1.-dot(N,V),.0,1.),3.);
      c=mix(leaf,lightTint,.19*f.x)*(.16+.95*spot*(.19+front+.57*back));
      c*=mix(.25,1.,f.y)*(.59+.63*cuticle.r+.29*vein);
      c+=sun*(.24*gloss+.042*rim+.011*edge)*(.09+.91*spot);
    #elif defined(BARK)
      // The stem generator duplicates the UV seam. Follow the growth of
      // every branch instead of projecting across a slanted trunk.
      vec2 q=vec2(f.x/6.2831853,f.y);
      vec4 broad=texture2D(reliefMap,q*vec2(1.,.064));
      vec4 furrow=texture2D(reliefMap,q*vec2(4.,.24)+.097*broad.r);
      float crevice=smoothstep(.28,.49,furrow.r);
      float moss=smoothstep(.53,.66,broad.r*.72+furrow.r*.28+f.z*.06);
      vec3 tangent=normalize(vec3(N.z,.01,-N.x));
      N=normalize(N+tangent*(furrow.g-.5)*1.48+vec3(.0,(broad.b-.5)*.42,.0));
      float front=max(dot(N,keyLight),0.);
      float rim=pow(clamp(1.-abs(dot(N,V)),.0,1.),3.);
      float gloss=pow(max(.0,dot(N,H)),17.);
      c=mix(vec3(.052,.042,.037),leaf*.82,moss);
      c*=(.11+.58*front)*(.45+.74*spot)*(.34+.66*crevice);
      c*=.44+.56*smoothstep(-.15,1.3,wp.y);
      c+=sun*(.075*gloss+.041*rim)*(.15+.85*spot)*furrow.r;
      c+=sky*.12*rim;
    #else
      vec4 mineral=texture2D(reliefMap,wp.xz*.29);
      vec4 grit=texture2D(reliefMap,wp.xz*2.34);
      N=normalize(N+vec3(mineral.g-.5,.0,mineral.b-.5)*.62);
      float front=max(dot(N,keyLight),.0);
      float glint=pow(max(.0,dot(N,H)),16.);
      c=mix(vec3(.014,.013,.012),leaf*.51,mineral.r)*(.33+.73*front*spot);
      c*=.24+.77*grit.r;
      c+=sun*.17*spot*glint;
      c*=.38+.62*smoothstep(-.07,.42,wp.y);
    #endif
    gl_FragColor=vec4(mist(wp,c),1.);
    #include <colorspace_fragment>
  }`;function $(e,t,n,r){let i=new x({uniforms:r,defines:n,side:2,vertexShader:Q,fragmentShader:te}),o=new a(t,i);e.add(o)}function ne(e,n,r,i){let{id:a,seed:o,level:s,path:c,water:l,girth:u,height:d,wave:p}=n,m=q(o),_=q(o+718),y=[],b=Y(),C=Y(),w=[],T=[],D=i?41:73,O=a===`temperate`,k=a===`coastal`,A=a===`borneo`,j=new E(58,69,144,186).rotateX(-R/2),M=j.attributes.position;for(let e=0;e<M.count;e++){let n=M.getX(e),r=M.getZ(e)-15,i=t.smoothstep(U(n),8,26);M.setXYZ(e,n,s(n,r)+i*(5.8+1.21*B(r*.54)+.82*z(r*.73+n)),r)}j.computeVertexNormals(),j.setAttribute(`mark`,new f(new Float32Array(M.count*3),3)),$(e,j,{},r);function N(e,t,n,r,i,a,o,s=m()){for(let c=0;c<o;c++){let o=m()*G,c=m()*2-1,l=(.45+.55*m())*W(1-c*c)*(.78+.14*z(o*3)+.12*B(c*6+o*5)),u=e+z(o)*r*l,d=n+B(o)*r*l,f=t+c*i;w.push(u,f,d),T.push(a*(.45+m()*.92),s*.6+m()*.4,m())}}for(let e=0;e<D;e++){let t=e%2==0?1:-1,n=e<31?7.1-e*1.48:-42+m()*53,r=e<31?2.75+m()*1.63:5.2+m()*14.34,o=c(n)+t*r+(t===1?.75:0),l=s(o,n)-.23,f=(.51+.72*m())*d,p=(m()-.4)*1.8,h=(m()-.5)*1.5,v=m()-.5,x=(.14+m()**1.3*.66)*u,S=e<31?13:6,w=m(),T=[],E=[],D=m()*R,A=e=>K(o+p*e+.39*B(e*5.7+D)*e+v*1.7*B(e*3.5),l+f*e,n+h*e+.57*B(e*5.72)*e);for(let e of[0,.035,.075,.14,.25,.33,.43,.57,.68,.76,.84,.92,1])T.push(A(e)),E.push(x*(1.01-.78*e+.78*Math.exp(-34*e)));if(X(b,T,E,S,w),e<31)for(let e=0;e<(k?10:6);e++){let r=G*e/(k?10:6)+D,i=(.8+m()*1.49)*(a===`congo`?1.77:k?2.13:1),u=o+z(r)*i,d=n+B(r)*i;if((u-c(d))*t<1.12)continue;let p=(a===`congo`?3.7:k?2.39:1.55)*(.62+.69*_()),h=K(L(o,u,.39)-.28*B(r),l+p*(.19+.31*_()),L(n,d,.42)+.27*z(r)),g=K(u,s(u,d)-.36,d);if(X(b,[A(p/f),h,g],[x*.44,x*(k?.17:.32),.035],7,w),_()>.36){let e=g.clone().add(K(.61*B(r),-.22,-.61*z(r)));X(b,[h,h.clone().lerp(e,.41).add(K(.24*B(r),.12,.32*z(r))),e],[x*.23,.079,.012],5,w)}}let j=O?11:7;for(let t=0;t<j;t++){let n=.26+t/j*.67,r=A(n),o=t*2.4+D,s=(1.64+m()*2.34)*(O?1-n*.75:1),l=A(n).add(K(z(o)*s,O?.1:.51+m()*2.64,B(o)*s)),u=r.clone().lerp(l,.55).add(K(m()-.5,(O?-.31:.11)-m()*.43,m()-.5));if(U(l.x-c(l.z))<1.8&&l.y<4.7&&(l.y+=2.65),U(u.x-c(u.z))<1.71&&(u.y=V(u.y,3.33)),X(b,[r,u,l],[x*.34,.13*x,.018],5,w),e<31&&r.y<10){let e=u.clone().lerp(l,.24);for(let t=0;t<(i?1:3);t++){let n=o+(.29+_())*(t%2==0?-1:1),r=e.clone().add(K(z(n)*(1+_()),.28+_(),B(n)*(1+_())));X(b,[e,e.clone().lerp(r,.37).add(K(.32*_(),-.32,.15*_())),r],[.064*x,.036*x,.005],4,w),y.push(r)}}let d=O?1.34:k?1.7:2;for(let t=0;t<(e<31?3:1);t++){let t=l.clone().add(K((m()-.5)*.83,m()*.4,(m()-.5)*.63)),n=d*(.39+.58*m());if(N(t.x,t.y,t.z,n,.35*n+.25,1.12,i?26:e<31?82:43),!(e>=31&&i))for(let n=0;n<(e<31?10:5);n++)Z(C,t,m()*G,.29+m()*.67,.06+m()*.13,-.24+.4*m(),m(),3)}if(e<31&&m()<(a===`mist`?.75:.27)){let e=l.clone(),t=[e];for(let n=1;n<=5;n++){let r=e.clone().add(K(.29*B(n*.95+o),-n*.92,.35*z(n+o)));if(r.y<.35||U(r.x-c(r.z))<1.38)break;t.push(r),m()>.42&&N(r.x,r.y,r.z,.27,.4,.74,20)}if(t.length>1){let e=i?t:new g(t).getPoints(t.length*3);X(b,e,e.map((t,n)=>.027-.024*n/(e.length-1)),4,.98)}}}}for(let e=0;e<(i?460:830);e++){let t=10-m()*42,n=e%2==0?-1:1,r=c(t)+n*(1.2+m()**1.9*8.9),a=s(r,t);if(a<.02)continue;let o=.24+m()**2*.97,l=K(r,a-.04,t),u=m()*G;for(let e=0;e<(i?5:9);e++)Z(C,l,u+e*2.4,o*(.49+.6*m()),o*(.04+m()*.1),.24+m()*.69,m(),i?4:7);m()>.42&&N(r,a+.34*o,t,.73*o,.43*o,.72,i?12:43)}if(A)for(let e=0;e<12;e++){let t=(e%2==0?1:-1)*(5+m()*6),n=-6-e*2.6,r=3+m()*9.3;X(b,[K(t,-.4,n),K(t+.28,r*.52,n-.4),K(t-.42,r*.88,n),K(t-.74,r,n)],[2.8,2.44,1.67,.047],11,.8),N(t-.45,r,n,2.34,1.24,.91,550)}for(let e of y)N(e.x,e.y,e.z,.79,.27,.93,i?23:62);let P=q(o+163);for(let e=0;e<153;e++){let t=e%2==0?1:-1,n=e<91?7-P()*41:-26-P()*21,r=c(n)+t*((e<91?6.4:0)+P()*17),a=.07+P()**1.5*.49,o=d*(.9+P()*.95),s=(P()-.5)*3;X(b,[K(r,-.4,n),K(r+s*.12,.25*o,n+.21),K(r+s*.39,.62*o,n-.11),K(r+s,o,n)],[1.37*a,a,.63*a,.12*a],5,.63),e%2==0&&N(r,1.6+m()*1.7,n,2.66,1.97,2.91,i?72:190)}let F=q(o+334),H=Y(),J=new v(1,1),ee=J.attributes;for(let e=0;e<(i?194:448);e++){let t=8-F()*38,n=e%2==0?-1:1,r=l(t)+n*((k?1.72:a===`mist`?.94:O?1.17:1.34)*(n<0?1:1.6)+F()*1.3-.41),i=s(r,t);if(i<-.29||U(r-c(t))<1.2)continue;let o=.03+F()**2*.32,u=G*F(),d=.21+F()*.52,f=K(),p=K();for(let e=0;e<ee.position.count;e++){f.fromBufferAttribute(ee.position,e);let n=.87+.16*B(f.z*4.3+f.x*6.5+u);f.multiplyScalar(o*n),f.y*=d,f.z*=.71,p.fromBufferAttribute(ee.normal,e),p.y/=d,p.z/=.71,H.pos(r+f.x*z(u)-f.z*B(u),i+f.y,t+f.x*B(u)+f.z*z(u),p.x*z(u)-p.z*B(u),p.y,p.x*B(u)+p.z*z(u))}}J.dispose(),$(e,H.build(),{},r),$(e,b.build(),{BARK:1},r),$(e,C.build(),{LEAF:1},r);let Q=new h;Q.setAttribute(`position`,new f(w,3)),Q.setAttribute(`spore`,new f(T,3));let te=new x({uniforms:r,depthWrite:!1,transparent:!0,blending:1,vertexShader:`
      ${I}
      uniform float wind,travel,sizeScale,presence;
      varying vec2 slope;
      uniform vec2 pointer;
      uniform vec3 leaf;
      attribute vec3 spore;
      varying vec4 tint;
      void main(){
        vec3 p=position;
        float phi=time*.47+p.y*.29+spore.z*6.28;
        vec2 wake=p.xz-cameraPosition.xz;
        float dynamic=(1.-smoothstep(.0,4.8,length(wake)))*travel;
        p.xz+=vec2(cos(phi),sin(phi*1.48))*(.048+dynamic*.32)*wind;
        p.y+=(.096*sin(p.x*1.35+time*.46)+dynamic*spore.z*.28)*wind;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*mv;
        vec2 delta=clip.xy/max(.1,clip.w)-pointer;
        float force=(1.-smoothstep(.02,.4,length(delta)))*wind*presence*(1.-smoothstep(2.,17.,-mv.z));
        mv.xy+=vec2(delta.x-delta.y*.37,delta.y+delta.x*.37)*force*1.72;
        gl_Position=projectionMatrix*mv;
        float faraway=1.-smoothstep(21.,46.,-mv.z);
        float dapple=pow(.5+.5*sin(p.x*1.57+p.z*.87+p.y*.56),2.);
        float angle=spore.z*6.28;
        slope=vec2(cos(angle),sin(angle));
        vec3 base=mix(leaf,lightTint,spore.y*.17)*(.04+.32*dapple+spore.z*.12);
        tint=vec4(mist(p,base),(.55+.37*spore.y)*faraway*smoothstep(.25,2.,-mv.z));
        gl_PointSize=clamp((spore.x*sizeScale*79.)/max(1.,-mv.z),1.,29.);
      }`,fragmentShader:`
      varying vec4 tint;
      varying vec2 slope;
      void main(){
        vec2 p=gl_PointCoord-.5;
        vec2 q=mat2(slope.x,slope.y,-slope.y,slope.x)*p;
        float dd=abs(q.x)*1.95+q.y*q.y*2.;
        if(dd>.5)discard;
        float edge=1.-smoothstep(.28,.5,dd);
        gl_FragColor=vec4(tint.rgb*(.86+.28*edge),tint.a*edge);
        #include <colorspace_fragment>
      }`}),ne=new S(Q,te);ne.renderOrder=1,e.add(ne)}function re(e,t,n,r){let i=q(t.seed+12),a=t.path(-17.3),o=r?5200:13900,s=[],c=[],l=8+Math.floor(i()*7),u=i()*.45+.65;for(let e=0;e<o;e++){let t=e%l*2.3999,n=.5+.5*Math.cos(5*t),r=i(),o=.24+n*.25,d=Math.max(0,(r-o)/(1-o)),f=t+u+Math.sin(r*7+t)*.23,p=.1+d**1.38*(3.18-.69*n)+.32*Math.exp(-14*r),m=Math.floor(i()*4)*1.57+t,h=Math.max(0,(d-.34)*1.5)**1.36,g=i()**2*(.14+h*.67),_=r*7.6,v=a-.18+.32*Math.sin(_)+Math.cos(f)*p+Math.cos(m)*h+g*(i()-.5),y=-17.3+.21*Math.cos(_)+Math.sin(f)*p+Math.sin(m)*h+g*(i()-.5),b=.53+r*(4.74+n*1.86)+d*.28*Math.sin(_+t)+Math.sin(m*4.3)*h*.68+g*(i()-.5);s.push(v,b,y),c.push(i(),r,i())}let d=new h;d.setAttribute(`position`,new f(s,3)),d.setAttribute(`identity`,new f(c,3));let p=new x({uniforms:n,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 identity;
      varying vec4 ink;
      uniform float time,wind,sizeScale,arrival,presence;
      uniform vec3 pollen,leaf,sun,lightTint;
      uniform vec2 pointer;
      void main(){
        float leafMass=identity.y;
        float phi=identity.x*6.283+time*.34;
        float packedMass=smoothstep(.0,.54,arrival+.22-identity.y*.59);
        vec3 rest=vec3(cos(phi)*3.1,.23+sin(phi)*.15,sin(phi)*4.);
        vec3 p=position;
        p.xz+=rest.xz*(1.-packedMass);
        p.y=mix(rest.y,p.y,packedMass);
        p.xz+=vec2(cos(phi+p.y),sin(phi))*leafMass*.059*wind;
        p.x+=.12*leafMass*sin(time*.71+p.y)*wind;
        vec4 view=modelViewMatrix*vec4(p,1.);
        vec4 clip=projectionMatrix*view;
        vec2 off=clip.xy/max(.01,clip.w)-pointer;
        float wake=(1.-smoothstep(.0,.34,length(off)))*wind*presence;
        view.xy+=off*wake*(1.+2.1*identity.x);
        gl_Position=projectionMatrix*view;
        float pointLight=.5+.5*pow(.5+.5*sin(3.*phi),4.);
        vec3 c=mix(sun,pollen,.18+leafMass*.5+.19*identity.x);
        ink=vec4(c,pointLight*(.016+.61*packedMass)*(.03+.97*arrival)*(.38+.62*identity.x));
        gl_PointSize=clamp((1.33+identity.z*2.96)*sizeScale*8./max(1.,-view.z),.7,15.);
      }`,fragmentShader:`
      varying vec4 ink;
      void main(){
        float radius=distance(gl_PointCoord,vec2(.5));
        gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.015,.5,radius)));
      }`}),m=new S(d,p);m.renderOrder=5,e.add(m)}function ie(e,t){let n=!t&&e.extensions.has(`EXT_color_buffer_float`),i=new c(64,64,{depthBuffer:!0,samples:t?0:2,type:n?l:r}),o=N(e.domElement),s={...o.uniforms,wet:{value:!1},frame:{value:i.texture},texel:{value:new u(1/640,1/480)}},d=new a(new E(2,2),new x({uniforms:s,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:M+`
      varying vec2 st;
      uniform bool wet;
      uniform sampler2D frame;
      uniform vec2 texel;
      float hash(vec2 p){vec3 u=fract(p.xyx*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
      void main(){
        vec2 uv=st-.5;
        float v=dot(uv,uv);
        vec2 p=st;
        vec3 c;
        if(wet){
          vec2 warp=vec2(0.), split=vec2(0.);
          waterBend(st,warp,split);
          p+=warp;
          c=vec3(texture2D(frame,p+split).r,texture2D(frame,p).g,texture2D(frame,p-split).b);
        }else c=texture2D(frame,p).rgb;
        vec3 halo=vec3(0.);
        for(int i=0;i<10;i++){
          float n=float(i),a=2.399963*n;
          vec2 sampleAt=p+vec2(cos(a),sin(a))*(2.+n*1.18)*texel;
          vec3 hit=texture2D(frame,sampleAt).rgb;
          halo+=max(hit-.25,vec3(0.));
        }
        c+=halo*.052;
        c*=mix(1.12,.42,smoothstep(.04,.47,v));
        // Gentle film shoulder. Keep the toe cool, and apply dither after
        // conversion so shadow detail never sparkles along the boardwalk.
        c=1.-exp(-c*1.27);
        c=pow(max(c,vec3(.0)),vec3(1.11,1.067,1.052));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
        gl_FragColor.rgb+=(hash(floor(gl_FragCoord.xy))-.5)*.017;
      }`}));d.frustumCulled=!1;let f=new b;return{resize(e,t){i.setSize(e,t),s.texel.value.set(1/e,1/t)},draw(t,n){e.setRenderTarget(i),e.render(t,n),e.setRenderTarget(null),s.wet.value=o.update(),e.render(d,f)},dispose(){o.dispose(),i.dispose(),d.material.dispose(),d.geometry.dispose()}}}var ae=2*Math.PI,oe=(e,t,n)=>new y(e,t,n),se={fern:`#70df94`,copper:`#ee9a5c`,glacier:`#87e0f4`,indigo:`#ac9cfa`},ce=e=>{let t=new Set,n=new Set;e.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&n.add(e.material),e.isInstancedMesh&&e.dispose()});for(let e of t)e.dispose();for(let e of n)e.dispose();e.clear()},le=(e,t,n)=>{let r=new a(t,n);return e.add(r),r};function ue(e,t){let n=le(e,new O(67,24,16),new x({uniforms:t,side:1,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position-cameraPosition;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${I}
      varying vec3 direction;
      void main(){
        gl_FragColor=vec4(dawn(normalize(direction)),1.);
        #include <colorspace_fragment>
      }`}));n.renderOrder=-2}function de(e,t,n){let r=q(n.seed+311),{path:a}=n,o=(e=!1)=>new x({uniforms:t,defines:e?{METAL:1}:{},vertexShader:`
      varying vec3 p,n;
      varying float plank;
      varying vec2 st;
      void main(){
        st=uv;n=normal;plank=0.;
        vec4 pt=vec4(position,1.);
        #ifdef USE_INSTANCING
          pt=instanceMatrix*pt;
          plank=fract(sin(instanceMatrix[3].z*12.4)*427.73);
          n=mat3(instanceMatrix)*normal;
        #endif
        p=pt.xyz;
        gl_Position=projectionMatrix*modelViewMatrix*pt;
      }`,fragmentShader:`
      ${I}
      uniform vec3 walker;
      varying vec3 p,n;
      varying float plank;
      varying vec2 st;
      void main(){
        vec3 V=normalize(cameraPosition-p);
        vec3 N=normalize(n);
        float cover=canopy(p);
        vec3 c;
        #ifdef METAL
          float rim=pow(clamp(1.-abs(dot(N,V)),.0,1.),2.);
          float glint=pow(max(.0,dot(normalize(keyLight+V),N)),24.);
          float reflection=smoothstep(.2,.88,reflect(-V,N).y);
          c=vec3(.006,.009,.012)+sky*(.06+.21*rim)+sun*(.19*reflection+.72*glint)*(.25+.75*cover);
          c*=.24+.76*smoothstep(.0,.77,p.y);
        #else
          // Keep the grain local to each board, even on the turns.
          vec2 q=st*vec2(.18,.7)+vec2(0.,plank);
          vec4 stain=texture2D(reliefMap,p.xz*vec2(.075,.2));
          vec4 wood=texture2D(reliefMap,q+stain.r*.077);
          vec4 grain=texture2D(reliefMap,q*vec2(2.2,1.73)+wood.r*.031);
          float edge=smoothstep(.0,.057,min(st.y,1.-st.y));
          float rain=smoothstep(.34,.66,stain.r*.52+wood.r*.48);
          N=normalize(N+vec3(.017*(grain.g-.5),.0,.092*(grain.b-.5)));
          vec3 reflected=reflect(-V,N);
          float side=pow(max(.0,reflected.y),.42);
          float gleam=pow(max(.0,dot(reflected,normalize(vec3(.06,.24,-1.)))),18.);
          float spec=(.008+.21*gleam)*(.21+.79*rain)*(.19+.81*cover);
          c=mix(vec3(.024,.018,.014),vec3(.076,.052,.035),plank)*(.24+.62*wood.r+.14*grain.r)*(.32+.76*cover);
          c+=sun*spec*(.32+.68*grain.r)+sky*.12*side*rain;
          c*=.32+.68*edge;
          c*=.51+.49*smoothstep(.0,.21,min(st.x,1.-st.x));
          c*=.16+.84*max(.0,N.y);
          vec2 shadow=(p.xz-walker.xz-vec2(-.06,.11))*vec2(2.71,1.44);
          c*=1.-.89*exp(-dot(shadow,shadow));
        #endif
        gl_FragColor=vec4(mist(p,c),1.);
        #include <colorspace_fragment>
      }`}),c=o(),l=o(!0);function u(t,n,r){let i=new s(t,n,r.length),a=new m;r.forEach(([e,t,n,r,o,s,c],l)=>{a.position.set(e,t,n),a.scale.set(r,o,s),a.rotation.y=c,a.updateMatrix(),i.setMatrixAt(l,a.matrix)}),e.add(i)}let d=[],f=[],h=[],_=[];for(let e=0;e<211;e++){let t=10-e*.22,n=a(t),i=Math.atan2(a(t+.1)-a(t-.1),.2);if(d.push([n,.32,t,1.82+.027*r(),.105,.213,i]),e%11==0)for(let e of[-1,1]){let r=n+.865*e;f.push([r,.2,t,.038,1.26,.065,i]),f.push([r,.394,t,.075,.042,.143,i]),f.push([r,.806,t,.052,.066,.124,i]),h.push([r,.758,t,.043,.021,.069,i]),_.push(r,.758,t+.029)}}u(new C,c,d),u(new C,l,f),u(new C,new p({color:`#ffd4a0`}),h);for(let t of[-1,1]){let n=new g(Array.from({length:64},(e,n)=>{let r=10-n*.735;return oe(a(r)+.865*t,.84,r)}));le(e,new i(n,144,.022,9),l);let r=new i(n,144,.0038,5);for(let t of[-.22,-.37])le(e,r,l).position.y=t}return _}function fe(e,t,n,r,i){let a=q(n.seed+912),o=[],s=[],c=(e,t,n,r,i)=>{o.push(e,t,n),s.push(a()*ae,r,i)};for(let e=0;e<i.length;e+=3)c(...i.slice(e,e+3),1.3,2);for(let e=0;e<(r?480:963);e++){let e=10-a()*45;c(n.path(e)+(a()-.5)*16,.14+a()**2*7,e,.63+a()*.82,0)}for(let e=0;e<207;e++){let t=8-a()*33,r=n.path(t)+(e%2?1:-1)*(1.15+a()*3.3);c(r,Math.max(.07,n.level(r,t)+.23*a()),t,.57+a(),1)}let l=new h;l.setAttribute(`position`,new f(o,3)),l.setAttribute(`state`,new f(s,3));let u=new x({uniforms:t,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      attribute vec3 state;
      uniform vec3 pollen,lightTint,sun;
      uniform float time,wind,sizeScale;
      varying vec4 tone;
      void main(){
        float phase=state.x+time*.72;
        vec3 p=position;
        if(state.z<.5)p+=.37*wind*vec3(sin(phase+p.y),sin(phase*.67+p.x),cos(phase*.73));
        vec4 mv=modelViewMatrix*vec4(p,1.);
        float d=-mv.z;
        gl_Position=projectionMatrix*mv;
        float brightness=.65+.35*sin(phase*2.3+p.z*1.2);
        float lamp=step(1.5,state.z);
        vec3 color=mix(mix(sun,pollen,.18+.63*state.z),vec3(1.,.53,.24),lamp);
        tone=vec4(color,(.06+.47*brightness*brightness+lamp*.12)*smoothstep(.48,2.,d)*(1.-smoothstep(13.,37.,d)));
        gl_PointSize=clamp((36.+lamp*91.)*sizeScale*state.y/max(1.,d),2.,93.);
      }`,fragmentShader:`
      varying vec4 tone;
      void main(){
        float d=length(gl_PointCoord-.5);
        float core=(1.-smoothstep(.012,.048,d));
        float energy=.39*exp(-13.*d)+core*.98;
        gl_FragColor=vec4(tone.rgb+vec3(.33,.35,.34)*core,tone.a*energy);
      }`}),d=new S(l,u);d.renderOrder=4,e.add(d)}function pe(e,t,n){let r=q(n.seed+37),i=new h,a=[],o=[];for(let e=0;e<20;e++){let t=-1.5-e*1.18,n=-4.2+r()*6.8,i=.3+r()*3.77,s=6.94+r()*.28;for(let[e,r]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])a.push(n+r*s+e*i*(1-.5*r),-.5+13.8*r,t),o.push(e,r)}i.setAttribute(`position`,new f(a,3)),i.setAttribute(`uv`,new f(o,2));let s=le(e,i,new x({uniforms:t,side:2,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      varying vec2 st;
      varying vec3 p;
      uniform float time;
      void main(){
        st=uv;p=position;
        p.x+=.14*sin(time*.2+p.z*.11);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying vec2 st;varying vec3 p;
      uniform vec3 sun;uniform float time;
      uniform sampler2D reliefMap;
      void main(){
        float veil=texture2D(reliefMap,vec2(st.x*.52+.25*p.z+time*.0017,st.y*.23)).r;
        float ray=exp(-5.*st.x*st.x)*(.46+.69*veil);
        float edge=smoothstep(.0,.14,st.y)*(1.-smoothstep(.76,1.,st.y));
        float distance=abs(p.z-cameraPosition.z);
        float fade=smoothstep(1.4,4.,distance)*(1.-smoothstep(17.,32.,distance));
        gl_FragColor=vec4(sun,ray*edge*fade*.037);
      }`}));s.renderOrder=3,s.material.forceSinglePass=!0}function me(e,t){return le(e,new E(54,56).rotateX(-Math.PI/2).translate(0,0,-12),new x({uniforms:t,vertexShader:`varying vec3 p; void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        varying vec3 p;uniform vec3 sky,lightTint,deep;
        uniform vec2 pixels;uniform sampler2D reflection;
        uniform float time;
        uniform sampler2D reliefMap;
        void main(){
          vec2 uv=gl_FragCoord.xy/pixels;
          float f=pow(1.-abs(normalize(cameraPosition-p).y),2.);
          vec2 wave=texture2D(reliefMap,p.xz*vec2(.13,.49)+time*vec2(.0034,-.017)).gb-.5;
          wave+=.54*(texture2D(reliefMap,p.xz*vec2(.26,1.1)+time*vec2(-.01,.009)).gb-.5);
          vec2 flow=wave*vec2(.021,.047);
          vec3 reflected=texture2D(reflection,uv+flow).rgb;
          reflected=mix(reflected,texture2D(reflection,uv+flow*2.3).rgb,.26);
          vec3 c=deep*.36+sky*.035+reflected*(.35+.56*f);
          c+=lightTint*.089*smoothstep(.16,.32,wave.y);
          gl_FragColor=vec4(c,1.);
          #include <colorspace_fragment>
        }`}))}function he(r,i,a=100557,{quality:o=`high`,slug:s=``}={}){let c=document.createElement(`canvas`),l=c.getContext(`webgl2`,{antialias:!0,powerPreference:`high-performance`});if(!l)throw Error(`Forest graphics unavailable. Using the still clearing.`);let d=new T({canvas:c,context:l,antialias:!0,powerPreference:`high-performance`});d.domElement.setAttribute(`aria-hidden`,`true`);let f=o===`performance`||innerWidth<770,p=new e(54,1,.12,86),m=r.parentElement?.querySelector(`.grovecap`),h=new n,g=new w;g.add(h);let v=j(h,0,f),b=o===`performance`?null:ie(d,f),x=new u,S=new u,C=new y,E={...v.uniforms,mirrored:{value:0},walker:{value:oe(200,0,0)},reliefMap:{value:F(q(a+804))},arrival:{value:0},time:{value:0},wind:{value:+!i},travel:{value:0},pointer:{value:S},presence:{value:0},sizeScale:{value:1},seed:{value:a%5717/5717},sky:{value:null},lightTint:{value:null},leaf:{value:null},deep:{value:null},sun:{value:null},pollen:{value:null},haze:{value:1},suit:{value:new _(se.glacier)}},D=me(g,E),O=new AbortController,k={entry:[9,3.4,2.91],walk:[4.45,1.94,2.07],clearing:[-6.85,2.02,3.31]},M={z:9,y:3,ty:3,amount:0},N=!1,I=1,L=null,R,z=!1,B=!1,V=!1,H=`entry`,U=null,W=0,G=0,K=matchMedia(`(prefers-reduced-motion: reduce)`),J=()=>!!i||K.matches;function Y(e,n=!1){if(z||B||!L||!R||!r.clientWidth)return;let i=J()?0:e/1e3,a=Math.max(.01,Math.min(.15,(e-G)/1e3));G=e,E.time.value=i,E.wind.value=+!J(),S.lerp(x,1-Math.exp(-a*7.2)),E.presence.value=t.lerp(E.presence.value,+N,1-Math.exp(-a*7.2));let o=J()?0:S.x*t.clamp(p.aspect,.46,1),s=J()?0:S.y,{z:c,y:l,ty:u,amount:m}=M,h=J()?0:.078*Math.sin(i*.49),_=V?-.62*I:0,y=m>.01&&!J(),{path:w}=L;E.travel.value=y?m:0,E.arrival.value=t.smoothstep(3-c,.2,9.76),p.position.set(w(c)+h+_+o*.21,l+(V?.34:0)+.017*Math.sin(i*1.5),c);let T=1-t.smoothstep(p.aspect,.54,1.18),O=w(c-9)+(V?.32*I:0);if(T&&V){let e=p.position.x,n=e+(w(c-4.67)+.272*I-e)*11/4.67,r=e+(w(-17.3)-e)*11/(c+17.3);O=t.lerp(O,t.lerp(n,r,.49*E.arrival.value),T)}let k=u+s*(.87-.53*T)-(V?.49+.54*T:0);if(p.lookAt(C.set(O+o*(1.46-.97*T),k,c-11)),R.root.visible=V&&H!==`entry`,R.root.visible){let e=c-4.67;R.root.position.set(w(e)+.272*I,.372,e),R.root.rotation.y=Math.atan2(w(e+.1)-w(e-.1),.2),R.pose((4.45-c)*Math.PI/.582,m,i)}R.root.visible?E.walker.value.copy(R.root.position):E.walker.value.set(200,0,0);let A=y||Math.abs(x.x-S.x)+Math.abs(x.y-S.y)>.004;E.mirrored.value=1;try{v.render(d,g,p,[D],n||A,e,f?6:12)}finally{E.mirrored.value=0}b?b.draw(g,p):d.render(g,p)}function X(e){W=0,z||B||document.hidden||J()||!L||(e-G>=1e3/(f?30:60)-1&&Y(e),Z())}function Z(){W||z||B||document.hidden||J()||!L||(W=requestAnimationFrame(X))}function Q(){let e=r.clientWidth,n=r.clientHeight;if(!e||!n||z)return;let i=Math.min(devicePixelRatio||1,f?1.24:1.69,Math.sqrt((f?5e5:16e5)/(e*n)));p.aspect=e/n,p.fov=54+8*(1-t.smoothstep(p.aspect,.54,1.18));let a=m?Math.min(n*.28,Math.max(0,m.offsetHeight-48)):0;p.setViewOffset(e,n,0,a,e,n),p.updateProjectionMatrix(),d.setPixelRatio(i),d.setSize(e,n,!1),b?.resize(d.domElement.width,d.domElement.height),E.sizeScale.value=i*t.clamp(n/570,.63,1.39),Y(performance.now(),!0)}function te(e,n=!1){if(!k[e]||z)return;H=e,U?.kill();let[r,i,a]=k[e];if(J()||n||Math.abs(r-M.z)<.04){Object.assign(M,{z:r,y:i,ty:a,amount:0}),Y(performance.now(),!0);return}let o={t:0},s={...M};U=A.to(o,{t:1,duration:t.clamp(Math.abs(r-M.z)/2.14,1.98,7),ease:`sine.inOut`,onUpdate(){for(let[e,n]of Object.entries({z:r,y:i,ty:a}))M[e]=t.lerp(s[e],n,o.t);M.amount=Math.sin(o.t*Math.PI)**.54},onComplete(){M.amount=0,Y(performance.now(),!0)}})}function $(e){if(L?.id===e||z)return;ce(h),L=ee(e,a);let n=k.clearing[0];I=L.path(n-4.67)<t.lerp(L.path(n),L.path(-17.3),4.67/10.45)?-1:1;for(let e of[`sky`,`leaf`,`deep`,`sun`,`pollen`])E[e].value=L[e];E.lightTint.value=L.light,E.haze.value=e===`mist`?1.85:e===`coastal`?.74:e===`congo`?1.28:1,g.background=L.sky.clone().lerp(L.sun,.21),ue(h,E),ne(h,L,E,f);let r=de(h,E,L);fe(h,E,L,f,r),pe(h,E,L),re(h,L,E,f),R=P(h,E),Y(performance.now(),!0),Z()}function ae(e,t){V=!!e,E.suit.value.set(se[t]||se.glacier),Y(performance.now(),!0)}function le(e){if(J())return;N=!0;let t=r.getBoundingClientRect();x.set((e.clientX-t.left)/t.width*2-1,1-(e.clientY-t.top)/t.height*2)}function he(e){e.preventDefault(),B=!0,r.dataset.scene=`fallback`,cancelAnimationFrame(W)}function ge(){J()?(U?.kill(),te(H,!0)):Z()}let{signal:_e}=O;r.addEventListener(`pointermove`,le,{signal:_e}),r.addEventListener(`pointerleave`,()=>{N=!1,x.set(0,0)},{signal:_e}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(cancelAnimationFrame(W),W=0):Z()},{signal:_e}),K.addEventListener(`change`,ge,{signal:_e}),d.domElement.addEventListener(`webglcontextlost`,he,{signal:_e}),r.append(d.domElement);let ve=new ResizeObserver(Q);return Q(),ve.observe(r),m&&ve.observe(m),queueMicrotask(()=>{!L&&!z&&$(`amazon`)}),{habitat:$,shot:te,setAvatar:ae,dispose(){z=!0,O.abort(),ve.disconnect(),U?.kill(),cancelAnimationFrame(W),ce(g),E.reliefMap.value.dispose(),b?.dispose(),v.dispose(),d.dispose(),d.forceContextLoss?.(),d.domElement.remove()}}}export{he as createForestScene};