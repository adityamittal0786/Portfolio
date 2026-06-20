(function(){
"use strict";
var rm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
var pf = window.matchMedia('(pointer:fine)').matches;

/* ── BOOT ── */
(function(){
  var ov=document.getElementById('bootOverlay'),fill=document.getElementById('bootBarFill'),pct=document.getElementById('bootPct');
  if(!ov)return;
  if(rm){ov.classList.add('boot-done');return;}
  var p=0,iv=setInterval(function(){
    p+=Math.random()*14+5;
    if(p>=100){p=100;clearInterval(iv);setTimeout(function(){ov.classList.add('boot-done');},300);}
    if(fill)fill.style.width=p+'%';
    if(pct)pct.textContent=Math.floor(p)+'%';
  },100);
})();

/* ── YEAR ── */
var yr=document.getElementById('year');if(yr)yr.textContent=new Date().getFullYear();

/* ── CLOCK ── */
var clk=document.getElementById('clockReadout');
function tick(){if(!clk)return;var n=new Date(),u=n.getTime()+n.getTimezoneOffset()*60000,ist=new Date(u+330*60000);clk.textContent=('0'+ist.getHours()).slice(-2)+':'+('0'+ist.getMinutes()).slice(-2)+':'+('0'+ist.getSeconds()).slice(-2)+' IST';}
tick();setInterval(tick,1000);

/* ── HEADER HEIGHT ── */
var hdr=document.querySelector('.site-header');
function setHH(){if(hdr)document.documentElement.style.setProperty('--header-h',hdr.offsetHeight+'px');}
setHH();window.addEventListener('resize',setHH);
document.querySelectorAll('main section[id]').forEach(function(s){s.style.scrollMarginTop='var(--header-h)';});

/* ── MOBILE NAV ── */
var nt=document.getElementById('navToggle'),nb=document.getElementById('navTabs');
if(nt&&nb){
  nt.addEventListener('click',function(){
    var o=nb.classList.toggle('open');nt.classList.toggle('open',o);nt.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';
  });
  nb.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nb.classList.remove('open');nt.classList.remove('open');nt.setAttribute('aria-expanded','false');document.body.style.overflow='';});});
}

/* ── ACTIVE NAV SPY ── */
var sections=Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
var tabs=Array.prototype.slice.call(document.querySelectorAll('.nav-tab'));
if('IntersectionObserver' in window&&sections.length){
  var spy=new IntersectionObserver(function(en){
    en.forEach(function(e){if(e.isIntersecting){tabs.forEach(function(t){t.classList.remove('active');});var m=tabs.filter(function(t){return t.getAttribute('href')==='#'+e.target.id;})[0];if(m)m.classList.add('active');}});
  },{rootMargin:'-40% 0px -50% 0px'});
  sections.forEach(function(s){spy.observe(s);});
}

/* ── FREQ BAR ── */
var ff=document.getElementById('freqBarFill'),fr=document.getElementById('freqReadout'),fTick=false;
function updateFreq(){var st=window.scrollY,dh=document.documentElement.scrollHeight-window.innerHeight,p=dh>0?(st/dh)*100:0;if(ff)ff.style.width=p+'%';if(fr)fr.textContent=p.toFixed(1)+'%';fTick=false;}
window.addEventListener('scroll',function(){if(!fTick){requestAnimationFrame(updateFreq);fTick=true;}},{passive:true});
updateFreq();

/* ── REVEAL ON SCROLL ── */
var revEls=document.querySelectorAll('[data-reveal]');
revEls.forEach(function(el){el.classList.add('reveal-pending');});
if('IntersectionObserver' in window){
  var rObs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in-view');rObs.unobserve(e.target);}});},{threshold:.12});
  revEls.forEach(function(el){rObs.observe(el);});
}else{revEls.forEach(function(el){el.classList.add('in-view');});}
setTimeout(function(){document.querySelectorAll('[data-reveal]:not(.in-view)').forEach(function(el){el.classList.add('in-view');});},2800);

