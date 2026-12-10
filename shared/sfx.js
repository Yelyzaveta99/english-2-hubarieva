/* ===== Light sound effects (Web Audio API, no files, no voice) ===== */
(function(){
  if(window.SFX && window.SFX.__v) return;
  let AC=null, master=null, unlocked=false, muted=false;
  try{ muted = localStorage.getItem('lessonGameMuted')==='1'; }catch(e){}
  function ctx(){
    if(!AC){ const C=window.AudioContext||window.webkitAudioContext; if(!C) return null;
      AC=new C(); master=AC.createGain(); master.gain.value=muted?0:0.55; master.connect(AC.destination); }
    return AC;
  }
  function unlock(){ const ac=ctx(); if(!ac) return; if(ac.state==='suspended'){ try{ ac.resume(); }catch(e){} } unlocked=true; }
  ['pointerdown','mousedown','touchstart','keydown','click'].forEach(ev=>window.addEventListener(ev,unlock,{capture:true,passive:true}));
  function ok(){ const ac=ctx(); return ac && unlocked && !muted; }
  function tone(f,dur,type,vol,when,slideTo){
    if(!ok()) return; const t=AC.currentTime+(when||0);
    const o=AC.createOscillator(), g=AC.createGain();
    o.type=type||'sine'; o.frequency.setValueAtTime(f,t);
    if(slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol||0.2,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g).connect(master); o.start(t); o.stop(t+dur+0.05);
  }
  function noise(dur,vol,when,freq,type){
    if(!ok()) return; const t=AC.currentTime+(when||0);
    const buf=AC.createBuffer(1,Math.max(1,Math.floor(AC.sampleRate*dur)),AC.sampleRate), d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    const src=AC.createBufferSource(); src.buffer=buf;
    const flt=AC.createBiquadFilter(); flt.type=type||'bandpass'; flt.frequency.value=freq||1500;
    const g=AC.createGain(); g.gain.setValueAtTime(vol||0.1,t); g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    src.connect(flt).connect(g).connect(master); src.start(t);
  }
  const SFX={
    __v:1,
    correct(){ tone(784,.16,'triangle',.22,0); tone(1047,.18,'triangle',.22,.09); tone(1319,.34,'sine',.2,.18); tone(2637,.3,'sine',.05,.18); },
    wrong(){ tone(392,.16,'sine',.2,0,370); tone(311,.3,'sine',.18,.15,294); },
    fanfare(){ const n=[[523,0],[659,.14],[784,.28],[1047,.42],[784,.62],[1047,.76]]; n.forEach(([f,t],i)=>tone(f,i===n.length-1?.7:.22,'triangle',.2,t)); tone(1319,.7,'sine',.08,.76); },
    click(){ tone(880,.06,'sine',.12,0,1200); },
    flip(){ noise(.12,.12,0,2600,'bandpass'); tone(600,.06,'triangle',.06,0,900); },
    dice(){ for(let i=0;i<7;i++){ noise(.05,.12,i*.07+Math.random()*.02,1200+Math.random()*1500,'bandpass'); } },
    tick(){ tone(1200,.04,'sine',.06); },
    whoosh(){ noise(.45,.1,0,900,'bandpass'); },
    pop(){ tone(500,.09,'sine',.16,0,1000); },
    alarm(){ for(let i=0;i<3;i++){ tone(740,.1,'triangle',.1,i*.22); tone(587,.1,'triangle',.1,i*.22+.11); } },
    plane(){ noise(1.6,.07,0,500,'lowpass'); tone(110,.9,'sawtooth',.03,0,220); },
    night(){ tone(392,.5,'sine',.1,0); tone(294,.8,.4,'sine',.1); },
    setMuted(m){ muted=!!m; if(master) master.gain.value=muted?0:0.55; try{ localStorage.setItem('lessonGameMuted',muted?'1':'0'); }catch(e){} const b=document.getElementById('sfxMute'); if(b){ b.textContent=muted?'🔇':'🔊'; b.setAttribute('aria-label',muted?'Sound off':'Sound on'); } },
    isMuted(){ return muted; },
    unlocked(){ return unlocked; }
  };
  window.SFX=SFX;
  function addBtn(){
    if(document.getElementById('sfxMute')) return;
    const own=document.getElementById('muteBtn');
    if(own){ // the game already has its own mute button: use it
      own.id='sfxMute';
      own.addEventListener('click',e=>{ e.stopPropagation(); unlock(); SFX.setMuted(!muted); if(!muted) SFX.click(); });
      SFX.setMuted(muted); return;
    }
    const b=document.createElement('button'); b.id='sfxMute'; b.type='button';
    b.textContent=muted?'🔇':'🔊'; b.title='Sound on/off';
    b.style.cssText='position:fixed;bottom:10px;left:10px;z-index:99999;width:46px;height:46px;border-radius:50%;border:3px solid rgba(255,255,255,.85);background:rgba(20,30,60,.55);color:#fff;font-size:22px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 3px 8px rgba(0,0,0,.3)';
    b.addEventListener('click',e=>{ e.stopPropagation(); unlock(); SFX.setMuted(!muted); if(!muted) SFX.click(); });
    document.body.appendChild(b);
  }
  if(document.body) addBtn(); else document.addEventListener('DOMContentLoaded',addBtn);
})();
