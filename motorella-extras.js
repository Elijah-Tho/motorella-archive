/*! Motorella: the things a visitor can switch on in Preferences (the seal, the tape, the side label, the lining).
 *  Loaded by motorella-v2.js when one of them is chosen, and not before. (site-1.6.67) */
(function () {
'use strict';
if (window.MotorellaExtras) return;
var CSS=".mx-loose{position:fixed;left:0;top:0;z-index:990;pointer-events:none}.mx-plw{position:absolute;left:0;top:0;pointer-events:none}.mx-plw canvas{display:block;max-width:none}.mx-plh{position:absolute;inset:-5px;pointer-events:auto;cursor:grab;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}.mx-plh.gr{cursor:grabbing}.mx-seal{position:absolute;z-index:3;width:146px;height:78px;margin:-39px 0 0 -73px;transition:opacity .35s ease}.mx-tape{position:absolute;z-index:3;width:312px;height:38px}.mx-label{position:fixed;z-index:45;left:0;top:50%;transform:translateY(-50%);margin:0;padding:0;border:0;background:none;line-height:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .35s ease}.mx-label canvas{display:block;pointer-events:none}.mx-label.is-away{opacity:0;pointer-events:none}.mx-lin{position:relative;z-index:1;width:100%;overflow:hidden;overflow:clip;clip-path:inset(0);background:none}.mx-lin.is-tall{position:absolute;left:0;right:0;top:100%}.mx-cl{position:absolute;left:0;right:0;top:2px;bottom:0;overflow:hidden;overflow:clip;clip-path:inset(0)}.mx-lin canvas{position:fixed;left:0;bottom:0;width:100%;display:block}.mx-hem{position:absolute;left:0;top:-1px;overflow:visible;pointer-events:none}";
/* ---------------- a small stage for each piece: it wakes when something moves and sleeps when nothing does */
function STAGE(){
 var ac=new AbortController(),tm=[],rf=0,last=0,loops=[],still=0,ros=[],s={root:document.body,dead:false};
 function step(t){rf=0;if(s.dead||document.hidden)return;var dt=Math.max(1,Math.min(64,t-(last||t-16)));last=t;var busy=false;loops.slice().forEach(function(f){if(f(dt,t)!==false)busy=true});still=busy?0:still+1;if(still<24)rf=requestAnimationFrame(step);else last=0}
 s.wake=function(){still=0;if(!rf&&!s.dead&&!document.hidden){last=0;rf=requestAnimationFrame(step)}};
 s.on=function(t,n,f,o){t.addEventListener(n,function(e){f(e);s.wake()},Object.assign({signal:ac.signal},o||{}))};
 s.later=function(f,ms){var t=setTimeout(function(){if(!s.dead)f()},ms);tm.push(t);return t};
 s.loop=function(f){loops.push(f);s.wake();return f};
 s.size=function(){return {w:document.documentElement.clientWidth||window.innerWidth,h:window.innerHeight}};
 s.resize=function(f){s.on(window,'resize',function(){f(s.size())});f(s.size())};
 s.rect=function(n){var r=n.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height}};
 s.watch=function(n,f){if('ResizeObserver' in window){var o=new ResizeObserver(function(){if(!s.dead){f();s.wake()}});o.observe(n);ros.push(o)}};
 s.kills=[];s.kill=function(){if(s.dead)return;s.dead=true;ac.abort();tm.forEach(clearTimeout);cancelAnimationFrame(rf);ros.forEach(function(o){o.disconnect()});s.kills.forEach(function(f){f()})};
 document.addEventListener('visibilitychange',s.wake,{signal:ac.signal});return s}
var NS='http://www.w3.org/2000/svg';
function el(t,c,p,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
function sv(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function follow(a,b,dt,ms){return b+(a-b)*Math.exp(-dt/ms)}
function GX(s,cv,o){
 var g=cv.getContext('webgl2',Object.assign({alpha:false,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance'},o||{}));if(!g)return null;
 var G={g:g,d:1,left:0,cb:null};s.gl=g;
 function sh(t,x){var q=g.createShader(t);g.shaderSource(q,'#version 300 es\nprecision highp float;precision highp int;\n'+x);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(q));return q}
 G.prog=function(vs,fs){var p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,vs));g.attachShader(p,sh(g.FRAGMENT_SHADER,fs));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))console.error(g.getProgramInfoLog(p));var U={};
  return {p:p,use:function(){g.useProgram(p);return this},at:function(n){return g.getAttribLocation(p,n)},set:function(u){for(var n in u){var x=u[n],q=n in U?U[n]:(U[n]=g.getUniformLocation(p,n));if(q==null)continue;if(typeof x==='number')g.uniform1f(q,x);else if(x.i!=null)g.uniform1i(q,x.i);else if(x.a)g['uniform'+x.n+'fv'](q,x.a);else if(x.length===2)g.uniform2fv(q,x);else if(x.length===3)g.uniform3fv(q,x);else g.uniform4fv(q,x)}return this}}};
 G.buf=function(data,dyn){var b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);if(data)g.bufferData(g.ARRAY_BUFFER,data,dyn?g.DYNAMIC_DRAW:g.STATIC_DRAW);return b};
 G.tri=G.buf(new Float32Array([-1,-1,3,-1,-1,3]));
 G.quad=function(P){g.bindBuffer(g.ARRAY_BUFFER,G.tri);var l=P.at('p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLES,0,3)};
 function up(t,m){g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(function(w){g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE)});var x=g.getExtension('EXT_texture_filter_anisotropic');if(x)g.texParameterf(g.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)}
 G.tex=function(u){var t=g.createTexture();if(typeof u!=='string'){up(t,u);return t}G.left++;var m=new Image();m.onload=function(){if(s.dead)return;up(t,m);if(!--G.left&&G.cb)G.cb()};m.src=u;t.im=m;return t};
 G.bind=function(l){l.forEach(function(t,i){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)})};
 /* a picture to draw into, and a copy of it with soft levels */
 G.target=function(mip){var t=g.createTexture(),f=g.createFramebuffer(),o={t:t,f:f,size:function(w,h){o.w=w;o.h=h;g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.bindFramebuffer(g.FRAMEBUFFER,null)}};return o};
 G.copy=function(a,b){g.bindFramebuffer(g.READ_FRAMEBUFFER,a.f);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,b?b.f:null);g.blitFramebuffer(0,0,a.w,a.h,0,0,b?b.w:cv.width,b?b.h:cv.height,g.COLOR_BUFFER_BIT,g.LINEAR);if(b&&b.m!==false){g.activeTexture(g.TEXTURE0+7);g.bindTexture(g.TEXTURE_2D,b.t);g.generateMipmap(g.TEXTURE_2D)}g.bindFramebuffer(g.FRAMEBUFFER,a.f)};
 G.size=function(w,h,mx){var d=G.d=Math.min(mx||1.5,window.devicePixelRatio||1);cv.width=Math.round(w*d);cv.height=Math.round(h*d);g.viewport(0,0,cv.width,cv.height)};
 var k=s.kill;s.kill=function(){k();var x=g.getExtension('WEBGL_lose_context');x&&x.loseContext()};
 return G}
