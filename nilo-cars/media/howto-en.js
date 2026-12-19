(function(){var v=document.getElementById('htx-v'),b=document.querySelector('.htx .htx-play');if(!v||!b)return;
var box=v.parentElement;
b.addEventListener('click',function(){v.play();});
v.addEventListener('play',function(){box.classList.add('is-playing');b.hidden=true;});
v.addEventListener('ended',function(){box.classList.remove('is-playing');b.hidden=false;v.currentTime=0;});
})();
