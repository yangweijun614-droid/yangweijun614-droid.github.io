(() => {
  const cover = document.querySelector('#arrival');
  const skip = cover.querySelector('button');
  const replay = document.querySelector('#replay');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const preference = 'ethan-intro-autoplay';
  const url = new URL(location.href);
  const enable = url.searchParams.get('intro') === 'on';
  let autoplay = !reduced.matches;
  try {
    const saved = localStorage.getItem(preference);
    if (saved !== null) autoplay = saved === 'on';
  } catch {}
  function setAutoplay(value) {
    autoplay = value;
    try { localStorage.setItem(preference, value ? 'on' : 'off'); } catch {}
  }
  const drawing = cover.querySelector('canvas');
  const ctx = drawing.getContext('2d');
  const title = 'Ethan Yang';
  const duration = 5000;
  let elapsed = 0;
  const content = [...document.querySelectorAll('body > :is(header,main,footer,.skip-link)')];
  let returnTo, frame, failsafe, start, w, h, radius, typeSize, targets;
  const clamp = t => Math.max(0, Math.min(1, t));
  const smooth = t => (t = clamp(t), t*t*(3-2*t));
  const tau = Math.PI * 2;
  let seed = 239;
  function random() {
    seed = (seed*16807) % 2147483647;
    return seed / 2147483647;
  }
  const stars = Array.from({length: 600}, () => [random(),random(),random()]);
  function resize() {
    w = cover.clientWidth;
    h = cover.clientHeight;
    const dpr = Math.min(2, devicePixelRatio || 1);
    drawing.width = w*dpr;
    drawing.height = h*dpr;
    ctx.setTransform(dpr,0,0,dpr,w*dpr/2,h*dpr/2);
    radius = Math.min(w*.40,h*.36);
    typeSize = Math.min(w*.132,h*.164,134);
    const mask = document.createElement('canvas');
    mask.width = Math.ceil(typeSize*6);
    mask.height = Math.ceil(typeSize*1.5);
    const mc = mask.getContext('2d');
    mc.font = 'bold '+typeSize+'px Arial';
    mc.textAlign = 'center';
    mc.textBaseline = 'middle';
    mc.fillText(title,mask.width/2,mask.height/2);
    const pixels = mc.getImageData(0,0,mask.width,mask.height).data;
    targets = [];
    const step = Math.max(1,Math.round(typeSize/40));
    for (let y=0;y<mask.height;y+=step) {
      for (let x=0;x<mask.width;x+=step) {
        if (pixels[(y*mask.width+x)*4+3] > 125) {
          targets.push([x-mask.width/2,y-mask.height/2,random()*tau,random()]);
        }
      }
    }
  }
  function finish() {
    if (cover.hidden) return;
    cancelAnimationFrame(frame);
    clearTimeout(failsafe);
    cover.hidden = true;
    document.documentElement.classList.remove('arriving');
    content.forEach(el => el.inert = false);
    window.removeEventListener('resize',resize);
    if (returnTo) returnTo.focus({preventScroll:true});
  }
  function draw(now) {
    if (start === null) start = now;
    const t = (elapsed + Math.max(0, now-start))/1000;
    if (t>=duration/1000) return finish();
    const exit = smooth(t-4);
    cover.style.opacity = 1-exit;
    ctx.clearRect(-w/2,-h/2,w,h);
    ctx.save();
    const zoom = 1+exit*.32;
    ctx.scale(zoom,zoom);
    ctx.fillStyle = '#ffd9a4';
    for (const [x,y,z] of stars) {
      ctx.globalAlpha = .12+z*.62;
      const f = 1+z*t*.047;
      ctx.fillRect((x-.5)*w*f,(y-.5)*h*f,.5+z,.5+z);
    }
    const arrive = smooth(t/2.6);
    const r = radius*(.85+arrive*.15);
    ctx.globalAlpha = .9;
    const aura = ctx.createRadialGradient(0,0,0,0,0,r*1.7);
    aura.addColorStop(0,'#45211466');
    aura.addColorStop(.5,'#c855151c');
    aura.addColorStop(1,'#09090b00');
    ctx.fillStyle = aura;
    ctx.fillRect(-w/2,-h/2,w,h);
    ctx.save();
    ctx.rotate(-.27+.12*t);
    for (let i=0;i<10;i++) {
      ctx.beginPath();
      ctx.strokeStyle = i===0 ? '#ffa9569c' : '#ffb67642';
      ctx.lineWidth = i===0 ? 1.1 : .65;
      ctx.setLineDash(i===1?[1,5]:[]);
      const angle = i*.7+t*.32;
      ctx.ellipse(0,0,r*(1+i*.039),r*(1-i*.082),i*.065,angle,angle+tau*(i<3?1:.69));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    for (let i=0;i<120;i++) {
      ctx.rotate(tau/120);
      ctx.fillStyle = i%10 ? '#ffc08b50' : '#ffbb73d0';
      ctx.fillRect(r*1.08,0,i%10?3:9,1);
    }
    ctx.restore();
    const reveal = smooth((t-2.15)/.8);
    ctx.fillStyle = '#ffb769';
    ctx.globalAlpha = 1-reveal*.83;
    for (const [x,y,a,z] of targets) {
      const factor = smooth((t-z*.65)/2.1);
      const angle = a+(1-factor)*1.25+t*.18;
      const distance = r*(.86+z*.64);
      const px = x*factor+Math.cos(angle)*distance*(1-factor);
      const py = y*factor+Math.sin(angle)*distance*(1-factor);
      ctx.fillRect(px,py,.75+z*1.2,.75+z*1.2);
    }
    ctx.globalAlpha = reveal;
    ctx.fillStyle = '#fff6e9';
    ctx.font = 'bold '+typeSize+'px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title,0,0);
    ctx.restore();
    frame=requestAnimationFrame(draw);
  }
  function resume() {
    start = null;
    failsafe = setTimeout(finish, duration - elapsed + 1000);
    frame = requestAnimationFrame(draw);
  }
  function play(manual) {
    if (!ctx || !cover.hidden) return;
    returnTo = manual ? replay : null;
    cover.hidden=false;
    cover.style.opacity=1;
    document.documentElement.classList.add('arriving');
    content.forEach(el => el.inert=true);
    elapsed = 0;
    resume();
    window.addEventListener('resize',resize);
    skip.focus({preventScroll:true});
    resize();
  }
  if (ctx) {
    if (enable) {
      setAutoplay(true);
      url.searchParams.delete('intro');
      try { history.replaceState(history.state, '', url.href); } catch {}
    }
    replay.hidden = false;
    replay.style.display = 'inline-flex';
    const label = document.createElement('label');
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = autoplay;
    toggle.style.accentColor = 'var(--accent)';
    label.style.cssText = 'display:inline-flex;align-items:center;gap:5px;cursor:pointer';
    label.append(toggle, '自动播放开场');
    replay.after(label);
    toggle.onchange = () => {
      setAutoplay(toggle.checked);
      if (autoplay) play(true);
    };
  }
  skip.onclick=finish;
  replay.onclick=()=>play(true);
  document.addEventListener('keydown',event=>{
    if (!cover.hidden && event.key==='Escape') finish();
  });
  window.addEventListener('pagehide',finish);
  let pending = autoplay && (enable || !location.hash || performance.getEntriesByType('navigation')[0]?.type === 'reload');
  function visibilityChanged() {
    if (document.hidden) {
      if (!cover.hidden) {
        cancelAnimationFrame(frame);
        clearTimeout(failsafe);
        if (start !== null) elapsed += performance.now() - start;
      }
    } else if (pending) {
      pending = false;
      play(false);
    } else if (!cover.hidden) {
      resume();
    }
  }
  document.addEventListener('visibilitychange', visibilityChanged);
  visibilityChanged();
})();


document.querySelectorAll('.cover-art').forEach((canvas,index) => {
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  canvas.hidden = false;
  const accent=index?'#8be5dc':'#ffad64';
  const bg=ctx.createRadialGradient(480,130,0,480,160,600);
  bg.addColorStop(0,index?'#123d41':'#472819');
  bg.addColorStop(1,'#101114');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,1000,340);
  function line(a,b,color,width) {
    ctx.strokeStyle=color;
    ctx.lineWidth=width;
    ctx.beginPath();
    ctx.moveTo(...a);
    ctx.lineTo(...b);
    ctx.stroke();
  }
  function dot(p,r,color) {
    ctx.fillStyle=color;
    ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);ctx.fill();
  }
  for(let x=0;x<1000;x+=28) for(let y=0;y<340;y+=28) dot([x,y],1.2,'#ffffff25');
  if(index===0) {
    for (let i=0;i<=14;i++) {
      const t=i/14, x=264+i*31;
      const offset=64*Math.sin(Math.PI*t);
      const hip=[x-35,180+offset];
      const shoulder=[x+6+offset*.25,88+offset];
      const knee=[x+40,224+offset*.26];
      const ankle=[x+2,302];
      const neck=[x+16+offset*.29,68+offset];
      const elbow=[x+28,142+offset], wrist=[x+91,128+offset];
      const points=[ankle,knee,hip,shoulder,neck,elbow,wrist];
      ctx.globalAlpha=i===7?1:i%7===0?.6:.13;
      for (const [a,b] of [[0,1],[1,2],[2,3],[3,4],[3,5],[5,6]]) line(points[a],points[b],accent,4);
      for (const p of points) dot(p,5,'#fff4e0');
      dot([neck[0]+8,neck[1]-21],16,accent);
    }
    ctx.globalAlpha=1;
    line([120,309],[880,309],'#faae674a',2);
  } else {
    const counts=[1,5,8,4,1];
    const columns=counts.map((n,i)=>Array.from({length:n},(_,j)=>[114+193*i,170+(j-(n-1)/2)*Math.min(39,253/n)]));
    columns.slice(0,-1).forEach((col,i)=>col.forEach((p,j)=>columns[i+1].forEach((q,k)=>{
      if(Math.abs(p[1]-q[1])<118 || col.length===1 || columns[i+1].length===1) line(p,q,'#90f6ed35',1.7);
    })));
    const path=[0,1,4,1,0];
    for(let i=0;i<4;i++)line(columns[i][path[i]],columns[i+1][path[i+1]],accent,3);
    columns.forEach((col,i)=>col.forEach((p,j)=>{
      const on=j===path[i];
      dot(p,on?17:10,on?'#70fbe22e':'#74a9aa66');
      dot(p,on?7:4,on?'#ddfff8':accent);
    }));
  }
});