var NOISE='float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\n';
var FULL='in vec2 p;out vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
var MK=window.MotorellaMarks||{},SWP=MK.arc,SWW=1169.08,SWH=.36576,NWP=MK.word,NWW=3889,NWH=.2345,SWPATH=null,NWPATH=null;
function drawMark(g,x,y,w,line){SWPATH=SWPATH||new Path2D(SWP);g.save();g.translate(x,y);g.scale(w/SWW,w/SWW);if(line){g.lineWidth=line*SWW/w;g.stroke(SWPATH)}else g.fill(SWPATH);g.restore()}
function drawWord(g,x,y,w){NWPATH=NWPATH||new Path2D(NWP);g.save();g.translate(x,y);g.scale(w/NWW,w/NWW);g.translate(-55,-55);g.fill(NWPATH);g.restore()}
function rrect(w,h,r){return function(g){g.beginPath();g.roundRect(0,0,w,h,r)}}
function paper(g,W,H,c){g.fillStyle=c;g.fillRect(0,0,W,H);var a=g.createLinearGradient(0,0,W,H*1.3);a.addColorStop(0,'rgba(255,255,255,.42)');a.addColorStop(.38,'rgba(255,255,255,.10)');a.addColorStop(.62,'rgba(255,255,255,.26)');a.addColorStop(1,'rgba(0,0,0,.05)');g.fillStyle=a;g.fillRect(0,0,W,H)}
function LOOSE(s){if(s.loose)return s.loose;var cv=el('canvas','mx-loose',s.root),g=cv.getContext('2d'),D=Math.min(2,window.devicePixelRatio||1),F=[],U=[],z={w:1,h:1},was=1;
 s.resize(function(q){z=q;cv.width=Math.round(z.w*D);cv.height=Math.round(z.h*D);cv.style.width=z.w+'px';cv.style.height=z.h+'px'});
 /* a piece of paper let go of: it keeps a little of the pull, drops, sways and turns as it goes, and fades on the way down */
 function drop(f,dt){f.t+=dt;var h=dt/1000,t=f.t/1000,r=1-Math.exp(-t/.28);f.vy+=(1500-f.vy*4.2)*h;f.vx-=f.vx*Math.min(1,h/.10);f.x+=f.vx*h;f.y+=f.vy*h;var a=clamp((f.t-90)/1010,0,1);a=1-a*a*(3-2*a);if(a<=.003)return false;
  var w=f.w,sw=Math.sin(w*t+f.p)-Math.sin(f.p),th=(.20*(Math.sin(w*t+f.p+1)-Math.sin(f.p+1))+f.s*.42*t)*r,tu=.95*Math.sin(w*.72*t)*r;
  g.setTransform(D,0,0,D,0,0);g.translate(f.c.x+f.x+15*sw*r,f.c.y+f.y);g.rotate(th+f.ax);g.scale(1,Math.cos(tu));g.rotate(-f.ax);g.translate(-f.c.x,-f.c.y);var m=f.m;g.transform(m.a,m.b,m.c,m.d,m.e,m.f);g.globalAlpha=a;f.draw(g,1-clamp(f.t/260,0,1),Math.abs(Math.sin(tu))*.13);g.globalAlpha=1;return true}
 s.later(function(){s.loop(function(dt){var on=F.length;U.forEach(function(u){if(u.on())on++});if(!on&&!was)return false;cv.style.display=on?'':'none';g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);was=on;if(!on)return false;U.forEach(function(u){if(!u.on())return;var m=u.at();g.setTransform(D*m.a,D*m.b,D*m.c,D*m.d,D*m.e,D*m.f);u.draw(g)});F=F.filter(function(f){return drop(f,dt)})})},0);
 s.kills.push(function(){cv.remove()});return s.loose={add:function(u){U.push(u)},fall:function(f){f.t=0;f.x=f.y=0;F.push(f);s.wake()},n:function(){return F.length}}}
