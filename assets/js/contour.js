(function(){
  var t=document.querySelector('.ch-toggle'),l=document.getElementById('ch-links');
  if(!t||!l)return;
  function set(o){t.classList.toggle('open',o);l.classList.toggle('open',o);t.setAttribute('aria-expanded',o?'true':'false');t.setAttribute('aria-label',o?'Close menu':'Open menu');}
  t.addEventListener('click',function(){set(!l.classList.contains('open'));});
  l.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();
