(function(){
  var root=document.documentElement;
  function set(l){root.lang=l;document.querySelectorAll('[data-setlang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setlang===l)});try{localStorage.setItem('bwg-lang',l)}catch(e){}}
  var saved;try{saved=localStorage.getItem('bwg-lang')}catch(e){}
  set(saved||'id');
  document.addEventListener('click',function(e){var b=e.target.closest('[data-setlang]');if(b)set(b.dataset.setlang)});
})();