function PEEL(s,host,o){
 var W=o.w,H=o.h,R=(o.rot||0)*Math.PI/180,pd=8,D=Math.min(3,Math.max(2,window.devicePixelRatio||1)),wp=el('div','mx-plw '+(o.cls||''),host),cv=el('canvas','',wp),ht=el('div','mx-plh',o.hit||wp),x=cv.getContext('2d'),LS=LOOSE(s),
  T={},st='on',q={x:0,y:0},to={x:0,y:0},go=null,cx=1,cy=1,sm=null,hov=0,up=0,ps=0,k=1,dirty=2,mv=0,qv={x:0,y:0},API;
 wp.style.width=W+'px';wp.style.height=H+'px';if(o.rot)wp.style.transform='rotate('+o.rot+'deg)';cv.width=Math.round((W+pd*2)*D);cv.height=Math.round((H+pd*2)*D);cv.style.cssText='position:absolute;left:'+-pd+'px;top:'+-pd+'px;width:'+(W+pd*2)+'px;height:'+(H+pd*2)+'px';
 function sheet(f){if(!f)return null;var c=document.createElement('canvas');c.width=Math.round(W*D*1.5);c.height=Math.round(H*D*1.5);var g=c.getContext('2d');g.scale(D*1.5,D*1.5);g.save();o.shape(g);g.clip();f(g);g.restore();return c}
 function make(){T={f:sheet(o.front),b:sheet(o.back),u:sheet(o.under)};dirty=2}
 function side(g,M,n,s1){var a=2400;g.beginPath();g.moveTo(M.x-n.y*a,M.y+n.x*a);g.lineTo(M.x+n.y*a,M.y-n.x*a);g.lineTo(M.x+n.y*a+n.x*a*s1,M.y-n.x*a+n.y*a*s1);g.lineTo(M.x-n.y*a+n.x*a*s1,M.y+n.x*a+n.y*a*s1);g.closePath()}
 function fold(){var L=Math.hypot(q.x,q.y)||1e-6,n={x:q.x/L,y:q.y/L};return {L:L,n:n,M:{x:cx*W+q.x/2,y:cy*H+q.y/2}}}
 /* how far a corner has to go, pulled this way, before all of it is off */
 function full(n){var m=0;[[0,0],[W,0],[0,H],[W,H]].forEach(function(c){m=Math.max(m,(c[0]-cx*W)*n.x+(c[1]-cy*H)*n.y)});return m*2+1}
 function mir(F){var n=F.n,d=F.M.x*n.x+F.M.y*n.y;return [1-2*n.x*n.x,-2*n.x*n.y,-2*n.x*n.y,1-2*n.y*n.y,2*d*n.x,2*d*n.y]}
 /* the part that is off, turned over along the fold */
 function flap(g,F,b,v,dk){var n=F.n,M=F.M,al=g.globalAlpha;g.save();side(g,M,n,-1);g.clip();g.drawImage(b,0,0,W,H);if(v>0||dk){o.shape(g);g.clip()}if(v>0){g.globalAlpha=al*v;var r=Math.min(46,Math.max(10,F.L*.6)),a=g.createLinearGradient(M.x,M.y,M.x-n.x*r,M.y-n.y*r);a.addColorStop(0,'rgba(0,0,0,.26)');a.addColorStop(.10,'rgba(0,0,0,.05)');a.addColorStop(.26,'rgba(255,255,255,'+(o.shine==null?.62:o.shine)+')');a.addColorStop(.55,'rgba(255,255,255,.12)');a.addColorStop(1,'rgba(0,0,0,.05)');g.fillStyle=a;g.fillRect(-W*2,-H*2,W*5,H*5);g.globalAlpha=al}if(dk){g.fillStyle='rgba(0,0,0,'+dk+')';g.fillRect(-W,-H,W*3,H*3)}g.restore()}
 /* where the sheet lies on the page just now, however it has been turned, scaled or scrolled */
 function at(){var r=s.rect(wp),z=r.w/(W*Math.abs(Math.cos(R))+H*Math.abs(Math.sin(R)))||1;return new DOMMatrix().translateSelf(r.x+r.w/2,r.y+r.h/2).rotateSelf(o.rot||0).scaleSelf(z,z).translateSelf(-W/2,-H/2)}
 LS.add({on:function(){return up&&st!=='off'},at:at,draw:function(g){var F=fold();if(F.L<.5)return;var m=mir(F);g.transform(m[0],m[1],m[2],m[3],m[4],m[5]);flap(g,F,T.b,1,0)}});
 function draw(){var g=x;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.setTransform(D,0,0,D,pd*D,pd*D);
  if(st==='off'){if(T.u)g.drawImage(T.u,0,0,W,H);return}
  if(ps>0){g.globalAlpha=1-ps}
  var F=fold(),n=F.n,M=F.M,a;if(F.L<.5){g.drawImage(T.f,0,0,W,H);g.globalAlpha=1;return}
  if(T.u){g.save();side(g,M,n,-1);g.clip();g.globalAlpha*=o.solid?1:clamp((F.L-14)/40,0,1);g.drawImage(T.u,0,0,W,H);if(o.solid){a=g.createLinearGradient(M.x,M.y,M.x-n.x*40,M.y-n.y*40);a.addColorStop(0,'rgba(0,0,0,.20)');a.addColorStop(1,'rgba(0,0,0,0)');o.shape(g);g.fillStyle=a;g.fill()}g.restore()}
  g.save();side(g,M,n,1);g.clip();g.drawImage(T.f,0,0,W,H);a=g.createLinearGradient(M.x,M.y,M.x+n.x*26,M.y+n.y*26);var e=clamp(F.L/30,0,1);a.addColorStop(0,'rgba(0,0,0,'+.30*e+')');a.addColorStop(.45,'rgba(0,0,0,'+.10*e+')');a.addColorStop(1,'rgba(0,0,0,0)');o.shape(g);g.clip();g.fillStyle=a;g.fillRect(-W,-H,W*3,H*3);g.restore();
  if(!up){var m=mir(F);g.save();g.transform(m[0],m[1],m[2],m[3],m[4],m[5]);flap(g,F,T.b,1,0);g.restore()}g.globalAlpha=1}
 /* all of it is off: what was in the hand falls, and this spot is free again */
 function loose(){var F=fold(),m=at(),z=Math.hypot(m.a,m.b),b=T.b,c,v;m.multiplySelf(new DOMMatrix(mir(F)));c=new DOMPoint(W/2,H/2).matrixTransform(m);v={x:qv.x*z,y:qv.y*z};var a=Math.cos(R),t=Math.sin(R),vx=v.x*a-v.y*t,vy=v.x*t+v.y*a,l=Math.hypot(vx,vy),e=l>900?900/l:1;
  LS.fall({m:m,c:{x:c.x,y:c.y},vx:vx*e,vy:clamp(vy*e,-520,300),p:Math.random()*1.2-.6,w:4.6+Math.random(),s:vx<0?-1:1,ax:Math.atan2(m.b,m.a),draw:function(g,v,dk){flap(g,F,b,v,dk)}});
  st='off';up=0;go=null;q={x:0,y:0};dirty=2;ht.classList.remove('gr');if(o.once){ht.style.display='none'}o.off&&o.off(API)}
 /* where the pointer is on the sticker, whichever way it is turned */
 function loc(e){var r=(o.hit?ht:wp).getBoundingClientRect(),a=(e.clientX-r.left-r.width/2)/k,b=(e.clientY-r.top-r.height/2)/k,c=Math.cos(-R),t=Math.sin(-R);return {x:a*c-b*t+W/2,y:a*t+b*c+H/2}}
 function inw(){return o.long?{x:cx?-1:1,y:0}:(function(){var a=cx?-W:W,b=cy?-H:H,l=Math.hypot(a,b);return {x:a/l,y:b/l}})()}
 /* pulling any way peels it: a pull away from the sheet counts as the same pull back over it */
 function aim(dx,dy){var i=inw(),d=dx*i.x+dy*i.y;if(d<0){dx-=2*d*i.x;dy-=2*d*i.y}if(o.long)dy=clamp(dy,-Math.abs(dx)*.34,Math.abs(dx)*.34);else{var a=dx*(cx?-1:1),b=dy*(cy?-1:1),m=Math.hypot(dx,dy);if(a<m*.12)dx=(cx?-1:1)*m*.12;if(b<m*.08)dy=(cy?-1:1)*m*.08}return {x:dx,y:dy}}
 function pick(p){var a=p.x>W/2?1:0,b=o.long?1:p.y>H/2?1:0;if(o.top)b=1;if(a!==cx||b!==cy){cx=a;cy=b;q={x:0,y:0}}}
 /* the rest of the way by itself: slowly at first, where it still holds, then quicker as it lets go */
 function peel(){if(st==='off'||st==='go')return;var L=Math.hypot(q.x,q.y),i=inw(),n=i;if(o.long)n={x:i.x*.985,y:-.172};if(L>30)n={x:q.x/L,y:q.y/L};var l=full(n);if(L>=l){loose();return}st='go';up=1;go={t:0,T:(o.long?640:300+l*.62)*(1-.55*L/l),a:{x:q.x,y:q.y},b:{x:n.x*l,y:n.y*l}}}
 function seal(){st='on';cx=cy=1;q={x:0,y:0};to={x:0,y:0};up=0;ps=1;dirty=2;ht.style.display='';o.on&&o.on()}
 s.on(ht,'pointerdown',function(e){if(e.button)return;e.stopPropagation();e.preventDefault();if(st==='off'){if(!o.once)seal();return}if(st==='go')return;var p=loc(e);pick(p);sm={x:p.x,y:p.y,ox:q.x,oy:q.y,id:e.pointerId};mv=0;to={x:q.x,y:q.y};st='drag';up=1;dirty=2;ht.classList.add('gr')});
 s.on(window,'pointermove',function(e){if(st!=='drag'||e.pointerId!==sm.id)return;var p=loc(e),dx=p.x-sm.x,dy=p.y-sm.y;mv=Math.max(mv,Math.hypot(dx,dy));if(mv<3)return;var a=aim(dx,dy);to={x:a.x+sm.ox*.6,y:a.y+sm.oy*.6}});
 function rel(e){if(st!=='drag'||e.pointerId!==sm.id)return;ht.classList.remove('gr');if(mv<5&&o.right&&!cx){cx=1;q={x:0,y:0}}if(mv<5||Math.hypot(q.x/W,o.long?0:q.y/H)>(o.long?.7:.62))peel();else st='on'}s.on(window,'pointerup',rel);s.on(window,'pointercancel',function(e){if(st==='drag'&&e.pointerId===sm.id){st='on';ht.classList.remove('gr')}});
 s.on(ht,'pointerenter',function(){hov=1});s.on(ht,'pointerleave',function(){hov=0});s.on(ht,'click',function(e){e.stopPropagation()});
 var rs=o.rest||{x:7,y:5};
 s.loop(function(dt){if(st==='off'){if(dirty){dirty--;draw();return}return false}var a=q.x,b=q.y,p0=ps;if(ps>0)ps=Math.max(0,ps-dt/220);
  if(st==='go'){go.t+=dt;var u=clamp(go.t/go.T,0,1),v=2.1*u*u-1.1*u*u*u;q.x=go.a.x+(go.b.x-go.a.x)*v;q.y=go.a.y+(go.b.y-go.a.y)*v}
  else{var i=inw(),sx=i.x<0?-1:1,sy=i.y<0?-1:1,h=hov&&st==='on'?3.2:1,t=st==='on'?{x:rs.x*h*sx,y:(o.long?0:rs.y*h*sy)}:to,ms=st==='drag'?30:95;if(st==='on'&&ps>0)t={x:0,y:0};q.x=follow(q.x,t.x,dt,ms);q.y=follow(q.y,t.y,dt,ms);if(st==='on'&&up&&Math.hypot(q.x-t.x,q.y-t.y)<1.5){up=0;dirty=2}}
  qv.x=follow(qv.x,(q.x-a)/dt*1000,dt,30);qv.y=follow(qv.y,(q.y-b)/dt*1000,dt,30);
  if(st==='go'&&go.t>=go.T){loose();if(dirty)draw();return}
  if(Math.abs(q.x-a)+Math.abs(q.y-b)>.008||p0||dirty){if(dirty)dirty--;draw()}else if(st==='on')return false});
 make();return API={wrap:wp,hit:ht,make:make,peel:peel,seal:seal,again:function(){st='on';cx=cy=1;q={x:0,y:0};to={x:0,y:0};up=0;ps=0;make()},size:function(z){k=z},state:function(){return st},q:function(){return q}}}

