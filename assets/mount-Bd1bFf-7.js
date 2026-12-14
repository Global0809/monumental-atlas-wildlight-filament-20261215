import{H as e,I as t,Ot as n,T as r,c as i,l as a,mt as o,nt as s,pt as c,s as l,t as u,tt as d,u as f,vt as p}from"./three.module-D2qigmqQ.js";import{t as m}from"./natural-earth-land-DY8gKiCd.js";var h=`
uniform float phase, reaction, voice, potency, magnify, weight[8], seed, transit;
uniform vec2 look, viewport, origin;
uniform float radius;
const float pi=3.14159265;
const float tau=6.28318531;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec2 radial(float a){return vec2(cos(a),sin(a));}
float h(float q){return fract(52.982*fract(.031683*q+.06711));}
float planetSize(float i){
 return .035+.061*h(i*7.+6.);
}
vec3 orbitLoc(float i,float phaseAngle){
 float rr=.236+.095*i;
 float twist=.081*sin(i*3.33)+.094*sin(phase*.55)+.09*look.x;
 float base=i*2.44+.34*sin(1.57*i)+phase*(.21-.017*i)+.25*seed;
 vec3 o=vec3(radial(base+phaseAngle)*rr,0.).xzy;
 o.yz=turn(-.645+twist+.14*look.y)*o.yz;
 o.xy=turn(.34-.06*sin(phase*.61))*o.xy;
 return o;
}
vec3 creature(float k,vec3 ab,float s,int layer){
 float u=ab.x,v=ab.y,z=ab.z,a=u*tau,t=phase;
 bool gill=layer==1, thread=layer==2, dust=layer==3;
 
 float wander=.22*sin(.59*t)+.14*look.x+.036*seed;
 vec3 p;
 if(k<.5){
   // Vela. Buoyant transparent bell, sixteen articulated fins and trailing nerves.
   float theta=a+.068*sin(a*4.-2.*v+t*.42)+t*.082;
   float lobe=cos(8.*a-2.4*v+t*.37);
   float breath=.048*sin(1.32*t-2.9*v)+.061*voice;
   float wave=sin(a*3.+t*.43-v*2.);
   float phi=v*(1.975+.085*wave-.08*lobe);
   float w=sin(phi)*(.84+breath+.036*wave+.05*lobe+.092*cos(5.*a+v*4.)*v*v);
   float depth=.765*cos(phi)+.052+v*v*(.083*wave+.026*lobe);
   theta+=v*v*.24;
   p=vec3(w*cos(theta),depth,w*sin(theta));
   if(gill||thread||(dust&&s<.5)){
      float fn=floor(16.*u);
      float ray=fn*tau/16.+.098*t;
      float ramp=fract(16.*u)-.5;
      float start=ray+ramp*.32+.056*sin(3.*ray+1.37*t);
      float cur=sin(3.*ray+t*.37);
      float thick=.55+.15*sin(ray*5.-t*.45)+.063*reaction;
      float ul=1.07+.38*sin(4.*ray+.73)+.12*cur;
      if(gill){
        float ribbon=sin(v*pi);
        float ring=.12+.48*sin(v*2.65)+.057*cur+.09*ramp;
        float filament=start+.65*sin(v*4.-.36*t)+ramp*ribbon*.26;
        float y=.58-.91*v-.38*v*v+.06*sin(ray*3.+v*6.+t*.7);
        p=vec3(ring*cos(filament),y,ring*sin(filament));
      }else{
        float ring=.29+thick*.7-.21*v+.092*sin(v*8.-ray+.72*t);
        float filament=start+v*(1.1+cur)+.172*sin(t*.84-6.*v+cur)+.145*ramp;
        float y=.31-.94*ul*v-.26*v*v+.047*sin(ray*3.+v*6.+t*.7);
        p=vec3(ring*cos(filament),y,ring*sin(filament));
        p.x+=v*v*(.48+.26*sin(phase*.5-v*5.)+.12*ramp);
        p.z+=v*v*.28*cos(t*.81-v*4.);
      }
   }
   p.y+=.045*sin(1.3*t-.5);
   p.yz=turn(.35+.31*wander+.23*look.y)*p.yz;
   p.xy=turn(.425+.11*sin(t*.32)+.075*look.x)*p.xy;
 }else if(k<1.5){
   // Orrery. Moving planets are real volumes of motes.
   float i=floor(u*9.);
   p=orbitLoc(i,tau*v);
   if(dust){
     float ratio=planetSize(i);
     if(z>.34){
       vec3 local=vec3(radial(a*9.+t*.09)*sin(v*pi),cos(v*pi));
       p=orbitLoc(i,0.)+ratio*local*(1.+.14*z);
     }
     else p+=.04*(z-.22)*vec3(sin(z*32.),cos(z*23.),sin(z*41.));
   }else if(!gill&&!thread){
     p=vec3(radial(a)*(.15+.96*v),.0);
     p.yz=turn(-.97)*p.yz;
     p.xy=turn(.34)*p.xy;
   }
 }else if(k<2.5){
   // Bowed strings suspended in three dimensions.
   float x=2.*v-1.;
   float carrier=sin(x*9.+t*1.2+seed*.4)+.43*sin(x*16.-t*1.56+.6);
   float env=.21+.75*pow(max(0.,sin(pi*v)),.75);
   float sh=cos(a*4.+x*5.+t*.26);
   float m=a+t*.29+carrier*.62;
   float y=cos(m)*(.175+.048*sh)+.25*sin(x*7.1-t*.95+sin(a+x*4.2)*2.45);
   y+=.11*sin(x*18.+a*2.+t*.74)+.13*carrier;
   if(gill)y+=.06*sin(41.*x+t*2.4+3.*a);
   p=vec3(x*(1.18+.08*sin(a*2.)),y*env*(1.03+voice*.72+reaction*.28),env*.58*sin(m));
   p.xy=turn(.19+.031*sin(.4*t))*p.xy;
 }else if(k<4.5){
   // Film aperture and the fluid focus mechanism share an optical axis.
   bool iris=k>3.5;
   float n=iris?28.:9.,j=floor(u*n),f=fract(u*n);
   float aperture=iris?.36+.05*sin(.57*t):.50+.073*sin(.86*t);
   float angle=tau*j/n+t*.094;
   if(gill||thread||dust){
     angle+=tau/n*(f-.5)*(.82-.27*v)+v*(iris?1.07:.84)+.05*sin(4.*v+.61*t);
     float width=mix(aperture,.965,v)+.031*sin(4.*v+f*4.);
     if(thread)width+=.075*sin(pi*f*4.);
     float depth=.14*cos(v*3.3)+.18*(f-.5)+.14*sin(v*pi);
     p=vec3(radial(angle)*width,depth);
     if(dust&&z<.29)p=vec3(radial(a)*(.27+.76*floor(6.*v)/5.),.12);
   }else{
     float q=mix(.20,.98,v);
     p=vec3(radial(a)*q,-.1-.16*pow(v,2.)+.025*cos(8.*a+t));
   }
   p.xz=turn(.19+wander+.16*look.x)*p.xz;
   p.yz=turn(.13+.14*look.y)*p.yz;
 }else if(k<5.5){
   // Arbor. Long parent axons give way to a pair of asymmetric bifurcations.
   float parent=floor(u*13.),leaf=fract(u*13.);
   float ax=parent*2.4+.35*u+.17*sin(t*.49+parent);
   if(dust&&z<.39){
      v=clamp(.99*floor((v+.12)*4.)*.25+.017*sin(51.*z),.03,1.);
      leaf=floor(leaf*8.)*.125+.065;
   }
   float root=(.87+.35*sin(parent*5.72))*v;
   float split=1.42*max(0.,v-.35)*(floor(leaf*4.)-1.5);
   float branch=sin(v*7.4+parent+t*.7)*.24+split;
   float dist=root*(.85+.115*leaf)+.06;
   float angle=ax+branch*.47+.16*sin(11.*v+t+parent)*leaf;
   vec2 offset=radial(angle)*dist;
   offset+=radial(angle+1.4)*(.66*fract(leaf*4.)-.3)*max(0.,v-.62);
   p=vec3(offset,.56*sin(parent*1.33+branch)*v);
   p.xz=turn(.095*t)*p.xz;
 }else if(k<6.5){
   // Creative sculpting, twisting facets of a seed pod.
   float axis=v*pi;
   float folds=abs(sin(4.*a+1.4*sin(3.6*v+.7*t)));
   float w=sin(axis)*(.49+.42*folds);
   float q=a+2.25*v+.18*t;
   if(gill)w*=.73;
   p=vec3(w*cos(q),cos(axis)*(.81+.17*folds),w*sin(q));
   p.yz=turn(.58+.2*wander)*p.yz;
   p.xy=turn(-.57)*p.xy;
 }else{
   float lat=(v-.5)*pi;
   float altitude=thread?1.03:gill?1.08:.87;
   if(dust)altitude+=.017*z;
   float lng=a-pi+.036*t+wander;
   p=vec3(sin(lng)*cos(lat),sin(lat),cos(lng)*cos(lat))*altitude;
   p.xy=turn(-.325)*p.xy;
 }
 return p;
}
vec4 projectSoul(vec3 p){
 p.xz=turn(look.x*.14)*p.xz;p.yz=turn(look.y*.13)*p.yz;
 float w=1.-.168*p.z;
 vec2 screen=(vec2(origin.x,viewport.y-origin.y)-viewport*.5)*w+p.xy*radius;
 return vec4(screen*2./viewport,-p.z*.081,w);
}
`,g=`
uniform int layer;
varying vec3 mark;
varying vec3 pt;
varying vec3 skin;
varying float code;
varying float spark;
uniform sampler2D continents;
`,_=h+g+`
attribute float randomSeed;
uniform int activeCount,indices[8];
void main(){
  mark=position;code=randomSeed;spark=0.;
  skin=vec3(0.);
  if(layer==4){
    vec3 q=position;
    q.xz=turn(phase*.1+code)*q.xz;
    skin=q;
    q*=planetSize(code)*smoothstep(.04,.81,weight[1]);
    pt=(orbitLoc(code,0.)+q)*(1.+.018*sin(1.25*phase)+.02*reaction);
    gl_Position=projectSoul(pt);return;
  }
  vec3 p=vec3(0.),du=vec3(0.),dv=vec3(0.);
  vec3 deltaU=vec3(.00012,.0,.0),deltaV=vec3(.0,.00021,.0);
  // A dynamic loop avoids inlining the entire pose library three times.
  int count=layer<2?activeCount*3:activeCount;
  for(int j=0;j<count;j++){
    int axis=j/activeCount;
    int i=indices[j-axis*activeCount];
    vec3 uvw=position+(axis==1?deltaU:axis==2?deltaV:vec3(0.));
    vec3 q=creature(float(i),uvw,randomSeed,layer)*weight[i];
    if(axis==0)p+=q;else if(axis==1)du+=q;else dv+=q;
  }
  if(layer<2)skin=normalize(cross(du-p,dv-p)+vec3(0.,0.,1.e-12));
  if(layer==3){
    float d=position.z;
    float freedom=pow(d,17.);
    float r=.005+.018*d+.35*freedom+.37*transit;
    vec3 jitter=vec3(sin(d*327.+phase*.44),cos(code*223.+phase*.36),sin(randomSeed*83.));
    p+=r*jitter;
    float size=.65+1.45*d+2.4*pow(randomSeed,18.);
    float axon=weight[5]+weight[0]*(1.-step(.5,randomSeed));
    float current=pow(max(0.,cos(8.*mark.y-1.65*phase+5.*floor(16.*mark.x))),8.);
    spark=axon*(.52+.48*voice)*smoothstep(.952,.998,d)*current;
    size+=spark*14.;
    size*=clamp(radius/248.,.62,1.72);
    gl_PointSize=max(1.2,magnify*(size+freedom*7.*pow(code,8.)));
  }
  p*=1.+.018*sin(1.25*phase)+.02*reaction;
  pt=p;gl_Position=projectSoul(p);
}
`,v=h+g+`
const vec3 teal=vec3(.29,.77,.82);
const vec3 frost=vec3(.85,.98,1.);
const vec3 gold=vec3(1.,.65,.38);
const vec3 milk=vec3(1.,.91,.79);
float edge(float x,float width){return 1.-smoothstep(0.,max(fwidth(x),.0005)+width,abs(x));}
void main(){
  vec2 uv=mark.xy;
  float a=tau*uv.x, v=uv.y, t=phase;
  float shade=clamp(.60+.55*pt.z,.28,1.12);
  vec3 lamp=mix(teal,gold,smoothstep(-.22,.36,dot(pt,vec3(.52,.18,-.36))));
  float shimmer=sin(14.*v-1.6*t+6.*a);
  float film=weight[3]+weight[4];
  float alpha=0.;
  vec3 light=vec3(0.);
  float trans=1.-.7*transit;
  if(layer==4){
    if(!gl_FrontFacing)discard;
    float n=code;
    vec3 normal=normalize(skin);
    vec3 tex=mark;
    float luminosity=max(0.,dot(normal,normalize(-pt+vec3(0.,.05,.13))));
    float rim=pow(1.-abs(normal.z),3.);
    float waves=.77+.08*cos(tex.y*32.+.65*cos(tex.z*11.))+.07*sin(tex.y*65.+.23*cos(tex.x*12.));
    vec3 palette=mix(vec3(.56,.86,1.),vec3(.97,.74,.57),smoothstep(.05,.78,h(1.5*n)));
    vec3 sphere=palette*(.12+.89*luminosity)*waves+mix(frost,palette,.37)*rim*(.33+.57*luminosity);
    sphere+=milk*.35*pow(luminosity,6.);
    float fade=potency*smoothstep(.23,.97,weight[1]);
    gl_FragColor=vec4(sphere,1.)*fade;return;
  }
  float earth=weight[7];
  if(layer==3){
     float d=length(gl_PointCoord*2.-1.);
     float shape=exp(-6.*d*d)*.72+.28*exp(-18.*d*d);
     float blink=sin(phase*1.06+mark.z*36.+code*186.);
     float depth=max(.14,1.-.62*pow(mark.z,7.));
     float focus=.53+.32*smoothstep(-1.,.35,blink)+.2*voice;
     float power=.46+.78*code*code+1.1*pow(code,19.);
     float dim=1.-.53*weight[1]+.68*weight[5];
     if(earth>.001)dim*=mix(1.,.02+texture2D(continents,uv).r*2.75,earth);
     light=mix(lamp,mix(frost,milk,mark.z),.38*code);
     light*=dim*shape*power*focus*depth*shade*(1.-.28*weight[5]);
     light+=mix(milk,lamp,.74)*spark*(.47*exp(-4.*d*d)+1.65*exp(-29.*d*d));
     alpha=max(light.r,light.g)*.65;
  }else if(layer==2){
     float pulse=pow(max(0.,cos(12.*v-1.37*t+code*37.)),22.);
     light=(lamp+.08)*(.14+.14*code+.54*pulse)*(.41+.59*shade);
     light*=.74-.59*weight[1]+.40*weight[5]-.25*earth+weight[0]*(.29+.25*voice+.21*reaction);
     light*=.53+.47*sin(v*pi);
     alpha=max(light.r,light.g)*.62;
  }else{
     vec3 normal=normalize(skin+vec3(0.,0.,1.e-7));
     vec3 eye=normalize(vec3(0.,0.,5.95)-pt);
     float fresnel=pow(max(0.,1.-abs(dot(normal,eye))),3.);
     vec3 ref=reflect(-eye,normal);
     float edgeLight=pow(max(0.,dot(ref,normalize(vec3(-.33,.54,.64)))),7.);
     float spec=pow(max(0.,dot(ref,normalize(vec3(-.28,.57,.66)))),36.);
     float soft=pow(max(0.,dot(ref,normalize(vec3(.48,-.27,.41)))),9.);
     float stripe=.24+ref.x*.43-ref.z*.12;
     float sky=pow(max(0.,1.-abs(ref.y-stripe)),32.);
     float copper=pow(max(0.,1.-abs(ref.y+.71)),32.);
     // The film and internal channels shift hue separately.
     float vein=cross(vec3(0.,0.,1.),pt).y;
     vec3 prism=.58+.42*cos(vec3(0.,1.8,3.4)+7.*fresnel+4.*vein+2.*normal.y+cos(a*12.+v*4.)*.42);
     float rib=sin(a*96.+sin(a*8.+v*1.6)*.78+.34*sin(3.*a+v*14.+t));
     float bands=1.-.33*max(.0,rib);
     float ray=edge(fract(uv.x*16.+v*.22)-.5,.015);
     float lip=edge(1.-v,.003);
     float glint=.24+.76*pow(max(0.,cos(48.*a+v*6.+t*.56)),4.);
     float stain=.22+.74*shade;
     vec3 body=lamp*.025+teal*.025+prism*.044;
     body+=lamp*fresnel*.46+prism*fresnel*.41;
     body+=frost*(.136*edgeLight+.49*spec+.28*sky);
     body+=gold*(.19*soft+.24*copper);
     body+=lamp*(ray*(.046+.18*fresnel)+lip*(.28+.28*glint));
     float factor=layer==1?.52:.86;
     if(earth>.001&&layer==0){
       float land=texture2D(continents,uv).r;
       float edgeCloud=length(vec2(dFdx(land),dFdy(land)));
       body+=earth*lamp*(land*.21+edgeCloud*.66)*smoothstep(-.27,.25,pt.z);
     }
     factor*=1.-weight[5]-.81*weight[1]-.63*weight[2]-.33*weight[6];
     if(layer==1){
        float f=fract(uv.x*mix(16.,9.*weight[3]+28.*weight[4],film));
        float rim=edge(f,.014)+edge(1.-f,.01);
        body+=lamp*rim*(.25+.21*film);
        factor*=1.-.94*weight[1]-.74*earth+.67*film;
     }
     light=body*factor*bands*stain*trans;
     light*=1.-earth*.44;
     alpha=max(light.r,light.g)*.7;
  }
  float inner=1.-smoothstep(.00,.34,length(pt.xy));
  float focus=mix(.94,1.05,weight[5])-.66*inner;
  gl_FragColor=vec4(light,alpha)*potency*focus;
}
`,y=h+`
varying vec2 local;
void main(){
 local=position.xy*1.75;
 gl_Position=projectSoul(vec3(local,.0));
}
`,b=h+`
varying vec2 local;
void main(){
 float t=phase;
 vec3 warm=vec3(1.,.62,.32),cool=vec3(.30,.78,.85),ice=vec3(.67,.88,1.);
 float shift=.12*look.x;
 vec2 p=local-vec2(-.038,.078)*weight[0];
 float s=.233-.128*weight[1]-.056*weight[2]+.048*weight[4]-.086*weight[5]-.065*weight[3]-.083*weight[7];
 float d=length(p);
 vec2 a=p/(s*(1.+.044*sin(t*1.44)+.09*voice+.09*reaction));
 float r=length(a);
 float sky=exp(-d*d*2.48);
 vec3 cloud=mix(cool,warm,.43+local.x*.29)*sky*(.067+.11*voice);
 cloud+=warm*(.067*exp(-d*d*5.));
 cloud+=vec3(.62,.89,1.)*exp(-r*1.4)*.21;
 vec3 glow=mix(ice,warm,smoothstep(-.52,.54,a.x));
 float rim=exp(-abs(r-1.)*15.);
 cloud+=glow*(.15*rim+.065*exp(-abs(r-1.)*6.));
 vec3 color=cloud;
 float angle=atan(a.y,a.x);
 float thread=abs(sin(angle*13.+sin(t*.31+angle*8.)*3.4+r*2.7));
 float x=sqrt(max(0.,1.-r*r));
 vec3 N=vec3(a,x);
 float shine=dot(N,normalize(vec3(-.38,.47,.84)));
 float w=cos(7.*angle+7.*x+sin(18.*r+phase)+t);
 vec3 inner=mix(cool*.6,warm,.5+w*.38)*(.06+.13*w*w);
 inner+=glow*(.07+.08*thread+.07*sin(x*9.+t));
 inner+=vec3(1.,.88,.73)*(.04+.35*pow(x,9.));
 inner+=ice*pow(max(0.,shine),22.)*.39;
 inner+=glow*(.68*pow(1.-x,3.));
 float tube=angle*19.+x*14.+sin(4.*angle-t*.51)*2.2;
 float cilia=pow(.5+.5*cos(tube),6.)*.42+pow(.5+.5*cos(74.*angle-x*4.),7.)*.67;
 vec3 fibers=mix(cool,warm,.56-.46*sin(angle+t*.31));
 inner+=fibers*cilia*.42*exp(-5.*abs(.71-r));
 float blood=r+.024*sin(angle*5.+x*8.+t*.7);
 inner+=fibers*.25*exp(-abs(blood-.62)*83.);
 inner+=glow*.42*exp(-abs(r-.36)*120.);
 inner*=.67+.33*smoothstep(.22,.41,r);
 inner+=warm*1.42*exp(-27.*r*r)+.27*exp(-5.*r*r);
 float solid=(1.-smoothstep(.981,1.01,r))*(1.-.86*weight[7]-.77*weight[3]);
 color+=inner*solid;
 color+=glow*(.22+.17*thread)*exp(-abs(r-1.05)*64.);
 color+=warm*.13*exp(-abs(r-1.16)*70.);
 color+=ice*(.16+.19*voice)*exp(-abs(p.y)*109.)*exp(-abs(p.x)*5.8);
 gl_FragColor=vec4(color,max(color.r,color.g)*.68)*potency;
}
`,x=[`vela`,`orbit`,`sound`,`film`,`iris`,`web`,`create`,`earth`],S=(e,t,n)=>Math.min(n,Math.max(t,e)),C=e=>({value:e});function w(){let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`);t.fillStyle=`white`;for(let n of m)for(let r of n){t.beginPath();for(let n=0;n<r.length;n+=2)t.lineTo((180+r[n])/360*e.width,(90-r[n+1])/180*e.height);t.closePath(),t.fill()}return new f(e)}function T(e){let t=13579,n=()=>(t=t*1664525+1013904223>>>0)/4294967296;function a(e,t,r,a=0){let o=e<2,s=o?(t+1)*(r+1):a?t*(r+1):t,c=new Float32Array(s*3),u=new Float32Array(s),d=[];if(o||a)for(let i=0;i<t+ +!!o;i++){let s=n(),l=o?i/t:(i+s)/t;for(let n=0;n<=r;n++){let f=i*(r+1)+n;if(c.set([l,n/r,s],f*3),u[f]=s,n<r){if(o&&i<t){let n=f+1+r;if(e===1&&[9,16,28].some(e=>Math.floor(i*e/t)!==Math.floor((i+1)*e/t)))continue;d.push(f,n,f+1,f+1,n,n+1)}else a&&d.push(f,f+1)}}}else for(let e=0;e<s;e++)c.set([n(),n(),n()],e*3),u[e]=n();let f=new i;return f.setAttribute(`position`,new l(c,3)),f.setAttribute(`randomSeed`,new l(u,1)),d.length&&f.setIndex(d),f}let o=new p(1,e?16:24,e?12:16),s=[],c=[],u=[],d=o.getAttribute(`position`);for(let e=0;e<9;e++){let t=s.length/3;s.push(...d.array);for(let t=0;t<d.count;t++)c.push(e);for(let e of o.index.array)u.push(e+t)}o.dispose();let f=new i;return f.setAttribute(`position`,new r(s,3)),f.setAttribute(`randomSeed`,new r(c,1)),f.setIndex(u),[a(0,e?132:236,e?34:64),a(1,e?176:320,e?26:54),a(2,e?96:186,e?54:92,1),a(3,e?14600:37400),f]}function E(r,i={}){let l=r.getContext(`webgl2`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:`high-performance`});if(!l)return null;let f=new u({canvas:r,context:l,alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:`high-performance`});f.setClearColor(0,0);let p=new c,m=new a,h=new Float32Array(8),g=new Float32Array(8),E=w(),D={activeCount:C(0),indices:C(new Int32Array(8)),phase:C(0),reaction:C(0),voice:C(0),potency:C(1),magnify:C(1),weight:C(h),seed:C(0),transit:C(0),look:C(new n),viewport:C(new n),origin:C(new n),radius:C(200),continents:C(E)},O=innerWidth<700||i.quality===`performance`||i.fx===`low`;function k(n,r){let i=new o({vertexShader:r<0?y:_,fragmentShader:r<0?b:v,uniforms:{...D,layer:C(r)},side:2,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,blending:r===4?1:2});i.forceSinglePass=!0;let a=new(r===2?t:r===3?s:e)(n,i);a.frustumCulled=!1,a.renderOrder=r,p.add(a)}k(new d(2,2),-1),T(O).forEach(k);let A=-1,j=0,M=!1,N=0,P=!1,F=0,I=1,L=0,R=0,z=``,B=0,V=f.compileAsync(p,m).then(()=>{P=!0},()=>{P=!0});function H({dt:e=.016,mode:t=`vela`,x:n,y:a,r:o,px:s=0,py:c=0,energy:l=0,voice:u=0,intensity:d=1,seed:_=0}){if(M)return;let v=r.clientWidth||innerWidth,y=r.clientHeight||innerHeight,b=O||i.quality===`performance`||i.fx===`low`;z!==i.quality&&(I=1,z=i.quality,L=R=0),i.quality===`auto`&&!i.reduced&&F>=1&&e>0&&(R+=Math.min(e,.05),++L>=65&&(R/L>.023&&I>.65?(I=Math.max(.65,I-.14),B=7):R/L<.0178&&I<1&&--B<=0&&(I=Math.min(1,I+.07),B=9),L=R=0));let C=I*Math.min(Math.max(devicePixelRatio,1.15),b?1.36:1.85,Math.sqrt((b?124e4:305e4)/(v*y)));(r.width!==Math.floor(v*C)||r.height!==Math.floor(y*C))&&f.setSize(Math.floor(v*C),Math.floor(y*C),!1);let w=Math.max(0,x.indexOf(t)),T=i.reduced||i.fx===`off`,E=S(e,0,.085);T||(N+=E),w!==A&&(g.set(h),j=+(A<0),A=w),j=T?1:Math.min(1,j+E*.78);let k=j*j*(3-2*j);for(let e=0;e<8;e++)h[e]=(1-k)*g[e]+(e===A?k:0);let V=0;D.activeCount.value=0;for(let e=0;e<h.length;e++)h[e]>1e-4&&(D.indices.value[D.activeCount.value++]=e),V+=h[e]*h[e];if(!P&&!T)return;F=T?1:Math.min(1,F+E*1.53),D.phase.value=N,D.reaction.value=l,D.voice.value=u,D.potency.value=d*F*F*(3-2*F),D.magnify.value=C,D.seed.value+=(Math.sin(Number(_)||0)-D.seed.value)*(T?1:1-Math.exp(-E*2.5)),D.transit.value=S(2*(1-V),0,1),D.look.value.set(s,c),D.viewport.value.set(v,y),D.origin.value.set(n??v*.5,a??y*.5),D.radius.value=Math.max(.01,o||200);let H=p.children[4].geometry;H.setDrawRange(0,b?14600:H.attributes.position.count),p.children[5].visible=h[1]>.23,f.render(p,m)}function U(){if(!M){M=!0;for(let e of p.children)e.material.dispose(),e.geometry.dispose();p.clear(),E.dispose(),f.dispose()}}return{render:H,dispose:U,ready:V}}export{E as createBeing};