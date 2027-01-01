// Kızıl Avlu'nun grafik motoru (WebGL2): HDR, gölge haritaları, hacimsel sekme ışığı, ekran kartında üretilen dokular.
// Kullanım: F.hazirla(ağ, kutular) bir kez; her karede F.par/F.kat ile parçalar eklenir, sonra F.ciz(kamera...).
const Mt = { // 3x4 matris: üç eksen ve konum
  I: () => [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
  c(A, B) { const r = Array(12); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) r[i * 3 + j] = A[j] * B[i * 3] + A[3 + j] * B[i * 3 + 1] + A[6 + j] * B[i * 3 + 2] + (i === 3 ? A[9 + j] : 0); return r; },
  t: (x, y, z) => [1, 0, 0, 0, 1, 0, 0, 0, 1, x, y, z],
  r(x, y, z) { // önce z, sonra x, sonra y
    const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z);
    return [c * e + d * b * f, a * f, -d * e + c * b * f, -c * f + d * b * e, a * e, d * f + c * b * e, d * a, -b, c * a, 0, 0, 0];
  },
  p: (A, x, y, z) => [A[0] * x + A[3] * y + A[6] * z + A[9], A[1] * x + A[4] * y + A[7] * z + A[10], A[2] * x + A[5] * y + A[8] * z + A[11]]
};
const F = (() => {
  const DY = new Map(), dog = h => { // '#rrggbb' -> doğrusal renk
    let v = DY.get(h); if (!v) { const n = parseInt(h.slice(1), 16); v = [n >> 16, n >> 8 & 255, n & 255].map(k => (k / 255) ** 2.2); DY.set(h, v); } return v;
  };
  const GUNES = (() => { const v = [-.52, .62, .42], m = Math.hypot(...v); return v.map(k => k / m); })();
  const HX = 60, HY = 12, HZ = 48, NX = 120, NY = 24, NZ = 96; // dünya ve ışık hacmi ölçüleri
  let gl, cv, P = {}, ag, agN = 0, sek = [], boya, yuz, vol, golS, golD, hed = {}, kucuk = false, msaa = 4, hdr = true, kb;
  const ORTAK = `#version 300 es
precision highp float;precision highp int;precision highp sampler3D;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform vec3 uGoz,uSun;const vec3 GRENK=vec3(3.7,2.75,1.75);
vec3 gok(vec3 d){float h=max(d.y,0.);vec3 c=mix(vec3(1.02,.74,.52),vec3(.17,.36,.72),pow(h,.48));float s=max(dot(d,uSun),0.);return c+vec3(1.,.55,.25)*(pow(s,6.)*.22+pow(s,60.)*.5);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float gur(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float bulut(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*gur(p);p=p*2.03+17.;w*=.5;}return a;}
`;
  const ISIK = `
uniform mat4 uSVP,uDVP;uniform sampler2DShadow sS,sD;uniform sampler3D sV;uniform vec4 uL[3];uniform vec3 uLC[3];uniform float uKal;
float golge(vec3 p,vec3 n){vec3 q=p+n*.05;vec4 a=uSVP*vec4(q,1.);vec3 s=a.xyz*.5+.5;float r=0.;vec2 t=1./vec2(textureSize(sS,0));
 if(uKal>.5){for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)r+=texture(sS,vec3(s.xy+vec2(i,j)*t*1.1,s.z-.0006));r/=9.;}else r=texture(sS,vec3(s.xy,s.z-.0008));
 vec3 d=(uDVP*vec4(q,1.)).xyz*.5+.5;if(all(lessThan(abs(d.xy-.5),vec2(.49)))){vec2 u=1./vec2(textureSize(sD,0));float k=0.;k+=texture(sD,vec3(d.xy+u*vec2(.7,.3),d.z-.002));k+=texture(sD,vec3(d.xy+u*vec2(-.3,.7),d.z-.002));k+=texture(sD,vec3(d.xy+u*vec2(-.7,-.3),d.z-.002));k+=texture(sD,vec3(d.xy+u*vec2(.3,-.7),d.z-.002));r*=k*.25;}
 return r;}
vec3 hacim(vec3 p,vec3 n){vec4 v=texture(sV,(p+n*.38)/vec3(${HX}.,${HY}.,${HZ}.));vec3 c=v.rgb/max(v.a,.08);return c*c*2.2;}
vec3 isikla(vec3 p,vec3 n,vec3 ng,vec3 alb,float ruf,float met,float ov){
 vec3 v=normalize(uGoz-p),h=normalize(v+uSun);float nl=max(dot(n,uSun),0.),nv=max(dot(n,v),.001),nh=max(dot(n,h),0.),vh=max(dot(v,h),0.);
 float g=nl>0.&&dot(ng,uSun)>-.05?golge(p,ng):0.;vec3 f0=mix(vec3(.04),alb,met),dif=alb*(1.-met);float a=ruf*ruf,a2=a*a,dn=nh*nh*(a2-1.)+1.;
 float D=a2/(3.14159*dn*dn),k=(ruf+1.);k=k*k/8.;float G=1./((nl*(1.-k)+k)*(nv*(1.-k)+k)*4.);vec3 Fr=f0+(1.-f0)*pow(1.-vh,5.);
 vec3 c=(dif*.95+min(D*G*Fr,vec3(6.)))*GRENK*nl*g;
 vec3 H=hacim(p,ng);c+=dif*H*(.82+.18*n.y)*ov;
 vec3 r=reflect(-v,n);vec3 yn=mix(H,gok(vec3(r.x,abs(r.y),r.z))*min(dot(H,vec3(.6)),1.2),step(0.,r.y)*.8+.1);vec3 Fe=f0+(max(vec3(1.-ruf),f0)-f0)*pow(1.-nv,5.);c+=yn*Fe*(1.-ruf*.75)*ov;
 for(int i=0;i<3;i++){vec3 L=uL[i].xyz-p;float d2=dot(L,L);L/=sqrt(d2+.001);float w=max(dot(n,L),0.)/(d2+.4)*smoothstep(uL[i].w*uL[i].w,0.,d2);c+=(dif+f0*.4*pow(max(dot(n,normalize(L+v)),0.),24.)*4.)*uLC[i]*w;}
 return c;}
vec3 sis(vec3 c,vec3 p){vec3 d=p-uGoz;float m=length(d);d/=m;float f=1.-exp(-max(m-6.,0.)*.0085);return mix(c,mix(vec3(.80,.62,.46),vec3(1.5,.95,.55),pow(max(dot(d,uSun),0.),5.)),f*.8);}
`;
  const derle = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS) && !gl.isContextLost()) throw Error(gl.getShaderInfoLog(o) + s.split('\n').slice(0, 3)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw Error(gl.getProgramInfoLog(p)); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a.replace('[0]', '')] = gl.getUniformLocation(p, a); } return { p, u }; };
  const TAM = `#version 300 es
out vec2 u;void main(){u=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(u*2.-1.,0.,1.);}`;
  const DOKU = ORTAK + `in vec2 u;out vec4 o;uniform float uK;
float hp(vec2 p,float k){return h21(mod(p,k)+k*.37);}
float gp(vec2 p,float k){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hp(i,k),hp(i+vec2(1,0),k),f.x),mix(hp(i+vec2(0,1),k),hp(i+vec2(1,1),k),f.x),f.y);}
float fb(vec2 p,float k){float a=0.,w=.5;for(int i=0;i<6;i++){a+=w*gp(p*k,k);k*=2.;w*=.5;}return a;}
vec3 vor(vec2 p,float k){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,id=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),c=i+g;vec2 r=g+.5+.38*(vec2(hp(c,k),hp(c+7.3,k))*2.-1.)-f;float d=max(abs(r.x),abs(r.y))*.55+length(r)*.45;if(d<a){b=a;a=d;id=hp(c+3.1,k);}else if(d<b)b=d;}return vec3(a,b-a,id);}
void main(){vec2 p=u;int k=int(uK+.5);vec3 c=vec3(1);float h=.5;float n=fb(p,4.),m=fb(p+.31,16.),in1=fb(p+.7,64.);
if(k==0){float y=smoothstep(.46,.62,fb(p+.13,3.));h=.6+m*.14+in1*.05-y*.05;float ct=abs(fb(p+.5,5.)-.48);float cr=smoothstep(.012,.0,ct)*smoothstep(.45,.6,n);h-=cr*.35;c=vec3(.86)*(.80+.28*n+.10*m);c*=mix(1.,.86,y);c*=1.-cr*.5;float s=smoothstep(.66,.72,fb(p+.9,4.));c=mix(c,vec3(.55,.36,.25)*(.7+.5*m),s*.75);h-=s*.22;}
else if(k==1||k==6){vec2 g=k==1?vec2(8.,16.):vec2(4.,6.);vec2 q=p*g;q.x+=mod(floor(q.y),2.)*.5;q+=(vec2(gp(p*16.,16.),gp(p*16.+5.,16.))-.5)*.09;vec2 i=floor(q),f=fract(q);i.x=mod(i.x,g.x);vec2 e=min(f,1.-f)/vec2(k==1?1.:1.,1.);float w=k==1?.06:.035;float b=smoothstep(w,w+.07,e.x*(k==1?2.:1.4))*smoothstep(w,w+.10,e.y);float r=h21(i+.5);h=b*(.62+.2*r+.16*m)+.1*in1;c=k==1?mix(vec3(.62,.30,.19),vec3(.80,.46,.29),r):mix(vec3(.72,.62,.47),vec3(.88,.79,.63),r);c*=.72+.5*n*.6+.24*m;c=mix(vec3(.58,.50,.40)*(.7+.4*in1),c,b);}
else if(k==2){vec3 v=vor(p*9.,9.);float b=smoothstep(.02,.16,v.y);h=b*(.45+.35*v.z-v.x*.35)+.12*m;c=mix(vec3(.42,.37,.31),vec3(.70,.62,.51),v.z)*(.72+.45*m);c=mix(vec3(.50,.39,.26)*(.6+.5*in1),c,b);}
else if(k==3){float w=sin((p.y*18.+n*5.)*6.283)*.5+.5;h=.4+n*.25+m*.14+w*.04+in1*.1;c=vec3(.80,.61,.40)*(.74+.34*n+.14*in1);float s=step(.93,hp(floor(p*90.),90.));h+=s*.15;c*=1.-s*.25;}
else if(k==4){float i=floor(p.x*6.),f=fract(p.x*6.);float r=hp(vec2(i,2.),6.);float d=fb(vec2(p.x*3.+r,p.y*.5+r*3.)*1.,8.);float g=gp(vec2(p.x*120.,p.y*6.+r*30.),120.);float b=smoothstep(.0,.06,min(f,1.-f));h=b*(.55+.15*r+.16*g);c=mix(vec3(.36,.21,.12),vec3(.62,.41,.24),r*.6+g*.4)*(.72+.4*d)*(.35+.65*b);}
else if(k==5){vec2 q=p*vec2(10.,8.);q.x+=mod(floor(q.y),2.)*.5;vec2 i=floor(q),f=fract(q);i.x=mod(i.x,10.);float r=h21(i+.2);float y=sqrt(max(0.,1.-pow(f.x*2.-1.,2.)));h=y*.6*(1.-f.y*.5)+.12*m;c=mix(vec3(.58,.22,.12),vec3(.80,.40,.22),r)*(.5+.5*y)*(.72+.4*m);}
else if(k==7){vec2 q=abs(p-.5)*2.;float ke=max(q.x,q.y);vec2 z=abs(fract(p*8.)-.5);float ro=step(z.x+z.y,.32),ic=step(z.x+z.y,.15);c=mix(vec3(.50,.05,.05),vec3(.86,.68,.36),ro);c=mix(c,vec3(.06,.16,.34),ic);if(ke>.72){vec2 y=abs(fract(p*16.)-.5);c=mix(vec3(.07,.14,.30),vec3(.90,.76,.5),step(max(y.x,y.y),.24));}if(ke>.93)c=vec3(.55,.08,.06);h=.5+.2*step(.5,fract(p.y*90.))+.1*in1;c*=.72+.4*m;}
else if(k==8){float s=smoothstep(.56,.66,fb(p+.2,6.));h=.6-s*.12+in1*.05*s;c=mix(vec3(.80)*(.86+.2*n),vec3(.42,.20,.10)*(.6+.7*m),s);float l=smoothstep(.0,.012,abs(fract(p.x*4.)-.5));h*=.7+.3*l;c*=.6+.4*l;}
else if(k==9){h=.5;c=vec3(.10,.15,.19)*(.8+.3*n);}
else if(k==10){vec2 q=p*6.;vec2 i=floor(q),f=abs(fract(q)-.5);float d=f.x+f.y;float y=step(d,.34),w=step(d,.2);c=mix(vec3(.84,.78,.66),vec3(.10,.30,.42),y);c=mix(c,vec3(.80,.44,.20),w);float e=smoothstep(.0,.03,.5-max(f.x,f.y));h=.4+.3*e+.08*m;c*=(.74+.36*n)*(.55+.45*e);}
else{float w=.5+.5*sin(p.x*377.)*sin(p.y*377.);h=.4+.3*w*.5+n*.2;c=vec3(.88)*(.78+.16*w+.16*n);}
o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),clamp(h,0.,1.));}`;
  const YUZEY = `#version 300 es
precision highp float;precision highp sampler2DArray;in vec2 u;out vec4 o;uniform sampler2DArray sB;uniform float uK,uT;
float h(vec2 d){return textureLod(sB,vec3(u+d*uT,uK),0.).a;}
void main(){float g[12]=float[](2.2,3.,4.,2.,2.4,4.,3.,1.5,1.4,.1,1.6,1.);float r[12]=float[](.92,.9,.72,.96,.7,.8,.82,.97,.46,.08,.34,.95);int k=int(uK+.5);float c=h(vec2(0));vec2 n=vec2(h(vec2(-1,0))-h(vec2(1,0)),h(vec2(0,-1))-h(vec2(0,1)))*g[k]*1.6;float ort=(h(vec2(7,0))+h(vec2(-7,0))+h(vec2(0,7))+h(vec2(0,-7)))*.25;o=vec4(clamp(n*.5+.5,0.,1.),clamp(r[k]+(.5-c)*.22,.05,1.),clamp(1.+(c-ort)*1.5,.35,1.));}`;
  const PISIR = ORTAK + `in vec2 u;out vec4 o;uniform sampler3D sD,sE;uniform sampler2DShadow sS;uniform mat4 uSVP;uniform float uY,uIki;
const vec3 B=vec3(${HX}.,${HY}.,${HZ}.);
void main(){vec3 c=vec3(u.x*B.x,uY*B.y,u.y*B.z);if(textureLod(sD,c/B,0.).a>.5){o=vec4(0);return;}
vec3 t=vec3(0);const int N=48;for(int i=0;i<N;i++){float z=1.-(2.*float(i)+1.)/float(N),r=sqrt(1.-z*z),f=float(i)*2.39996+h21(u*77.)*.6;vec3 d=vec3(cos(f)*r,z,sin(f)*r),p=c;vec3 k=vec3(0);bool bit=false;
for(int s=0;s<56;s++){p+=d*.42;if(p.y>B.y||p.x<0.||p.z<0.||p.x>B.x||p.z>B.z){k=gok(vec3(d.x,max(d.y,.0),d.z))*(d.y>0.?1.15:.25);bit=true;break;}
vec4 q=p.y<0.?vec4(.58,.42,.27,1.):textureLod(sD,p/B,0.);if(q.a>.5){vec3 e=p-d*.5;vec4 w=uSVP*vec4(e,1.);vec3 v=w.xyz*.5+.5;float g=textureLod(sS,vec3(v.xy,v.z-.002),0.);k=q.rgb*GRENK*g*.52;if(uIki>.5){vec4 x=textureLod(sE,e/B,0.);vec3 y=x.rgb/max(x.a,.1);k+=q.rgb*y*y*2.2;}bit=true;break;}}
t+=k;}t/=float(N);o=vec4(sqrt(clamp(t/2.2,0.,1.)),1.);}`;
  function kur() {
    cv = document.createElement('canvas'); gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); if (!gl) throw Error('WebGL2 yok');
    kucuk = matchMedia('(pointer:coarse)').matches; hdr = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
    const sm = gl.getInternalformatParameter(gl.RENDERBUFFER, hdr ? gl.RGBA16F : gl.RGBA8, gl.SAMPLES); msaa = sm && sm.length ? Math.min(4, sm[0]) : 0; if (kucuk) msaa = Math.min(msaa, 2);
    const AGV = `#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec3 aU;layout(location=3)in vec3 aR;uniform mat4 uVP;out vec3 p,n,w,r;void main(){p=aP;n=aN;w=aU;r=aR;gl_Position=uVP*vec4(aP,1.);}`;
    const PRV = `#version 300 es
layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=4)in vec3 a0;layout(location=5)in vec3 a1;layout(location=6)in vec3 a2;layout(location=7)in vec3 a3;layout(location=8)in vec4 aC;layout(location=9)in vec2 aY;uniform mat4 uVP;out vec3 p,n,l;out vec4 r;out vec2 y;
void main(){p=a0*aP.x+a1*aP.y+a2*aP.z+a3;vec3 s=vec3(dot(a0,a0),dot(a1,a1),dot(a2,a2));n=a0*aN.x/s.x+a1*aN.y/s.y+a2*aN.z/s.z;l=aP*sqrt(s);r=aC;y=aY;gl_Position=uVP*vec4(p,1.);}`;
    P.ag = derle(AGV, ORTAK + ISIK + `in vec3 p,n,w,r;out vec4 o;uniform sampler2DArray sB,sY;
void main(){vec3 g=normalize(n);vec4 b=texture(sB,w),y=texture(sY,w);int k=int(w.z+.5);
if(k==2&&g.y>.9){float m=smoothstep(.42,.62,bulut(p.xz*.22)+b.a*-.22+.1);vec3 q=vec3(p.xz*.28,3.);b=mix(b,texture(sB,q),m);y=mix(y,texture(sY,q),m);}
vec3 a=b.rgb*b.rgb*r;vec2 d=y.xy*2.-1.;vec3 A=abs(g),T=A.x>A.y&&A.x>A.z?vec3(0,0,1):vec3(1,0,0),B=A.y>A.x&&A.y>A.z?vec3(0,0,1):vec3(0,1,0);vec3 N=normalize(g+(T*d.x+B*d.y)*1.1);
float ki=bulut(p.xz*.5+p.y*.7);if(k<2||k==6){a*=mix(.62,1.,smoothstep(0.,1.3,p.y+ki*.9-.3));a*=.86+.28*ki;}
o=vec4(sis(isikla(p,N,g,a,y.z,k==8?.35:0.,y.w),p),1.);}`);
    P.pr = derle(PRV, ORTAK + ISIK + `in vec3 p,n,l;in vec4 r;in vec2 y;out vec4 o;
void main(){vec3 g=normalize(n);float k=gur(l.xy*38.+l.z*31.)*.6+gur(l.zy*90.)*.4;vec3 a=r.rgb*(.9+.2*k);float u=clamp(y.x+(k-.5)*.16,.06,1.);vec3 c=isikla(p,g,g,a,u,y.y,1.);if(r.a>0.)c+=r.rgb*r.a*6.;o=vec4(sis(c,p),1.);}`);
    const BOS = `#version 300 es
precision mediump float;void main(){}`;
    P.agG = derle(AGV, BOS); P.prG = derle(PRV, BOS);
    P.gok = derle(TAM, ORTAK + `in vec2 u;out vec4 o;uniform mat4 uTers;uniform float uZ;void main(){vec4 a=uTers*vec4(u*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-uGoz);vec3 c=gok(d);if(d.y>.01){vec2 q=d.xz/(d.y+.12)*1.1+uZ*.004;float b=bulut(q*1.3),e=bulut(q*1.3+uSun.xz*.12);float m=smoothstep(.48,.78,b);vec3 k=mix(vec3(.62,.52,.55),vec3(1.9,1.45,1.1),clamp(.55+(b-e)*4.,0.,1.));c=mix(c,k,m*smoothstep(.01,.2,d.y)*.85);}float s=dot(d,uSun);c+=vec3(18.,12.,6.)*smoothstep(.9994,.9998,s);o=vec4(c,1.);}`);
    P.toz = derle(`#version 300 es
layout(location=0)in vec4 aA;layout(location=1)in vec4 aB;layout(location=2)in vec4 aC;uniform mat4 uVP;uniform vec3 uGoz,uSag,uUst;out vec2 q;out vec4 r;out float e;out vec3 p;
void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;r=aC;e=aB.w;float L=length(aB.xyz);if(L>.001){vec3 y=aB.xyz/L,s=normalize(cross(y,uGoz-aA.xyz));p=aA.xyz+y*q.y*(L*.5+aA.w)+s*q.x*aA.w;}else p=aA.xyz+(uSag*q.x+uUst*q.y)*aA.w;gl_Position=uVP*vec4(p,1.);}`, ORTAK + `in vec2 q;in vec4 r;in float e;in vec3 p;out vec4 o;void main(){float d=dot(q,q);if(d>1.)discard;float a;vec3 c=r.rgb;if(e<.5){a=pow(1.-d,1.6);float n=bulut(q*2.3+p.xz*.35+p.y*.5);a*=smoothstep(.15,.75,n+(1.-d)*.45);c*=.62+.5*max(dot(normalize(vec3(q.x,q.y+.2,.5)),vec3(-.5,.75,.4)),0.)+.2*n;}else a=(1.-d)*(1.-d);a*=r.a;o=e<.5?vec4(c*a,a):vec4(c*a,0.);}`);
    P.ust = derle(TAM, `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D s0,s1,s2;uniform vec4 uE;uniform vec2 uP;
vec3 ac(vec3 x){x*=.7;return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 q=u-.5;float v=dot(q,q);vec3 c=texture(s0,u).rgb;c+=texture(s1,u).rgb*.32+texture(s2,u).rgb*.34;c*=1.-v*.62;c=ac(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.12-uE.y*.75);c=mix(c,vec3(.55,.03,.02),clamp(uE.x*smoothstep(.06,.42,v),0.,.85));c=mix(c,vec3(1.),uE.z);c=pow(c,vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+uP,vec2(12.9898,78.233)))*43758.5453)-.5)*.016;o=vec4(c,1.);}`);
    P.kes = derle(TAM, `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D s0;uniform vec2 uP;uniform float uE;void main(){vec3 c=vec3(0);for(int i=0;i<4;i++)c+=min(texture(s0,u+(vec2(i&1,i>>1)-.5)*uP).rgb,vec3(12.));c*=.25;float m=max(c.r,max(c.g,c.b));o=vec4(uE>0.?c*max(m-uE,0.)/max(m,.001):c,1.);}`);
    P.bul = derle(TAM, `#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D s0;uniform vec2 uP;void main(){vec3 c=texture(s0,u).rgb*.227;c+=(texture(s0,u+uP*1.385).rgb+texture(s0,u-uP*1.385).rgb)*.316;c+=(texture(s0,u+uP*3.231).rgb+texture(s0,u-uP*3.231).rgb)*.0703;o=vec4(c,1.);}`);
    kb = gl.createFramebuffer(); gl.bindVertexArray(gl.createVertexArray()); F.bos = gl.getParameter(gl.VERTEX_ARRAY_BINDING);
    // Dokular ekran kartında çizilir
    const pd = derle(TAM, DOKU), py = derle(TAM, YUZEY), B = kucuk ? 256 : 512, dizi = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.log2(B) + 1, gl.RGBA8, B, B, 12); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D_ARRAY, e.TEXTURE_MAX_ANISOTROPY_EXT, kucuk ? 2 : 8); return t; };
    boya = dizi(); yuz = dizi(); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.viewport(0, 0, B, B); gl.bindFramebuffer(gl.FRAMEBUFFER, kb); gl.activeTexture(gl.TEXTURE0);
    gl.useProgram(pd.p); for (let k = 0; k < 12; k++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, boya, 0, k); gl.uniform1f(pd.u.uK, k); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, boya); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.useProgram(py.p); gl.uniform1i(py.u.sB, 0); gl.uniform1f(py.u.uT, 1 / B);
    for (let k = 0; k < 12; k++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, yuz, 0, k); gl.uniform1f(py.u.uK, k); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.bindTexture(gl.TEXTURE_2D_ARRAY, yuz); gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
    // Parça biçimleri: pahlı kutu, küre, silindir
    const ek = (v, i) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); for (const k of [0, 1]) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 24, k * 12); } const e = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, e); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(i), gl.STATIC_DRAW); const q = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); [3, 3, 3, 3, 4, 2].reduce((o, n, k) => { gl.enableVertexAttribArray(4 + k); gl.vertexAttribPointer(4 + k, n, gl.FLOAT, false, 72, o * 4); gl.vertexAttribDivisor(4 + k, 1); return o + n; }, 0); sek.push({ a, q, n: i.length }); };
    { const v = [], ix = [], b = .44; for (let e = 0; e < 3; e++) for (const s of [-1, 1]) { const o = v.length / 6; for (const [x, y] of [[-b, -b], [b, -b], [b, b], [-b, b]]) { const p = [0, 0, 0], n = [0, 0, 0]; p[e] = s * .5; n[e] = s; p[(e + 1) % 3] = x; p[(e + 2) % 3] = y; v.push(...p, ...n); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
      for (let e = 0; e < 3; e++) for (const s of [-1, 1]) for (const t of [-1, 1]) { const o = v.length / 6, f = (e + 1) % 3, g = (e + 2) % 3; for (const [x, y, z] of [[.5, b, -b], [.5, b, b], [b, .5, b], [b, .5, -b]]) { const p = [0, 0, 0], n = [0, 0, 0]; p[f] = s * x; p[g] = t * y; p[e] = z; n[f] = s * .707; n[g] = t * .707; v.push(...p, ...n); } ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
      for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const o = v.length / 6, n = [x * .577, y * .577, z * .577]; v.push(x * .5, y * b, z * b, ...n, x * b, y * .5, z * b, ...n, x * b, y * b, z * .5, ...n); ix.push(o, o + 1, o + 2); } ek(v, ix); }
    { const v = [], ix = [], A = 18, B = 12; for (let j = 0; j <= B; j++) for (let i = 0; i <= A; i++) { const a = i / A * TAU, b = j / B * Math.PI, n = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)]; v.push(...n, ...n); } for (let j = 0; j < B; j++) for (let i = 0; i < A; i++) { const o = j * (A + 1) + i; ix.push(o, o + 1, o + A + 1, o + 1, o + A + 2, o + A + 1); } ek(v, ix); }
    { const v = [], ix = [], A = 20; for (let i = 0; i <= A; i++) { const a = i / A * TAU, x = Math.cos(a), z = Math.sin(a); v.push(x, -.5, z, x, 0, z, x, .5, z, x, 0, z); } for (let i = 0; i < A; i++) ix.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); for (const s of [-.5, .5]) { const o = v.length / 6; v.push(0, s, 0, 0, s * 2, 0); for (let i = 0; i <= A; i++) { const a = i / A * TAU; v.push(Math.cos(a), s, Math.sin(a), 0, s * 2, 0); } for (let i = 0; i < A; i++) ix.push(o, o + 1 + i, o + 2 + i); } ek(v, ix); }
    const ta = gl.createVertexArray(), tb = gl.createBuffer(); gl.bindVertexArray(ta); gl.bindBuffer(gl.ARRAY_BUFFER, tb); for (let k = 0; k < 3; k++) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 4, gl.FLOAT, false, 48, k * 16); gl.vertexAttribDivisor(k, 1); } F.ta = ta; F.tb = tb;
    golS = golge(kucuk ? 2048 : 4096); golD = golge(1024);
  }
  function golge(n) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, n, n); for (const [a, b] of [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); return { t, f, n }; }
  const carp = (a, b) => { const r = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; r[i * 4 + j] = s; } return r; };
  const bakis = (e, r, u, f) => new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -(r[0] * e[0] + r[1] * e[1] + r[2] * e[2]), -(u[0] * e[0] + u[1] * e[1] + u[2] * e[2]), f[0] * e[0] + f[1] * e[1] + f[2] * e[2], 1]);
  const pers = (fy, o, n, f) => { const t = 1 / Math.tan(fy / 2); return new Float32Array([t / o, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
  const gunesVP = (m, gen, n) => { const f = GUNES.map(v => -v), r0 = [f[2], 0, -f[0]], l = Math.hypot(...r0), r = r0.map(v => -v / l), u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]]; const b = bakis(m, r, u, f); const k = gen * 2 / n; b[12] = Math.round(b[12] / k) * k; b[13] = Math.round(b[13] / k) * k; return carp(new Float32Array([1 / gen, 0, 0, 0, 0, 1 / gen, 0, 0, 0, 0, -1 / 60, 0, 0, 0, 0, 1]), b); };
  const ters = m => { const a = [...m], r = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; for (let i = 0; i < 4; i++) { let p = i; for (let j = i + 1; j < 4; j++) if (Math.abs(a[j * 4 + i]) > Math.abs(a[p * 4 + i])) p = j; for (let k = 0; k < 4; k++) { [a[i * 4 + k], a[p * 4 + k]] = [a[p * 4 + k], a[i * 4 + k]];[r[i * 4 + k], r[p * 4 + k]] = [r[p * 4 + k], r[i * 4 + k]]; } const d = a[i * 4 + i]; for (let k = 0; k < 4; k++) { a[i * 4 + k] /= d; r[i * 4 + k] /= d; } for (let j = 0; j < 4; j++) if (j !== i) { const q = a[j * 4 + i]; for (let k = 0; k < 4; k++) { a[j * 4 + k] -= q * a[i * 4 + k]; r[j * 4 + k] -= q * r[i * 4 + k]; } } } return new Float32Array(r); };
  let SVP;
  function pisir(kutular) { // gölge haritası ve iki sekmeli ışık hacmi, bir kez
    SVP = gunesVP([HX / 2, 4, HZ / 2], 39, golS.n); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.bindFramebuffer(gl.FRAMEBUFFER, golS.f); gl.viewport(0, 0, golS.n, golS.n); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.useProgram(P.agG.p); gl.uniformMatrix4fv(P.agG.u.uVP, false, SVP); gl.bindVertexArray(ag); gl.drawArrays(gl.TRIANGLES, 0, agN); gl.disable(gl.POLYGON_OFFSET_FILL);
    const d = new Uint8Array(NX * NY * NZ * 4); for (const [x0, y0, z0, x1, y1, z1, r] of kutular) for (let z = Math.max(0, Math.round(z0 * 2)); z < Math.min(NZ, Math.round(z1 * 2)); z++) for (let y = Math.max(0, Math.round(y0 * 2)); y < Math.min(NY, Math.round(y1 * 2)); y++) for (let x = Math.max(0, Math.round(x0 * 2)); x < Math.min(NX, Math.round(x1 * 2)); x++) { const i = (z * NY * NX + y * NX + x) * 4; d[i] = r[0] * 255; d[i + 1] = r[1] * 255; d[i + 2] = r[2] * 255; d[i + 3] = 255; }
    const u3 = (v, fl) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_3D, t); gl.texImage3D(gl.TEXTURE_3D, 0, gl.RGBA8, NX, NY, NZ, 0, gl.RGBA, gl.UNSIGNED_BYTE, v); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, q, fl); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, q, gl.CLAMP_TO_EDGE); return t; };
    gl.activeTexture(gl.TEXTURE0); const dolu = u3(d, gl.NEAREST), v1 = u3(null, gl.LINEAR); vol = u3(null, gl.LINEAR); const p = derle(TAM, PISIR.replace('uY*B.y,u.y*B.z', 'u.y*B.y,uY*B.z')); gl.useProgram(p.p); gl.bindVertexArray(F.bos); gl.disable(gl.DEPTH_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, kb); gl.viewport(0, 0, NX, NY); gl.uniform3fv(p.u.uSun, GUNES); gl.uniformMatrix4fv(p.u.uSVP, false, SVP); gl.uniform1i(p.u.sD, 0); gl.uniform1i(p.u.sE, 1); gl.uniform1i(p.u.sS, 2); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, golS.t);
    for (const [k, h, o] of [[0, v1, dolu], [1, vol, v1]]) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_3D, dolu); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, o); gl.uniform1f(p.u.uIki, k); for (let z = 0; z < NZ; z++) { gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, h, 0, z); gl.uniform1f(p.u.uY, (z + .5) / NZ); gl.drawArrays(gl.TRIANGLES, 0, 3); } }
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, null, 0, 0); gl.deleteTexture(v1);
  }
  function hedef(w, h) {
    if (hed.w === w && hed.h === h) return; for (const t of hed.sil || []) t(); const sil = [], dz = (w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, hdr ? gl.RGBA16F : gl.RGBA8, w, h); for (const q of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, q, gl.LINEAR); for (const q of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, q, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); sil.push(() => { gl.deleteTexture(t); gl.deleteFramebuffer(f); }); return { t, f, w, h }; };
    gl.activeTexture(gl.TEXTURE0); const f = gl.createFramebuffer(), r = gl.createRenderbuffer(), d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, msaa, hdr ? gl.RGBA16F : gl.RGBA8, w, h); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, msaa, gl.DEPTH_COMPONENT24, w, h); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, r); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); sil.push(() => { gl.deleteRenderbuffer(r); gl.deleteRenderbuffer(d); gl.deleteFramebuffer(f); });
    const q = k => [Math.max(1, w / k | 0), Math.max(1, h / k | 0)]; hed = { w, h, f, sil, c: dz(w, h), a: dz(...q(4)), b: dz(...q(4)), d: dz(...q(12)), e: dz(...q(12)) };
  }
  const L = [[], [], []], LE = [[], [], []]; // dünyadaki ve eldeki parçalar
  return {
    GUNES, dog, hazir: false, denet: typeof document === 'undefined', el: false, toz: [], isik: [], get cv() { return cv; }, get kucuk() { return kucuk; },
    hazirla(v, kutular) { if (this.denet || this.hazir) return; kur(); ag = gl.createVertexArray(); gl.bindVertexArray(ag); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); const d = new Float32Array(v); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW); agN = d.length / 12; for (let k = 0; k < 4; k++) { gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, 3, gl.FLOAT, false, 48, k * 12); } pisir(kutular); this.hazir = true; },
    basla() { for (let i = 0; i < 3; i++) { L[i].length = 0; LE[i].length = 0; } this.toz.length = 0; this.isik.length = 0; this.el = false; },
    // s: 0 pahlı kutu, 1 küre, 2 silindir. M yerleşim, ölçü, renk, {e: parıltı, r: pürüz, m: metal}
    par(s, M, x, y, z, renk, o) { const c = dog(renk), l = this.el ? LE[s] : L[s]; l.push(M[0] * x, M[1] * x, M[2] * x, M[3] * y, M[4] * y, M[5] * y, M[6] * z, M[7] * z, M[8] * z, M[9], M[10], M[11], c[0], c[1], c[2], o?.e || 0, o?.r ?? .6, o?.m || 0); },
    // k: {goz, yaw, pit, rol, fy, efy}, w x h piksel; ef: {can, olu, parla}
    ciz(k, w, h, t, ef = {}) {
      if (this.denet || gl.isContextLost()) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } hedef(w, h);
      const R = Mt.r(k.pit, k.yaw, k.rol || 0), sag = [R[0], R[1], R[2]], ust = [R[3], R[4], R[5]], on = [-R[6], -R[7], -R[8]], o = w / h, G = bakis(k.goz, sag, ust, on), VP = carp(pers(k.fy, o, .06, 160), G), EVP = carp(pers(k.efy || .9, o, .02, 12), G); this.VP = VP; this.wh = [w, h];
      const yukle = l => l.map((a, i) => { gl.bindBuffer(gl.ARRAY_BUFFER, sek[i].q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.DYNAMIC_DRAW); return a.length / 18; }), dok = n => n.forEach((m, i) => { if (!m) return; gl.bindVertexArray(sek[i].a); gl.drawElementsInstanced(gl.TRIANGLES, sek[i].n, gl.UNSIGNED_SHORT, 0, m); });
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthRange(0, 1); gl.activeTexture(gl.TEXTURE0); let n = yukle(L); const m = [k.goz[0] + on[0] * 13, 1, k.goz[2] + on[2] * 13], DVP = gunesVP(m, 17, golD.n);
      gl.bindFramebuffer(gl.FRAMEBUFFER, golD.f); gl.viewport(0, 0, golD.n, golD.n); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(P.prG.p); gl.uniformMatrix4fv(P.prG.u.uVP, false, DVP); dok(n);
      gl.bindFramebuffer(gl.FRAMEBUFFER, hed.f); gl.viewport(0, 0, w, h); gl.clear(gl.DEPTH_BUFFER_BIT | gl.COLOR_BUFFER_BIT);
      const bag = (q, tip, d) => { gl.activeTexture(gl.TEXTURE0 + q); gl.bindTexture(tip, d); }; bag(0, gl.TEXTURE_2D_ARRAY, boya); bag(1, gl.TEXTURE_2D_ARRAY, yuz); bag(2, gl.TEXTURE_2D, golS.t); bag(3, gl.TEXTURE_2D, golD.t); bag(4, gl.TEXTURE_3D, vol);
      const IS = this.isik.slice(0, 3); while (IS.length < 3) IS.push([0, -99, 0, .1, 0, 0, 0]); const or = (p, v) => { gl.useProgram(p.p); const u = p.u; gl.uniformMatrix4fv(u.uVP, false, v); gl.uniform3fv(u.uGoz, k.goz); gl.uniform3fv(u.uSun, GUNES); if (!u.sS) return u; gl.uniform1i(u.sS, 2); gl.uniform1i(u.sD, 3); gl.uniform1i(u.sV, 4); gl.uniformMatrix4fv(u.uSVP, false, SVP); gl.uniformMatrix4fv(u.uDVP, false, DVP); gl.uniform1f(u.uKal, kucuk ? 0 : 1); gl.uniform4fv(u.uL, IS.flatMap(i => i.slice(0, 4))); gl.uniform3fv(u.uLC, IS.flatMap(i => i.slice(4, 7))); return u; };
      const eln = LE.some(a => a.length); let u; if (eln) { const e = yukle(LE); gl.depthRange(0, .05); or(P.pr, EVP); dok(e); gl.depthRange(0, 1); yukle(L); }
      u = or(P.ag, VP); gl.uniform1i(u.sB, 0); gl.uniform1i(u.sY, 1); gl.bindVertexArray(ag); gl.drawArrays(gl.TRIANGLES, 0, agN); or(P.pr, VP); dok(n);
      gl.useProgram(P.gok.p); gl.depthRange(1, 1); gl.uniformMatrix4fv(P.gok.u.uTers, false, ters(VP)); gl.uniform3fv(P.gok.u.uGoz, k.goz); gl.uniform3fv(P.gok.u.uSun, GUNES); gl.uniform1f(P.gok.u.uZ, t); gl.bindVertexArray(F.bos); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthRange(0, 1);
      if (this.toz.length) { const z = this.toz; for (const q of z) q.d = (q[0] - k.goz[0]) * on[0] + (q[1] - k.goz[1]) * on[1] + (q[2] - k.goz[2]) * on[2]; z.sort((a, b) => b.d - a.d); gl.useProgram(P.toz.p); gl.uniformMatrix4fv(P.toz.u.uVP, false, VP); gl.uniform3fv(P.toz.u.uGoz, k.goz); gl.uniform3fv(P.toz.u.uSag, sag); gl.uniform3fv(P.toz.u.uUst, ust); gl.bindVertexArray(this.ta); gl.bindBuffer(gl.ARRAY_BUFFER, this.tb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(z.flatMap(q => q.slice(0, 12))), gl.DYNAMIC_DRAW); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, z.length); gl.depthMask(true); gl.disable(gl.BLEND); }
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, hed.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, hed.c.f); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(F.bos);
      const gec = (p, a, b, x, y, e) => { gl.useProgram(p.p); gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.viewport(0, 0, b.w, b.h); bag(0, gl.TEXTURE_2D, a.t); gl.uniform1i(p.u.s0, 0); gl.uniform2f(p.u.uP, x, y); if (p.u.uE) gl.uniform1f(p.u.uE, e); gl.drawArrays(gl.TRIANGLES, 0, 3); }, H = hed; gec(P.kes, H.c, H.a, 2 / w, 2 / h, 1.25); gec(P.bul, H.a, H.b, 1 / H.a.w, 0); gec(P.bul, H.b, H.a, 0, 1 / H.a.h); gec(P.kes, H.a, H.d, 1.5 / H.a.w, 1.5 / H.a.h, 0); gec(P.bul, H.d, H.e, 1 / H.d.w, 0); gec(P.bul, H.e, H.d, 0, 1 / H.d.h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.useProgram(P.ust.p); bag(0, gl.TEXTURE_2D, H.c.t); bag(1, gl.TEXTURE_2D, H.a.t); bag(2, gl.TEXTURE_2D, H.d.t); gl.uniform1i(P.ust.u.s0, 0); gl.uniform1i(P.ust.u.s1, 1); gl.uniform1i(P.ust.u.s2, 2); gl.uniform4f(P.ust.u.uE, ef.can || 0, ef.olu || 0, ef.parla || 0, 0); gl.uniform2f(P.ust.u.uP, t * 37 % 91, t * 53 % 83); gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    ekran(x, y, z) { const m = this.VP; if (!m) return null; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return w > .05 ? [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w * .5 + .5, .5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * .5] : null; }
  };
})();