/* ── PARTICLE CANVAS ── */
(function(){
  var canvas=document.getElementById('particleCanvas');
  if(!canvas||rm)return;
  var ctx=canvas.getContext('2d');
  var W,H,particles=[];
  var mouse={x:-9999,y:-9999};
  var COLORS=['rgba(62,166,255,','rgba(255,62,200,','rgba(62,224,196,','rgba(199,146,234,'];

  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  resize();window.addEventListener('resize',resize,{passive:true});

  function Particle(){
    this.reset=function(){
      this.x=Math.random()*W; this.y=Math.random()*H;
      this.r=Math.random()*1.6+.4;
      this.vx=(Math.random()-.5)*.45; this.vy=(Math.random()-.5)*.45;
      this.color=COLORS[Math.floor(Math.random()*COLORS.length)];
      this.alpha=Math.random()*.55+.15;
      this.maxAlpha=this.alpha;
    };
    this.reset();
    this.x=Math.random()*W; this.y=Math.random()*H;
  }
  for(var i=0;i<140;i++)particles.push(new Particle());

  var raf;
  function draw(){
    raf=requestAnimationFrame(draw);
    ctx.clearRect(0,0,W,H);
    particles.forEach(function(p){
      /* cursor repulsion */
      var dx=p.x-mouse.x,dy=p.y-mouse.y,dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<140){var force=(140-dist)/140;p.vx+=dx/dist*force*.5;p.vy+=dy/dist*force*.5;}
      p.vx*=.98;p.vy*=.98;
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<-10||p.x>W+10||p.y<-10||p.y>H+10)p.reset();
      ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=p.color+p.alpha+')';ctx.fill();
    });
    /* draw lines between nearby particles */
    for(var a=0;a<particles.length;a++){
      for(var b=a+1;b<particles.length;b++){
        var px=particles[a],py=particles[b];
        var ddx=px.x-py.x,ddy=px.y-py.y,dd=Math.sqrt(ddx*ddx+ddy*ddy);
        if(dd<110){
          ctx.beginPath();ctx.moveTo(px.x,px.y);ctx.lineTo(py.x,py.y);
          ctx.strokeStyle='rgba(62,166,255,'+(0.12*(1-dd/110))+')';ctx.lineWidth=.6;ctx.stroke();
        }
      }
    }
  }
  draw();
})();

/* ── CURSOR GLOW ── */
(function(){
  if(!pf||rm)return;
  var glow=document.querySelector('.cursor-glow');
  if(!glow)return;
  var mx=0,my=0,cx=0,cy=0,raf;
  document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;glow.style.opacity='1';},{passive:true});
  document.addEventListener('mouseleave',function(){glow.style.opacity='0';});
  function lerp(a,b,t){return a+(b-a)*t;}
  function loop(){cx=lerp(cx,mx,.09);cy=lerp(cy,my,.09);glow.style.transform='translate('+cx+'px,'+cy+'px) translate(-50%,-50%)';raf=requestAnimationFrame(loop);}
  loop();
})();

/* ── 3D TILT CARDS ── */
(function(){
  if(!pf||rm)return;
  document.querySelectorAll('.tilt-card').forEach(function(card){
    card.addEventListener('mousemove',function(e){
      var r=card.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width-.5;
      var y=(e.clientY-r.top)/r.height-.5;
      card.style.transform='perspective(700px) rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg) scale(1.025)';
    });
    card.addEventListener('mouseleave',function(){card.style.transform='';});
  });
})();

/* ── HERO TYPING ── */
(function(){
  var body=document.getElementById('telemetryBody');
  if(!body)return;
  var lines=[
    {k:'CALLSIGN',v:'Aditya Mittal'},
    {k:'STATUS',  v:'BCA · 2nd Year @ Sharda University, Agra'},
    {k:'STACK',   v:'Java · C · Python · Git · GitHub · VS Code'},
    {k:'AI-TOOLS',v:'Cursor · Windsurf · GitHub Copilot'},
    {k:'MODE',    v:'Build fast, ship real, learn by doing'}
  ];
  if(rm){lines.forEach(function(l){var p=document.createElement('p');p.className='t-line';p.innerHTML='<span class="t-key">'+l.k+'</span><span class="t-val">'+l.v+'</span>';body.appendChild(p);});return;}
  var li=0;
  function typeLine(){
    if(li>=lines.length)return;
    var e=lines[li],row=document.createElement('p');row.className='t-line';
    var ks=document.createElement('span');ks.className='t-key';ks.textContent=e.k;
    var vs=document.createElement('span');vs.className='t-val';
    var cur=document.createElement('span');cur.className='t-cursor';
    row.appendChild(ks);row.appendChild(vs);row.appendChild(cur);body.appendChild(row);
    var ci=0;
    function typeChar(){if(ci<e.v.length){vs.textContent+=e.v[ci++];setTimeout(typeChar,20);}else{cur.remove();li++;setTimeout(typeLine,250);}}
    typeChar();
  }
  setTimeout(typeLine,700);
})();

