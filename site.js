(function(){
var b=document.getElementById('burger'),m=document.getElementById('mnav');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});}
var dd=document.querySelector('.dd button');
if(dd){dd.addEventListener('click',function(){var p=dd.parentNode;var o=p.classList.toggle('open');dd.setAttribute('aria-expanded',o?'true':'false');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.parentNode.classList.remove('open');dd.setAttribute('aria-expanded','false');}});}
})();