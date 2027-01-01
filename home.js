(function(){
'use strict';
var $=function(s){return document.querySelector(s)},SITE='',calm=matchMedia('(prefers-reduced-motion: reduce)');
var NAVY='#173f8f',BLUE='#1277c9',CYAN='#12b5cf',TEAL='#2fd3bd',PALE='#c6ecef',INK='#14181f',MIX=[NAVY,BLUE,CYAN,TEAL,TEAL,CYAN];
var N=190,TAU=Math.PI*2,seed=7;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function inside(p,x,y){for(var i=0,j=p.length-1,k=false;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])k=!k;return k}
function P(x,y,r,c,o){return{x:x,y:y,r:r,c:c,o:!!o}}
function disc(cx,cy,n,gap,r,c){var a=[];for(var i=0;i<n;i++){var q=gap*Math.sqrt(i+.5),t=i*2.39996;a.push(P(cx+q*Math.cos(t),cy+q*Math.sin(t),r,c))}return a}
function ease(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}

/* Each project: a picture made of circles in a -1..1 space, and how it moves. */
var W=[
{name:'MindSpark Forge',desc:'Secure sign-in where a parent approves each student, and the design for its AI coaches.',page:'forge',text:[['Student',-.84,.36],['Parent',.84,.36]],
 make:function(){ /* A lock that opens once the student signs in and the parent approves */
  var a=[],i,r,c;for(r=0;r<6;r++)for(c=0;c<8;c++){if((c===3||c===4)&&(r===2||r===3))continue;a.push(P((c-3.5)*.115,.0+r*.115,.045,BLUE))}
  a.sh=a.length;for(i=0;i<27;i++){var s=i/26*1.5,x,y;if(s<.35){x=-.29;y=-.1-s}else if(s>1.15){x=.29;y=-.1-(1.5-s)}else{var q=Math.PI*(s-.35)/.8;x=-.29*Math.cos(q);y=-.45-.29*Math.sin(q)}var p=P(x,y,.034,NAVY);p.by=y;a.push(p)}
  a.push.apply(a,disc(-.84,.1,19,.036,.024,NAVY).concat(disc(.84,.1,19,.036,.024,CYAN)));
  a.go=a.length;for(i=0;i<12;i++)a.push(P(0,0,.03,TEAL));return a},
 tick:function(a,t){var k=Math.max(0,t-1)%7,open=ease((k-3.3)/.5)*(1-ease((k-6.3)/.5)),i;
  for(i=0;i<a.sh;i++)a[i].c=open>.5?TEAL:BLUE;
  for(i=a.sh;i<a.sh+27;i++)a[i].y=a[i].by-.17*open;
  for(i=a.go;i<a.length;i++){var j=i-a.go,side=j<6?-1:1,e=ease((k-(j<6?.3:1.8)-(j%6)*.1)/.9);a[i].x=side*(.84-.5*e);a[i].y=.1+.18*e;a[i].fade=Math.min(1,e*8,(1-e)*8)}}},
{name:'Mortgage Document Intelligence',desc:'Five AI agents review synthetic loan files. A person has the last word.',page:'mortgage',
 make:function(){var a=[],miss={9:1,23:1,38:1,52:1,61:1,77:1};for(var i=0;i<80;i++)a.push(P(-.72+(i%10)*.16,-.56+Math.floor(i/10)*.16,.056,miss[i]?BLUE:[NAVY,BLUE,CYAN][(i*7)%3],miss[i]));return a},
 tick:function(a,t){var w=(t*.55)%2.2;for(var i=0;i<80;i++){var d=(i%10)/10+Math.floor(i/10)/16;a[i].r=.056+.016*Math.max(0,1-Math.abs(w-d)*5)}}},
{name:'Distributed Banking System',desc:'Transfers that finish completely or do not happen.',page:'banking',text:[['Account A',-.62,.62],['Account B',.62,.62]],
 make:function(){var a=disc(-.62,0,62,.052,.027,NAVY).concat(disc(.62,0,62,.052,.027,TEAL));
  a.hop=a.length;for(var i=0;i<14;i++)a.push(P(-.62,0,.036,CYAN));return a},
 tick:function(a,t){var k=(t%5)/5,back=Math.floor(t/5)%2;for(var i=a.hop;i<a.length;i++){var j=i-a.hop,e=ease((k-.12-j*.018)/.38),x=-.62+1.24*e,y=-Math.sin(e*Math.PI)*.5;
   var h=j*2.39996,g=.09*Math.sqrt(j/14);if(back){x=-x;y=-y}a[i].x=x+g*Math.cos(h);a[i].y=y+g*Math.sin(h)}}},
{name:'Book My Ticket',desc:'Two buyers, one seat. The database lets only one win.',page:'booking',text:[['Screen',0,-.9]],
 make:function(){var a=[];for(var i=0;i<34;i++){var q=(i-16.5)/16.5;a.push(P(q*.72,-.76+q*q*.09,.014,NAVY))}
  a.s0=a.length;for(var r=0;r<9;r++)for(var c=0;c<13;c++){if(c===3||c===9)continue;var x=(c-6)*(.122+r*.004),sold=rnd()<.42;a.push(P(x,-.46+r*.142+x*x*.12,.046,sold?BLUE:PALE))}
  a.free=[];for(i=a.s0;i<a.length;i++)if(a[i].c===PALE)a.free.push(i);return a},
 tick:function(a,t){var n=Math.floor(t/1.3),k=(t%1.3)/1.3;a.free.forEach(function(i){a[i].c=PALE;a[i].r=.046});for(var m=0;m<5;m++){var g=a[a.free[((n-m)*17%a.free.length+a.free.length)%a.free.length]];g.c=TEAL;if(!m)g.r=.046+.03*Math.sin(k*Math.PI)}}},
{name:'Computer-Use Automation Agent',desc:'Learns a browser task once, then repeats it without a model.',page:'automation',
 make:function(){var a=[],i,x0=-.86,x1=.86,y0=-.66,y1=.66;for(i=0;i<34;i++){var x=x0+(x1-x0)*i/33;a.push(P(x,y0,.017,NAVY),P(x,y1,.017,NAVY));if(i%2)a.push(P(x,y0+.2,.011,BLUE))}
  for(i=1;i<24;i++){var y=y0+(y1-y0)*i/24;a.push(P(x0,y,.017,NAVY),P(x1,y,.017,NAVY))}
  for(i=0;i<3;i++)a.push(P(x0+.1+i*.09,y0+.1,.028,[TEAL,CYAN,BLUE][i]));
  a.b=a.length;a.at4=[[-.48,-.18],[.34,-.18],[.34,.3],[-.48,.3]];a.at4.forEach(function(q){a.push(P(q[0],q[1],.085,PALE))});
  a.tip=[0,0];return a},
 tick:function(a,t){var s=t/1.25,n=Math.floor(s)%4,k=ease((s%1)*1.8),f=a.at4[(n+3)%4],g=a.at4[n],x=f[0]+(g[0]-f[0])*k,y=f[1]+(g[1]-f[1])*k;
  a.tip=[x,y];for(var i=0;i<4;i++){var p=a[a.b+i],hit=i<n||(i===n&&k>.96);p.c=hit?TEAL:PALE;p.r=i===n&&k>.96?.1:.085}}},
{name:'Urban Mobility Insights',desc:'312.8 million New York taxi trips, cleaned and modelled.',page:'mobility',
 make:function(){ /* Manhattan: avenues and streets, with Central Park left open */
  var a=[],b=.5,cs=Math.cos(b),sn=Math.sin(b),shape=[[-.13,1],[.06,.96],[.2,.72],[.24,.4],[.2,.1],[.2,-.3],[.12,-.58],[.05,-.98],[-.08,-1],[-.1,-.6],[-.24,-.2],[-.27,.3],[-.25,.7]];
  var wide=1.62,road=[];function at(u,v){return[u*wide*cs-v*sn*.95,u*wide*sn*.8+v*cs*1.05]}
  for(var r=0;r<31;r++)for(var q=0;q<7;q++){var u=-.255+q*.083,v=-.98+r*.0655;if(!inside(shape,u,v))continue;
    var d=road[q]||(road[q]=[v,v]);d[1]=v;if(u>-.12&&u<.06&&v>-.42&&v<.0)continue;var z=at(u,v);a.push(P(z[0],z[1],.021,q%3?BLUE:NAVY))}
  a.cab=a.length;for(var i=0;i<16;i++){var p=P(0,0,.036,i%2?TEAL:CYAN);p.q=[1,5,4,1,5,2][i%6];p.s=rnd();p.v=(i%2?1:-1)*(.05+rnd()*.05);a.push(p)}
  a.pos=function(p,t){var k=((p.s+t*p.v)%1+1)%1,d=road[p.q],lo=d[0],hi=d[1];if(p.q===2||p.q===4){lo=p.q===2?.05:lo}var z=at(-.255+p.q*.083,lo+(hi-lo)*k);p.x=z[0];p.y=z[1];p.fade=Math.min(1,k*9,(1-k)*9)};
  return a},
 tick:function(a,t){for(var i=a.cab;i<a.length;i++)a.pos(a[i],t)}}
];

var cv=$('#c'),cx=cv.getContext('2d'),w=0,h=0,S=1,D=[],cur=-1,pts=[],began=0,clock=0,last=0,seen=true,stopped=calm.matches,mouse=null,HOLD=7.5,OPEN=2.9;
for(var i=0;i<N;i++){var an=rnd()*TAU,di=Math.sqrt(rnd());D.push({hx:Math.cos(an)*di*1.12,hy:Math.sin(an)*di*.98,hr:.014+Math.pow(rnd(),2.4)*.075,hc:MIX[Math.floor(rnd()*6)],x:0,y:0,r:0,a:1,c:'',o:0,lag:rnd(),ph:rnd()*TAU});D[i].x=D[i].hx*.25;D[i].y=D[i].hy*.25;D[i].c=D[i].hc}
function size(){var d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;cx.setTransform(d,0,0,d,0,0);S=Math.min(w/2.2,h/2.16);if(calm.matches)draw(0,true)}
function rgb(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
D.forEach(function(p){p.k=rgb(p.c)});var RGB={};[NAVY,BLUE,CYAN,TEAL,PALE,INK].forEach(function(c){RGB[c]=rgb(c)});
function arrow(c,x,y,s){c.save();c.translate(x,y);c.scale(s*.24,s*.24);c.beginPath();[[0,0],[0,1],[.24,.78],[.4,1.14],[.56,1.07],[.41,.72],[.72,.7]].forEach(function(q,i){c[i?'lineTo':'moveTo'](q[0],q[1])});c.closePath();c.lineJoin='round';c.lineWidth=.12;c.strokeStyle='#fff';c.stroke();c.fillStyle=INK;c.fill();c.restore()}
function words(c,l,w,h,s){c.fillStyle='#4d5765';c.font='500 15px "DM Sans",sans-serif';c.textAlign='center';l.forEach(function(q){c.fillText(q[0],w/2+q[1]*s,h/2+q[2]*s)})}
function draw(dt,snap){
  var t=clock-began,i,p,q;
  if(cur>=0)W[cur].tick(pts,t);
  cx.clearRect(0,0,w,h);
  for(i=0;i<N;i++){
    p=D[i];q=cur>=0?pts[i]:null;
    var tx,ty,tr,tc,ta=1;
    if(q){tx=q.x;ty=q.y;tr=q.r;tc=q.c;if(q.fade!==undefined)ta=q.fade}
    else if(cur<0){tx=p.hx+Math.sin(clock*.5+p.ph)*.03;ty=p.hy+Math.cos(clock*.4+p.ph)*.03;tr=p.hr*ease((clock-p.lag*1.3)/1.1);tc=p.hc}
    else{var g=p.ph+clock*.03;tx=Math.cos(g)*1.35;ty=Math.sin(g)*1.15;tr=0;tc=p.hc}
    /* Circles set off at slightly different moments, then follow closely. */
    var go=snap?1:ease((t-p.lag*.55)/1.2),f=snap?1:1-Math.exp(-dt*(1+go*9));
    if(mouse&&!snap){var mx=tx-mouse[0],my=ty-mouse[1],m=Math.sqrt(mx*mx+my*my)||1;if(m<.3){var z=(.3-m)*.55;tx+=mx/m*z;ty+=my/m*z}}
    p.x+=(tx-p.x)*f;p.y+=(ty-p.y)*f;p.r+=(tr-p.r)*f;p.a+=(ta-p.a)*(snap?1:Math.min(1,dt*14));p.o+=((q&&q.o?1:0)-p.o)*f;
    var k=RGB[tc];for(var j=0;j<3;j++)p.k[j]+=(k[j]-p.k[j])*f;
    var R=p.r*S;if(R<.3)continue;
    var col='rgb('+(p.k[0]|0)+','+(p.k[1]|0)+','+(p.k[2]|0)+')';
    cx.globalAlpha=p.a;cx.beginPath();
    if(p.o>.5){cx.lineWidth=Math.max(1.5,R*.22);cx.strokeStyle=col;cx.arc(w/2+p.x*S,h/2+p.y*S,R-cx.lineWidth/2,0,TAU);cx.stroke()}
    else{cx.fillStyle=col;cx.arc(w/2+p.x*S,h/2+p.y*S,R,0,TAU);cx.fill()}
  }
  cx.globalAlpha=1;
  if(cur>=0){cx.globalAlpha=snap?1:ease((t-1)/.5);if(pts.tip)arrow(cx,w/2+pts.tip[0]*S,h/2+pts.tip[1]*S,S);if(W[cur].text)words(cx,W[cur].text,w,h,S);cx.globalAlpha=1}
}

var nm=$('#name'),ds=$('#desc'),ln=$('#link'),pick=$('#pick'),pause=$('#pause'),typing=0;
function type(s){clearInterval(typing);if(calm.matches){nm.textContent=s;return}var n=0;nm.textContent='';typing=setInterval(function(){nm.textContent=s.slice(0,++n);if(n>=s.length)clearInterval(typing)},38)}
function show(i){
  cur=i;began=clock;var a=[];a=W[i].make.call(W[i]);pts=a;
  type(W[i].name);ds.textContent=W[i].desc;ln.href=SITE+W[i].page+'.html';ln.setAttribute('aria-label',W[i].name+' case study');
  B.forEach(function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')});
  if(calm.matches)draw(0,true);
}
var B=W.map(function(p,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',p.name);b.title=p.name;b.appendChild(document.createElement('i'));b.addEventListener('click',function(){show(i);if(!calm.matches&&frozen)freeze(false);hold(true)});pick.insertBefore(b,pause);return b});
/* Choosing a project stays on it. Pause stops all motion. */
var held=false,frozen=false;
function label(){pause.textContent=frozen||held?'Play':'Pause'}
function hold(v){held=v;label()}
function freeze(v){frozen=v;label()}
pause.addEventListener('click',function(){if(frozen||held){frozen=held=false;began=Math.max(began,clock-HOLD+2)}else frozen=true;label()});
if(calm.matches)pause.hidden=true;
function frame(now){
  requestAnimationFrame(frame);
  var dt=Math.min(.05,(now-last)/1000);last=now;if(!seen||frozen)return;
  clock+=dt;
  if(cur<0){if(clock>OPEN)show(0)}else if(!held&&clock-began>HOLD)show((cur+1)%W.length);
  draw(dt);
}
cv.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;var r=cv.getBoundingClientRect();mouse=[(e.clientX-r.left-w/2)/S,(e.clientY-r.top-h/2)/S]});
cv.addEventListener('pointerleave',function(){mouse=null});
if(window.IntersectionObserver)new IntersectionObserver(function(x){seen=x[x.length-1].isIntersecting}).observe(cv);
if(window.ResizeObserver)new ResizeObserver(size).observe(cv);else addEventListener('resize',size);
nm.textContent=calm.matches?W[0].name:'';size();
if(calm.matches)show(0);else requestAnimationFrame(function(n){last=n;frame(n)});

/* Sections brighten at the middle of the screen and fade towards its edges. */
var F=[].slice.call(document.querySelectorAll('.f')),wait=false;
function light(){wait=false;var v=innerHeight,end=document.documentElement.scrollHeight-v-scrollY<8;F.forEach(function(e){var r=e.getBoundingClientRect(),m=Math.max(0,r.top-v*.62,v*.3-r.bottom)/(v*.3);e.style.opacity=calm.matches||end||e.contains(document.activeElement)?1:(1-.66*ease(m)).toFixed(3)})}
function ask(){if(!wait){wait=true;requestAnimationFrame(light)}}
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);document.addEventListener('focusin',ask);light();
/* The at sign beside the contact details. Not part of the opening sequence. */
var AT={make:function(){var a=[],i,t;for(i=0;i<20;i++){t=i/20*TAU;a.push(P(.33*Math.cos(t),.33*Math.sin(t),.045,TEAL))}
  for(i=0;i<7;i++)a.push(P(.44,-.33+i*.1,.045,TEAL));
  for(i=0;i<46;i++){t=.62+i/45*5.35;a.push(P(.86*Math.cos(t),.86*Math.sin(t),.048,i%3?CYAN:PALE))}
  for(i=1;i<6;i++){t=i/6;a.push(P(.44+.38*t,.27+.14*Math.sin(t*Math.PI)-.52*t*t,.045,CYAN))}
  a.forEach(function(p,j){p.b=p.r;p.j=j});return a},tick:function(a,t){a.forEach(function(p){p.r=p.b*(1+.28*Math.sin(t*1.6-p.j*.22))})}};

/* Project pictures further down the page. Each runs only while it is on screen. */
var M=[].slice.call(document.querySelectorAll('.mini')).map(function(el){var d=W[+el.dataset.w]||AT;return{el:el,cx:el.getContext('2d'),d:d,a:d.make(),t:0,on:false,w:0,h:0}});
function mdraw(m,all){
  var c=m.cx,s=Math.min(m.w/2.3,m.h/2.3);m.d.tick(m.a,m.t);c.clearRect(0,0,m.w,m.h);
  m.a.forEach(function(p,i){var g=all?1:ease((m.t-i*.006)/.7),R=p.r*s*g;if(R<.2)return;c.globalAlpha=p.fade===undefined?1:p.fade;c.fillStyle=p.c;c.beginPath();c.arc(m.w/2+p.x*s,m.h/2+p.y*s,R,0,TAU);c.fill()});
  c.globalAlpha=all?1:ease((m.t-1)/.6);
  if(m.a.tip)arrow(c,m.w/2+m.a.tip[0]*s,m.h/2+m.a.tip[1]*s,s);
  if(m.d.text)words(c,m.d.text,m.w,m.h,s);
  c.globalAlpha=1;
}
function msize(m){var d=Math.min(2,devicePixelRatio||1);m.w=m.el.clientWidth;m.h=m.el.clientHeight;m.el.width=m.w*d;m.el.height=m.h*d;m.cx.setTransform(d,0,0,d,0,0);mdraw(m,calm.matches)}
M.forEach(function(m){msize(m);if(window.ResizeObserver)new ResizeObserver(function(){msize(m)}).observe(m.el);
  if(window.IntersectionObserver)new IntersectionObserver(function(x){m.on=x[x.length-1].isIntersecting},{threshold:.15}).observe(m.el);else m.on=true});
if(!calm.matches){var mlast=0;requestAnimationFrame(function go(n){requestAnimationFrame(go);var dt=Math.min(.05,(n-mlast)/1000);mlast=n;if(frozen)return;M.forEach(function(m){if(m.on){m.t+=dt;mdraw(m)}})})}
if(document.fonts)document.fonts.ready.then(function(){M.forEach(msize)});

$('#copy').addEventListener('click',async function(){var b=this,ok=true;try{await navigator.clipboard.writeText($('#mail').textContent)}catch(e){var r=document.createRange(),s=getSelection();r.selectNodeContents($('#mail'));s.removeAllRanges();s.addRange(r);try{ok=document.execCommand('copy')}catch(x){ok=false}}b.textContent=ok?'Copied':'Email selected';setTimeout(function(){b.textContent='Copy email'},2200)});
})();