/* ── STAT COUNT-UP ── */
function animateCount(el){
  var t=parseInt(el.dataset.count,10),s=el.dataset.suffix||'';
  if(isNaN(t)){return;}
  if(rm){el.textContent=t+s;return;}
  var dur=1200,st=null;
  function step(ts){if(!st)st=ts;var p=Math.min((ts-st)/dur,1);el.textContent=Math.floor(p*t)+s;if(p<1)requestAnimationFrame(step);else el.textContent=t+s;}
  requestAnimationFrame(step);
}
var statEls=document.querySelectorAll('.stat-number[data-count]');
if('IntersectionObserver' in window){
  var sObs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){animateCount(e.target);sObs.unobserve(e.target);}});},{threshold:.4});
  statEls.forEach(function(el){sObs.observe(el);});
  setTimeout(function(){statEls.forEach(function(el){var t=parseInt(el.dataset.count,10);if(!isNaN(t)&&parseInt(el.textContent,10)!==t)el.textContent=t+(el.dataset.suffix||'');});},3200);
}else{statEls.forEach(function(el){var t=parseInt(el.dataset.count,10);if(!isNaN(t))el.textContent=t+(el.dataset.suffix||'');});}

/* ── XP BARS (gaming section) ── */
if('IntersectionObserver' in window){
  var xpObs=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('filled');xpObs.unobserve(e.target);}});},{threshold:.4});
  document.querySelectorAll('.xp-bar-fill').forEach(function(b){xpObs.observe(b);});
}

/* ── IDE TABS ── */
(function(){
  var tabs=document.querySelectorAll('.ide-tab'),codes=document.querySelectorAll('.ide-code'),trees=document.querySelectorAll('.ide-tree-item');
  function switchTab(id){
    tabs.forEach(function(t){t.classList.toggle('active',t.dataset.tab===id);});
    codes.forEach(function(c){c.classList.toggle('active',c.dataset.tab===id);});
    trees.forEach(function(t){t.classList.toggle('active',t.dataset.tab===id);});
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){switchTab(t.dataset.tab);});});
  trees.forEach(function(t){t.addEventListener('click',function(){switchTab(t.dataset.tab);});});
  if(tabs.length)switchTab(tabs[0].dataset.tab);

  /* clicking a .cc / .ca skill in the code pane marks it "loaded" */
  document.querySelectorAll('.cc,.ca').forEach(function(el){
    el.addEventListener('click',function(){el.classList.toggle('loaded');updateImports();});
  });
  function updateImports(){
    var imports=document.getElementById('ideImports');
    if(!imports)return;
    var loaded=Array.prototype.slice.call(document.querySelectorAll('.cc.loaded,.ca.loaded')).map(function(el){return '"'+el.textContent.trim()+'"';});
    document.getElementById('ideImportLine').textContent=loaded.length?'import { '+loaded.join(', ')+' } from "@aditya/skills";':'// click any skill above to add it here';
  }
})();

/* ── AI DEMO ── */
(function(){
  var ghost=document.getElementById('aiGhost'),btn=document.getElementById('aiAcceptBtn'),stat=document.getElementById('aiStat');
  if(!btn||!ghost)return;
  btn.addEventListener('click',function(){
    ghost.classList.add('accepted');btn.style.display='none';
    if(stat)setTimeout(function(){stat.classList.add('show');},400);
  });
})();

/* ── COPY BUTTONS ── */
document.querySelectorAll('[data-copy]').forEach(function(btn){
  btn.addEventListener('click',function(){
    var v=btn.dataset.copy,orig=btn.textContent;
    function ok(t){btn.textContent=t;setTimeout(function(){btn.textContent=orig;},1800);}
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(function(){ok('Copied!');}).catch(function(){ok('Error');});
    else{var ta=document.createElement('textarea');ta.value=v;ta.style.position='fixed';ta.style.left='-9999px';document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);ok('Copied!');}
  });
});

/* ── CONTACT PULSE ── */
document.querySelectorAll('.channel-card:not(.channel-card-static)').forEach(function(c){
  c.addEventListener('click',function(){c.classList.remove('pulsing');requestAnimationFrame(function(){c.classList.add('pulsing');});setTimeout(function(){c.classList.remove('pulsing');},750);});
});

/* ── BACK TO TOP ── */
var btt=document.getElementById('backToTop'),bTick=false;
function toggleBTT(){if(window.scrollY>window.innerHeight*.6)btt.classList.add('visible');else btt.classList.remove('visible');bTick=false;}
if(btt){window.addEventListener('scroll',function(){if(!bTick){requestAnimationFrame(toggleBTT);bTick=true;}},{passive:true});toggleBTT();btt.addEventListener('click',function(){window.scrollTo({top:0,behavior:rm?'auto':'smooth'});});}

})();
