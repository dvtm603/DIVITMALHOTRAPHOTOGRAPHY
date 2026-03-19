(function(){
  var images=[], current=0;
  var lb=document.createElement('div');
  lb.id='lb';
  lb.innerHTML='<div id="lb-bg"></div><button id="lb-close">&#x2715;</button><button id="lb-prev">&#8592;</button><button id="lb-next">&#8594;</button><div id="lb-wrap"><img id="lb-img" src="" alt=""/><div id="lb-spin"></div></div><div id="lb-count"></div>';
  document.body.appendChild(lb);
  var s=document.createElement('style');
  s.textContent='#lb{display:none;position:fixed;inset:0;z-index:9999;align-items:center;justify-content:center;}#lb.open{display:flex;}#lb-bg{position:absolute;inset:0;background:rgba(4,4,4,.96);cursor:zoom-out;}#lb-wrap{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;max-width:94vw;max-height:94vh;}#lb-img{max-width:94vw;max-height:92vh;object-fit:contain;display:block;opacity:0;transition:opacity .3s ease;}#lb-img.on{opacity:1;}#lb-spin{position:absolute;width:34px;height:34px;border:2px solid rgba(255,255,255,.12);border-top-color:#c8a84b;border-radius:50%;animation:lbspin .7s linear infinite;}#lb-img.on+#lb-spin{display:none;}@keyframes lbspin{to{transform:rotate(360deg);}}#lb-close{position:fixed;top:1.2rem;right:1.8rem;z-index:3;background:transparent;border:1px solid rgba(255,255,255,.2);color:#fff;width:38px;height:38px;font-size:.9rem;cursor:pointer;transition:border-color .3s,color .3s;line-height:38px;text-align:center;}#lb-close:hover{border-color:#c8a84b;color:#c8a84b;}#lb-prev,#lb-next{position:fixed;top:50%;transform:translateY(-50%);z-index:3;background:rgba(8,8,8,.5);border:1px solid rgba(255,255,255,.18);color:#fff;width:46px;height:46px;font-size:1.2rem;cursor:pointer;transition:border-color .3s,color .3s,background .3s;line-height:46px;text-align:center;}#lb-prev:hover,#lb-next:hover{border-color:#c8a84b;color:#c8a84b;background:rgba(8,8,8,.8);}#lb-prev{left:1rem;}#lb-next{right:1rem;}#lb-count{position:fixed;bottom:1.2rem;left:50%;transform:translateX(-50%);font-family:Space Mono,monospace;font-size:.5rem;letter-spacing:.2em;color:rgba(255,255,255,.35);z-index:3;}@media(max-width:600px){#lb-prev{left:.3rem;width:38px;height:38px;}#lb-next{right:.3rem;width:38px;height:38px;}}';
  document.head.appendChild(s);

  function open(i){current=i;lb.classList.add('open');document.body.style.overflow='hidden';load(i);}
  function close(){lb.classList.remove('open');document.body.style.overflow='';document.getElementById('lb-img').classList.remove('on');}
  function load(i){
    var img=document.getElementById('lb-img');
    img.classList.remove('on');
    img.src=images[i];
    img.onload=function(){img.classList.add('on');};
    document.getElementById('lb-count').textContent=(i+1)+' / '+images.length;
  }
  function prev(){current=(current-1+images.length)%images.length;load(current);}
  function next(){current=(current+1)%images.length;load(current);}

  document.getElementById('lb-bg').onclick=close;
  document.getElementById('lb-close').onclick=close;
  document.getElementById('lb-prev').onclick=function(e){e.stopPropagation();prev();};
  document.getElementById('lb-next').onclick=function(e){e.stopPropagation();next();};
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='ArrowLeft')prev();if(e.key==='ArrowRight')next();if(e.key==='Escape')close();});
  var tx=0;
  lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;});
  lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50){dx<0?next():prev();}});

  window.LB={register:function(els,srcs){var start=images.length;srcs.forEach(function(s){images.push(s);});els.forEach(function(el,i){el.style.cursor='zoom-in';el.addEventListener('click',function(){open(start+i);});});}};
})();