/* ---------------- the seal on the product's last photo. f: the photo's box, the turning piece or a plain photo */
function SEAL(f,o){
 var s=STAGE(),W=146,H=78,col=o.color,no='0'+(100+Math.floor(Math.random()*899)),pl=el('div','mx-seal',f),k=1,px=.55,py=.66,sq=null,A,turnT=0;
 var C={white:['#f6f6f4','#1b1c1f','rgba(27,28,31,.13)','#d6d7db'],blue:['#1c3eec','#ffffff','rgba(255,255,255,.20)','#c3c8dc'],frosted:['rgba(246,247,249,.62)','#1b1c1f','rgba(27,28,31,.10)','rgba(226,227,231,.80)']};
 A=PEEL(s,pl,{w:W,h:H,rot:-7,once:true,shape:rrect(W,H,7),front:function(g){var c=C[col];g.fillStyle=c[0];g.fillRect(0,0,W,H);/* the fine lines of a banknote, made of the mark's own curve */g.strokeStyle=c[2];for(var i=-10;i<16;i++)drawMark(g,-26+i*7.5,-16+i*4.6+(i%2)*2,150,.55);g.fillStyle=c[1];drawMark(g,14,15,66);drawWord(g,14,47,66);g.font='400 8px Arial,Helvetica,sans-serif';g.textAlign='right';g.fillText('No. '+no,W-13,21);g.textAlign='left'},
  back:function(g){paper(g,W,H,C[col][3])},off:function(){o.gone&&o.gone()}});
 /* where it goes: on the cloth, a little right of the middle and low, found from the piece's own outline when that is known */
 function place(){if(s.dead)return;var im=f.querySelector('img');if(!sq&&im){var w=im.offsetWidth,h=im.offsetHeight,z=Math.min(w,h);if(!z)return;sq={cx:im.offsetLeft+w/2,cy:im.offsetTop+h/2,s:z}}if(!sq)return;var L=f.__lines;if(L){var n=L.length/4,i=Math.round(py*(n-1))*4;if(L[i+3]>L[i+2])px=L[i+2]+(L[i+3]-L[i+2])*.60}k=Math.max(.6,Math.min(1.2,sq.s/620));A.size(k);pl.style.left=sq.cx+(px-.5)*sq.s+'px';pl.style.top=sq.cy+(py-.5)*sq.s+'px';lie()}
 /* the piece turns over and the seal goes with it, being on its front */
 function lie(){var c=Math.cos(turnT),n=Math.sin(turnT),x0=(px-.5)*2,d=.15,h=sq?sq.s/2:300;if(Math.abs(n)<.0008&&c>0){pl.style.transform='scale('+k+')';pl.style.visibility='';pl.style.pointerEvents='';return}var x=x0*c+d*n,z=-x0*n+d*c,y=(py-.5)*2,e=3.25/(3.4-z);pl.style.visibility=c>.04?'':'hidden';pl.style.pointerEvents='none';pl.style.transform='translate('+((x*e-x0)*h).toFixed(2)+'px,'+((y*e-y)*h).toFixed(2)+'px) perspective('+(3.4*h).toFixed(0)+'px) rotateY('+turnT.toFixed(4)+'rad) scale('+(k*e).toFixed(4)+')'}
 if(o.turned){f.__placed=function(q){sq=q;place()};f.__turned=function(a){var t=Math.max(0,Math.min(.999,py*.72+Math.abs(px-.5)*2*.34))*(a.length-1),i=Math.floor(t);turnT=a[i]+(a[Math.min(a.length-1,i+1)]-a[i])*(t-i);turnT=Math.atan2(Math.sin(turnT),Math.cos(turnT));if(Math.abs(turnT)<.002)turnT=0;lie()};if(f.__at)f.__placed(f.__at)}
 else{var im=f.querySelector('img');if(im){s.watch(im,function(){sq=null;place()});if(!im.complete)im.addEventListener('load',function(){sq=null;place()},{once:true})}}
 s.resize(function(){if(!o.turned)sq=null;place()});s.kills.push(function(){pl.remove();f.__placed=f.__turned=null});
 pl.style.opacity=0;requestAnimationFrame(function(){requestAnimationFrame(function(){pl.style.opacity=''})});
 return {set:function(c){col=c;A.make();s.wake()},peel:function(){A.peel();s.wake()},state:A.state,kill:function(){if(s.loose&&s.loose.n()){pl.style.display='none';setTimeout(s.kill,1600)}else s.kill()}}}

