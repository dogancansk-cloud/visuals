(function(){var d=document.getElementById('dsk-hk');if(!d)return;
// 3B sahne panelin üstündeki dokunuş ve tuşları almasın
['pointerdown','pointermove','pointerup','mousedown','touchstart','touchmove','touchend','wheel','contextmenu','dblclick'].forEach(function(e){d.addEventListener(e,function(x){x.stopPropagation()},{passive:true})});
addEventListener('keydown',function(e){if(!d.open)return;e.stopImmediatePropagation();if(e.key==='Escape')d.open=false},true);
d.querySelector('.x').onclick=function(){d.open=false};
d.addEventListener('toggle',function(){if(d.open&&window.goatcounter&&goatcounter.count)goatcounter.count({path:'hakkinda-'+d.dataset.ad,title:'Hakkında: '+d.dataset.baslik,event:true})});
})();
