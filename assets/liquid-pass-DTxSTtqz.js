import{E as e,H as t,L as n,T as r,c as i,l as a,mt as o,ot as s}from"./three.module-D2qigmqQ.js";import{n as c,t as l}from"./water-DKT2-Oc0.js";function u(u){let d=l(u.domElement),f=u.getContext(),p=u.getContextAttributes().alpha,m={value:null},h=new i;h.setAttribute(`position`,new r([-1,-1,0,3,-1,0,-1,3,0],3));let g=new o({uniforms:{...d.uniforms,plate:m},blending:0,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 screenUV;
      void main(){
        screenUV=position.xy*.5+.5;
        gl_Position=vec4(position.xy,0.,1.);
      }`,fragmentShader:c+`
      varying vec2 screenUV;
      uniform sampler2D plate;
      void main(){
        vec2 warp=vec2(0.), split=vec2(0.);
        waterBend(screenUV,warp,split);
        vec2 p=screenUV+warp;
        vec4 r=texture2D(plate,p+split);
        vec4 g=texture2D(plate,p);
        vec4 b=texture2D(plate,p-split);
        // Transparent planet instruments contain both premultiplied and
        // additive highlights. Carry only the new fringe's coverage into
        // clear areas, leaving the original additive dust intact.
        float coverage=max(g.a,max(min(r.a,r.r),min(b.a,b.b)));
        gl_FragColor=vec4(r.r,g.g,b.b,coverage);
      }`}),_=new t(h,g),v=new a;_.frustumCulled=!1;function y(){m.value?.dispose(),m.value=null}function b(){if(!d.update()){m.value&&y();return}let t=f.drawingBufferWidth,r=f.drawingBufferHeight;if(t&&r){if(m.value?.image.width!==t||m.value.image.height!==r){y();let i=new e(t,r);p||(i.format=s,i.internalFormat=`RGB8`),i.minFilter=i.magFilter=n,m.value=i}u.copyFramebufferToTexture(m.value),u.render(_,v)}}return{draw:b,dispose(){y(),d.dispose(),g.dispose(),h.dispose()}}}export{u as t};