/* ---------------- tape over what is sold out */
var SEEN={};
function TAPE(card,im,i,o){
 var s=STAGE(),H=38,W=312,p=el('div','mx-tape',card),rot=[-13,9,-7,12][i%4],ty=[.47,.60,.53,.44][i%4],C=['rgba(205,207,212,.90)','#1b1c1f','rgba(222,223,227,.96)'];
 function gloss(g,v){var a=g.createLinearGradient(0,0,0,H);a.addColorStop(0,'rgba(255,255,255,.05)');a.addColorStop(.20,'rgba(255,255,255,'+v+')');a.addColorStop(.34,'rgba(255,255,255,.03)');a.addColorStop(.8,'rgba(0,0,0,.03)');a.addColorStop(1,'rgba(0,0,0,.13)');g.fillStyle=a;g.fillRect(0,0,W,H);/* it never goes on flat: a few creases and bubbles */g.lineWidth=.8;[[.13,.2],[.41,-.16],[.67,.24],[.88,-.12]].forEach(function(z){g.strokeStyle='rgba(255,255,255,'+(v*.9)+')';g.beginPath();g.moveTo(W*z[0],0);g.quadraticCurveTo(W*z[0]+H*z[1]*1.4,H*.5,W*z[0]+H*z[1]*2,H);g.stroke();g.strokeStyle='rgba(0,0,0,.07)';g.beginPath();g.moveTo(W*z[0]+1.3,0);g.quadraticCurveTo(W*z[0]+1.3+H*z[1]*1.4,H*.5,W*z[0]+1.3+H*z[1]*2,H);g.stroke()})}
 var A=PEEL(s,p,{w:W,h:H,rot:rot,long:true,once:true,rest:{x:9,y:0},shine:.4,shape:function(g){var t=3.45,i;g.beginPath();g.moveTo(0,0);g.lineTo(W-3,0);for(i=0;i<11;i++){g.lineTo(W-(i%2?3:0),(i+.5)*t)}g.lineTo(W-3,H);g.lineTo(3,H);for(i=10;i>=0;i--)g.lineTo(i%2?3:0,(i+.5)*t);g.closePath()},
  front:function(g){g.fillStyle=C[0];g.fillRect(0,0,W,H);g.fillStyle=C[1];for(var i=-1;i<4;i++){var a=i*108+34;drawMark(g,a,11.5,40);drawWord(g,a+48,14,44)}gloss(g,.34)},
  back:function(g){g.fillStyle=C[2];g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.fillStyle=C[1];for(var i=-1;i<4;i++){var a=i*108+34;drawMark(g,a,11.5,40);drawWord(g,a+48,14,44)}g.restore();gloss(g,.2)},off:function(){p.style.pointerEvents='none';o.off&&o.off()}});
 A.hit.style.touchAction='pan-y';
 function place(){var w=im.offsetWidth,h=im.offsetHeight;if(!w)return;var z=Math.min(w,h),k=Math.min(1.1,z*1.0/312);A.size(k);p.style.left=im.offsetLeft+w/2+'px';p.style.top=im.offsetTop+h/2+(ty-.5)*z+'px';p.style.transform='translate(-50%,-50%) scale('+k+')';o.at&&o.at(im.offsetLeft+w/2,im.offsetTop+h/2+(ty-.5)*z)}
 /* across the middle of the piece itself, wherever it stands in its picture (shoes stand low) */
 var u=im.currentSrc||im.src;if(SEEN[u])set(SEEN[u]);else fetch(u,{mode:'cors'}).then(function(r){return r.blob()}).then(function(b){return createImageBitmap(b)}).then(function(m){var n=48,c=document.createElement('canvas');c.width=c.height=n;var x=c.getContext('2d',{willReadFrequently:true}),z=Math.max(m.width,m.height),w=m.width/z*n,h=m.height/z*n;x.drawImage(m,(n-w)/2,(n-h)/2,w,h);var d=x.getImageData(0,0,n,n).data,t=-1,e=-1;for(var j=0;j<n;j++){var q=0;for(var i2=0;i2<n;i2++)if(d[(j*n+i2)*4+3]>120)q++;if(q>2){if(t<0)t=j;e=j}}if(t>=0&&e-t<n*.93){SEEN[u]=(t+e+1)/2/n;if(!s.dead)set(SEEN[u])}}).catch(function(){});
 function set(y){ty=y+(y>.8?-.01:(i%2?.05:-.02));place()}
 place();s.watch(im,place);s.kills.push(function(){p.remove()});
 return {peel:function(){A.peel();s.wake()},state:A.state,kill:s.kill}}

