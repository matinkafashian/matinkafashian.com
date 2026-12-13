import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{L as t,T as n,b as r,c as i,s as a,u as o,x as s,z as c}from"./react.t9otAuTX.mjs";import{D as l,W as u,o as d,pt as f}from"./framer.BEDX6ue3.mjs";function p(e){let t=(e||``).trim(),n=t.match(/^var\(\s*(--[^,\s)]+)\s*(?:,\s*(.+))?\)$/);if(!n)return t;if(typeof document<`u`&&document.body){let e=getComputedStyle(document.body).getPropertyValue(n[1]).trim();if(e)return e}return(n[2]||``).trim()}function m(e,t){let n=p(e);if(n.startsWith(`#`)){let e=n.slice(1);e.length===3&&(e=e.split(``).map(e=>e+e).join(``));let t=parseInt(e.slice(0,6),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}let r=n.match(/rgba?\(([^)]+)\)/);if(r){let e=r[1].split(`,`).map(e=>parseFloat(e));return[e[0]/255,e[1]/255,e[2]/255]}return t}function h(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(e.deleteShader(r),null)):null}function g(e){let{image:t={src:`/media/8afef29b049c623f.webp`,alt:``},label:n=``,accent:i=`#FF5A1F`,background:l=`#07080A`,colorAtRest:u=!1,effect:d=`subtle`,labelColor:p=`#EDEDF0`,style:g}=e,y=f(),b=d===`off`,x=d===`full`?1:.35,S=s(null),C=s(null),w=s(null);r(()=>{if(y||b||c===void 0)return;let e=S.current,n=C.current;if(!e||!n||!t?.src)return;let r=n.getContext(`webgl`,{antialias:!1,alpha:!1});if(!r)return;let a=h(r,r.VERTEX_SHADER,_),o=h(r,r.FRAGMENT_SHADER,v);if(!a||!o)return;let s=r.createProgram();if(!s||(r.attachShader(s,a),r.attachShader(s,o),r.linkProgram(s),!r.getProgramParameter(s,r.LINK_STATUS)))return;r.useProgram(s);let d=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,d),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW);let f=r.getAttribLocation(s,`aPos`);r.enableVertexAttribArray(f),r.vertexAttribPointer(f,2,r.FLOAT,!1,0,0);let p=e=>r.getUniformLocation(s,e),g={tex:p(`uTex`),res:p(`uRes`),asp:p(`uImgAspect`),time:p(`uTime`),reveal:p(`uReveal`),hover:p(`uHover`),mouse:p(`uMouse`),vel:p(`uVel`),rest:p(`uRest`),accent:p(`uAccent`),bg:p(`uBg`),fx:p(`uFx`)},T=r.createTexture();r.bindTexture(r.TEXTURE_2D,T),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),r.uniform1i(g.tex,0),w.current&&(w.current.style.opacity=`0`);let E=!1,D=!1,O=1.5,k=()=>Q(),A=new Image;A.crossOrigin=`anonymous`,A.onload=()=>{if(!E)try{r.bindTexture(r.TEXTURE_2D,T),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,A),O=A.naturalWidth/A.naturalHeight,D=!0,J(),k(),Q()}catch{}};let j=t.src;A.src=j.includes(`?`)?j:`${j}?scale-down-to=1600`;let M=1,N=1,P=()=>{let t=e.getBoundingClientRect(),r=Math.min(c.devicePixelRatio||1,2);M=Math.max(1,t.width),N=Math.max(1,t.height),n.width=Math.round(M*r),n.height=Math.round(N*r),Q()},ee=m(i,[1,.35,.12]),te=m(l,[.03,.03,.04]),F={x:.5,y:.5,tx:.5,ty:.5},I=0,L=0,R=0,z=0,B=!1,V=0,H=!1,U=!1,W=0,G=performance.now(),ne=G,K=t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width,i=(t.clientY-n.top)/n.height,a=r>=0&&r<=1&&i>=0&&i<=1;a&&(R=Math.min(1,R+Math.hypot(r-F.tx,i-F.ty)*2),F.tx=r,F.ty=i,I===0&&(F.x=r,F.y=i)),I=+!!a,Q()};e.addEventListener(`pointermove`,K),e.addEventListener(`pointerenter`,K);let q=()=>{I=0,Q()};e.addEventListener(`pointerleave`,q);function J(){!D||!U||B||z>0||(B=!0,V=performance.now(),k())}let Y=new IntersectionObserver(e=>{let t=e[0];H=t?.isIntersecting??!1,U=!!t&&H&&(t.intersectionRatio>=.2||t.intersectionRect.height>=c.innerHeight*.2),J(),Q()},{threshold:[0,.05,.15,.25,.35,.5,.75,1]});Y.observe(e);let X=c.matchMedia(`(prefers-reduced-motion: reduce)`).matches,Z=e=>{if(W=0,E)return;let t=Math.min(.05,(e-G)/1e3);if(G=e,B){let t=Math.min(1,(e-V)/(X?1:1400));z=.5-.5*Math.cos(Math.PI*t),t>=1&&(B=!1)}L+=(I-L)*Math.min(1,t*(I?2.6:4)),F.x+=(F.tx-F.x)*Math.min(1,t*10),F.y+=(F.ty-F.y)*Math.min(1,t*10),R*=.02**t,r.viewport(0,0,n.width,n.height),r.uniform2f(g.res,n.width,n.height),r.uniform1f(g.asp,O),r.uniform1f(g.time,(e-ne)/1e3),r.uniform1f(g.reveal,D?z:0),r.uniform1f(g.hover,L),r.uniform2f(g.mouse,F.x,F.y),r.uniform1f(g.vel,X?0:R),r.uniform1f(g.rest,+!!u),r.uniform3fv(g.accent,ee),r.uniform3fv(g.bg,te),r.uniform1f(g.fx,x),r.drawArrays(r.TRIANGLE_STRIP,0,4),n.style.opacity=D?`1`:`0`,(B||Math.abs(L-I)>.002||R>.002||I>0)&&H&&document.visibilityState===`visible`&&(W=requestAnimationFrame(Z))},Q=()=>{!W&&H&&(G=performance.now(),W=requestAnimationFrame(Z))};P();let $=new ResizeObserver(P);return $.observe(e),()=>{E=!0,w.current&&(w.current.style.opacity=`1`),W&&cancelAnimationFrame(W),$.disconnect(),Y.disconnect(),e.removeEventListener(`pointermove`,K),e.removeEventListener(`pointerenter`,K),e.removeEventListener(`pointerleave`,q),r.deleteTexture(T),r.deleteBuffer(d),r.deleteProgram(s),r.deleteShader(a),r.deleteShader(o)}},[y,b,x,t?.src,i,l,u]);let T=e=>({position:`absolute`,width:14,height:14,borderColor:i,borderStyle:`solid`,borderWidth:0,...e});return/*#__PURE__*/ o(`div`,{ref:S,style:{...g,position:`relative`,width:`100%`,height:`100%`,overflow:`hidden`,background:l},children:[/*#__PURE__*/ a(`img`,{ref:w,src:t?.src,srcSet:t?.srcSet,alt:t?.alt??``,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,objectFit:`cover`,filter:u?void 0:`grayscale(1)`,transition:`opacity .3s ease`}}),!y&&!b&&/*#__PURE__*/ a(`canvas`,{ref:C,"aria-hidden":`true`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,opacity:0}}),/*#__PURE__*/ o(`div`,{"aria-hidden":`true`,style:{position:`absolute`,inset:10,pointerEvents:`none`},children:[/*#__PURE__*/ a(`div`,{style:T({left:0,top:0,borderLeftWidth:1,borderTopWidth:1})}),/*#__PURE__*/ a(`div`,{style:T({right:0,top:0,borderRightWidth:1,borderTopWidth:1})}),/*#__PURE__*/ a(`div`,{style:T({left:0,bottom:0,borderLeftWidth:1,borderBottomWidth:1})}),/*#__PURE__*/ a(`div`,{style:T({right:0,bottom:0,borderRightWidth:1,borderBottomWidth:1})}),n?/*#__PURE__*/ a(`span`,{style:{position:`absolute`,left:24,top:0,padding:`5px 8px 4px`,lineHeight:1,background:`color-mix(in srgb, ${l} 82%, transparent)`,backdropFilter:`blur(6px)`,WebkitBackdropFilter:`blur(6px)`,fontFamily:`'JetBrains Mono', ui-monospace, monospace`,fontSize:11,letterSpacing:`0.14em`,textTransform:`uppercase`,color:p},children:n}):null]})]})}var _,v;function y(){return(y=e((()=>{t(),i(),u(),n(),_=`
attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }
`,v=`
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uImgAspect;
uniform float uTime;
uniform float uReveal;
uniform float uHover;
uniform vec2 uMouse;
uniform float uVel;
uniform float uRest;
uniform vec3 uAccent;
uniform vec3 uBg;
uniform float uFx;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
    float boxAsp = uRes.x / uRes.y;
    vec2 s = vec2(1.0);
    if (uImgAspect > boxAsp) s.x = boxAsp / uImgAspect; else s.y = uImgAspect / boxAsp;
    vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
    vec2 toward = (uMouse - 0.5) * 0.03 * uHover;
    vec2 tuv = (uv - 0.5) * s * (1.0 - 0.05 * uHover) + 0.5 + toward;

    // scan reveal from the top
    float edgeY = uReveal * 1.12 - 0.06;
    float band = floor(gl_FragCoord.y / 5.0);
    float jit = (hash(vec2(band, floor(uTime * 18.0))) - 0.5) * exp(-abs(uv.y - edgeY) * 40.0) * 0.06;
    float split = (0.003 + uVel * 0.02) * uFx + exp(-abs(uv.y - edgeY) * 30.0) * 0.012;
    vec2 g = tuv + vec2(jit, 0.0);
    vec3 col = vec3(texture2D(uTex, g + vec2(split, 0.0)).r, texture2D(uTex, g).g, texture2D(uTex, g - vec2(split, 0.0)).b);

    // monochrome at rest, colour blooms from the pointer
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 mono = vec3(lum) * vec3(0.92, 0.96, 1.04);
    vec2 d = (uv - uMouse) * vec2(boxAsp, 1.0);
    float r = uHover * 1.6 * max(boxAsp, 1.0);
    float bloom = 1.0 - smoothstep(r - 0.25, r, length(d));
    float colorAmt = clamp(max(bloom * uHover, uRest), 0.0, 1.0);
    col = mix(mono * mix(1.0, 0.92, uFx), col, colorAmt);
    // hot ring at the edge of the bloom
    float ring = (smoothstep(r - 0.06, r - 0.02, length(d)) - smoothstep(r - 0.02, r, length(d))) * uHover * (1.0 - smoothstep(0.85, 1.0, uHover));
    col += uAccent * ring * 0.8;

    // scanlines and grain
    col *= mix(1.0, 0.93 + 0.07 * sin(gl_FragCoord.y * 1.6), uFx);
    col += (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.04 * uFx;

    // unrevealed area: dark grid; seam: accent line
    float shown = step(uv.y, edgeY);
    vec2 grid = abs(fract(gl_FragCoord.xy / 24.0) - 0.5);
    float gl = 1.0 - smoothstep(0.46, 0.5, max(grid.x, grid.y));
    vec3 hidden = uBg + uAccent * gl * 0.08;
    col = mix(hidden, col, shown);
    float seam = exp(-abs(uv.y - edgeY) * 220.0) * step(0.001, uReveal) * step(uReveal, 0.999);
    col += uAccent * seam * 1.2;

    // vignette
    vec2 q = vUv - 0.5;
    col *= 1.0 - dot(q, q) * 0.5 * mix(0.3, 1.0, uFx);
    gl_FragColor = vec4(col, 1.0);
}
`,g.displayName=`Holo Image`,l(g,{image:{type:d.ResponsiveImage,title:`Image`},label:{type:d.String,title:`Label`,defaultValue:``},colorAtRest:{type:d.Boolean,title:`Colour at Rest`,defaultValue:!1},effect:{type:d.Enum,title:`Effect`,options:[`subtle`,`full`,`off`],optionTitles:[`Subtle`,`Full`,`Off`],defaultValue:`subtle`,displaySegmentedControl:!0},accent:{type:d.Color,title:`Accent`,defaultValue:`#FF5A1F`},background:{type:d.Color,title:`Fill`,defaultValue:`#07080A`},labelColor:{type:d.Color,title:`Label`,defaultValue:`#EDEDF0`,hidden:e=>!e.label}})})))()}export{y as n,g as t};
//# sourceMappingURL=HoloImage.CVi441Eq.mjs.map