/* ---------------- a woven label caught in the left edge of the screen, as in the side seam of a shirt */
function LABEL(o){
 var s=STAGE(),shot=null,drawn=false,b=el('button','mx-label',document.documentElement),cv=el('canvas','',b),x=cv.getContext('2d'),D=Math.min(3,Math.max(2,window.devicePixelRatio||1)),W=94,H=54,BW=120,BH=150,T=null,Q=null,col=o.color,k=1;b.type='button';b.setAttribute('aria-label','Nullwrk');
 var C={grey:['#c6c6c9','#1b1c1f'],white:['#f2f2f0','#1b1c1f'],black:['#222326','#e9e9ea'],blue:['#1c3eec','#ffffff']};
 function weave(front){/* satin: long threads across, a soft sheen, the name woven in rather than printed on */var c=document.createElement('canvas'),w=c.width=W*D*2,h=c.height=H*D*2,g=c.getContext('2d'),u=D*2,k=C[col];g.fillStyle=k[0];g.fillRect(0,0,w,h);
  if(front){g.save();g.translate(17*u,9*u);var q=56*u/SWW;g.scale(q,q);g.fillStyle=k[1];g.strokeStyle=k[1];g.lineWidth=9;var p=new Path2D(SWP);g.fill(p);g.stroke(p);g.restore();g.fillStyle=k[1];drawWord(g,17*u,32.5*u,56*u)}
  var r=7;function rnd(){r=(r*16807)%2147483647;return r/2147483647}
  /* threads: fine and even, over and under, so it reads as cloth */
  for(var y=0;y<h;y+=2){g.fillStyle='rgba(255,255,255,'+(.035+.03*rnd()).toFixed(3)+')';g.fillRect(0,y,w,1);g.fillStyle='rgba(0,0,0,'+(.03+.025*rnd()).toFixed(3)+')';g.fillRect(0,y+1,w,1)}
  for(var y2=0;y2<h;y2+=4){g.fillStyle='rgba(0,0,0,.05)';for(var x2=(y2/4%4)*3;x2<w;x2+=12)g.fillRect(x2,y2,3,2)}
  var s1=g.createLinearGradient(0,0,0,h);s1.addColorStop(0,'rgba(0,0,0,.10)');s1.addColorStop(.06,'rgba(255,255,255,.12)');s1.addColorStop(.5,'rgba(255,255,255,0)');s1.addColorStop(.94,'rgba(0,0,0,.03)');s1.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=s1;g.fillRect(0,0,w,h);
  /* the fold at its outer end, and the pull of the seam at its inner end */var f=g.createLinearGradient(0,0,w,0);f.addColorStop(0,'rgba(0,0,0,.30)');f.addColorStop(.07,'rgba(0,0,0,.05)');f.addColorStop(.14,'rgba(255,255,255,.05)');f.addColorStop(.93,'rgba(255,255,255,0)');f.addColorStop(.965,'rgba(255,255,255,.26)');f.addColorStop(1,'rgba(0,0,0,.24)');g.fillStyle=f;g.fillRect(0,0,w,h);return c}
 function make(){T=weave(true);Q=weave(false);still=0;s.wake()}
 var a={x:0,v:0},e={x:0,v:0},V=0,last=window.scrollY,over=0,still=0;
 s.resize(function(z){k=z.w<760?.82:1;cv.width=BW*D*k;cv.height=BH*D*k;cv.style.width=BW*k+'px';cv.style.height=BH*k+'px';still=0});
 function sheet(t,th,cu,dy,dk){var g=D*k,n=96,X=[0],Y=[0],O=[],i,ds=W/n;for(i=0;i<=n;i++){var q=i/n,o=th*Math.pow(q,1.15)*1.25+cu*Math.sin(q*3.1)*.9;O.push(o);X.push(X[i]+Math.max(.2,Math.cos(o))*ds);Y.push(Y[i]+Math.sin(o)*ds)}
  var u=t.width/W,e=Math.floor(X[n]*g),a=0,top=(BH/2-H/2+dy)*g;for(var c=0;c<e;c++){var p=(c+.5)/g;while(a<n-1&&X[a+1]<p)a++;var f=(p-X[a])/(X[a+1]-X[a]),sx=(a+f)*ds,yy=top+(Y[a]+(Y[a+1]-Y[a])*f)*g,oo=O[a]+(O[a+1]-O[a])*f,sh=-oo*.36-dk;x.drawImage(t,Math.min(t.width-1,sx*u),0,1,t.height,c,yy,1,H*g);if(Math.abs(sh)>.004){x.fillStyle=sh>0?'rgba(255,255,255,'+Math.min(.5,sh).toFixed(3)+')':'rgba(0,0,0,'+Math.min(.5,-sh).toFixed(3)+')';x.fillRect(c,yy,1,H*g)}}}
 s.loop(function(dt){var y=window.scrollY,v=(y-last)/dt;last=y;V=follow(V,clamp(v,-4,4),dt,60);var h=Math.min(.034,dt/1000)/4;for(var i=0;i<4;i++){var to=clamp(-V*.30,-.62,.62)-over*.16;a.v+=((to-a.x)*105-5.4*a.v)*h;a.x+=a.v*h;var te=-a.v*.055;e.v+=((te-e.x)*260-8*e.v)*h;e.x+=e.v*h}
  var mv=Math.abs(a.v)+Math.abs(e.v)+Math.abs(V)+Math.abs(a.x+over*.16);if(mv<.002){if(still>2){/* quite still: a picture of it, for the head code to show on the next page */var key=col+k+cv.width;if(o.shot&&shot!==key){shot=key;s.later(function(){if(shot===key)try{o.shot(cv.toDataURL('image/webp',.95),BW*k,BH*k)}catch(e){}},60)}return false}still++}else still=0;if(!T)return;x.clearRect(0,0,cv.width,cv.height);/* the under side of the loop shows a little while it moves */var op=Math.min(5,Math.abs(a.x)*9+Math.abs(e.x)*8);sheet(Q,a.x*.86,e.x*.7,1.2+op*.7,.24);sheet(T,a.x,e.x,0,0);if(!drawn){drawn=true;o.ready&&o.ready()}});
 s.on(window,'scroll',function(){},{passive:true});s.on(b,'pointerenter',function(){over=1;still=0});s.on(b,'pointerleave',function(){over=0;still=0});s.on(b,'click',function(){o.go&&o.go()});
 /* it comes in and changes colour where it is: only the page's own movement, or a hand on it, moves it */
 make();if(!o.quiet)b.style.opacity='0';if(!o.quiet)requestAnimationFrame(function(){requestAnimationFrame(function(){b.style.opacity=''})});s.kills.push(function(){b.remove()});
 return {root:b,set:function(c){if(c!==col){col=c;make()}},kill:s.kill}}

/* ---------------- the page is sewn like a garment: at its end the hem lifts, and there is a satin lining under it. The satin stays where it is
   on the screen and is seen only through the last part of the page, so nothing above it has to be solid */
function LINING(o){
 /* (on the one-screen pages the footer waits below the first screen on its own, and the lining goes under it) */var s=STAGE(),tall=document.querySelector('.m2x.m2x-tall'),sec=el('div','mx-lin'+(tall?' is-tall':''),tall||document.body),/* (the satin starts two pixels down, under the white of the hem: at the very edge a sliver of it could show as a line) */cv=el('canvas','',el('div','mx-cl',sec)),hm=sv('svg',{'aria-hidden':'true','class':'mx-hem'},sec),hp=sv('path',{fill:'#fff'},hm),G=GX(s,cv,{alpha:false}),z={w:1,h:1},H=1,col=o.color,mx=.5,my=.4,tx=.5,ty=.4,bow={x:0,v:0},ly=window.scrollY,TX,lt=0,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 sec.setAttribute('aria-hidden','true');if(!G){sec.remove();return null}
 var C={grey:[[.700,.702,.716],0],black:[[.120,.122,.134],.085],blue:[[.120,.235,.860],.075]};
 /* one repeat of the weave: two marks and two names, staggered */
 (function(){var c=document.createElement('canvas'),n=512;c.width=c.height=n;var g=c.getContext('2d');g.fillStyle='#fff';[[0,0],[256,256]].forEach(function(o){drawMark(g,o[0]+34,o[1]+66,190);drawWord(g,(o[0]+34+286)%512,o[1]+112,150)});TX=G.tex(c);var q=G.g;q.bindTexture(q.TEXTURE_2D,TX);q.texParameteri(q.TEXTURE_2D,q.TEXTURE_WRAP_S,q.REPEAT);q.texParameteri(q.TEXTURE_2D,q.TEXTURE_WRAP_T,q.REPEAT)})();
 var P1=G.prog(FULL,NOISE+'in vec2 v;uniform vec2 S,m;uniform vec3 c;uniform float t,sh,d,gs;uniform sampler2D mk;out vec4 F;float h(vec2 p){float a=p.x*.80+p.y*.60;a+=.10*sin(p.y*1.15+t*.16)+.05*sin(p.x*.9-t*.12);return .046*sin(a*3.6)+.017*sin(a*8.3+.7+.5*sin(p.y*1.6))+.0065*sin(a*17.+1.3*sin(p.x*1.2));}'+
  'void main(){vec2 p=v*S/620.;float e=.004;vec2 g=vec2(h(p+vec2(e,0.))-h(p-vec2(e,0.)),h(p+vec2(0.,e))-h(p-vec2(0.,e)))/(2.*e);vec2 q=(v*S+g*13.)/168.;float k=texture(mk,q,-.4).a;vec2 L=(m-v)*vec2(S.x/S.y,1.);float fall=exp(-dot(L,L)*.55);'+
  /* ground and figure are woven at right angles, so each shines where the other is dull */
  'float a=g.x*.86+g.y*.5-L.x*.16,b=g.y*.95-g.x*.42-L.y*.20+.06;float s1=exp(-pow((a-.02)/.120,2.)),s2=exp(-pow((b-.02)/.10,2.));float lum=mix(.76+.27*s1*(.6+.5*fall),.87+.36*s2*(.5+.7*fall),k)-dot(g,vec2(.16,.24));'+
  'float y=v.y*S.y,ed=1.-.42*exp(-max(y-sh,0.)/26.)-.16*exp(-max(y-sh,0.)/90.);vec2 f=gl_FragCoord.xy/d;float th=.012*sin(f.y*3.1416)+.010*sin((f.x+f.y*.5)*2.1);vec3 o=(c*(lum+th)+gs*vec3(.93,.96,1.)*mix(s1*(.45+.6*fall)*.75,.16+s2*(.6+.7*fall)*1.15,k))*ed;o+=(max(lum-1.,0.))*.35*vec3(.9,.95,1.);o+=(hash(gl_FragCoord.xy)-.5)*.012;F=vec4(pow(clamp(o,0.,1.),vec3(1.)),1.);}');
 function fit(){/* as tall as leaves the last words of the page in sight above it, clear of the header */var n=document.querySelector('.m2n-text'),q=z.h,h=q*.62;if(n&&n.offsetHeight&&n.offsetHeight<q*.6)h=q-(sec.getBoundingClientRect().top-n.getBoundingClientRect().top)-64;return Math.round(Math.max(q*.34,Math.min(q*.62,680,h)))}
 s.resize(function(q){z=q;H=fit();sec.style.height=H+'px';cv.style.height=H+'px';G.size(z.w,H,1.5);hm.setAttribute('width',z.w);hm.setAttribute('height',70)});
 s.on(window,'pointermove',function(e){tx=e.clientX/z.w;ty=(e.clientY-(z.h-H))/H},{passive:true});s.on(window,'scroll',function(){},{passive:true});
 s.loop(function(dt){var top=sec.getBoundingClientRect().top,seen=z.h-top,y=window.scrollY,v=(y-ly)/dt;ly=y;if(seen<2){cv.style.visibility='hidden';return false}cv.style.visibility='';var h=Math.min(.034,dt/1000)/2;for(var i=0;i<2;i++){bow.v+=((clamp(v*13,-24,24)-bow.x)*120-9*bow.v)*h;bow.x+=bow.v*h}
  mx=follow(mx,tx,dt,240);my=follow(my,ty,dt,240);lt+=dt;var W=z.w;hp.setAttribute('d','M0 -2H'+W+'V26Q'+W/2+' '+(26+bow.x*2).toFixed(2)+' 0 26Z');
  P1.use().set({S:[z.w,H],m:[mx,my],c:C[col][0],t:lt/1000,gs:C[col][1],sh:H-seen+26+bow.x*.6,d:G.d,mk:{i:0}});G.bind([TX]);G.quad(P1);if(calm&&Math.abs(v)<.001&&Math.abs(bow.v)<.05)return false});
 s.kills.push(function(){sec.remove()});
 return {root:sec,set:function(c){col=c;s.wake()},kill:s.kill}}

var st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
window.MotorellaExtras={seal:SEAL,tape:TAPE,label:LABEL,lining:LINING};

})();
