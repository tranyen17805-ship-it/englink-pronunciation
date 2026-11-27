/* Tiện ích giao diện (tự co ô điền chữ, giữ ký hiệu IPA) */

/* Auto-fit answer inputs (.gap-in) so the full answer is always visible */
(function(){
  var cv=document.createElement("canvas").getContext("2d");
  function fit(i){
    try{
      var v=i.value;
      if(!v){if(i._fw){i.style.removeProperty("width");i._fw=0}i._fv="";return}
      var cs=getComputedStyle(i),key=v+"|"+cs.fontSize+"|"+cs.fontWeight+"|"+cs.fontFamily;
      if(i._fk===key)return;i._fk=key;
      cv.font=(cs.fontStyle||"normal")+" "+cs.fontWeight+" "+cs.fontSize+" "+cs.fontFamily;
      var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+(parseFloat(cs.borderLeftWidth)||0)+(parseFloat(cs.borderRightWidth)||0);
      var w=Math.ceil(cv.measureText(v).width+pad+10);
      i.style.setProperty("width",w+"px","important");i.style.setProperty("max-width","100%","important");i._fw=1;
    }catch(e){}
  }
  function run(){[].forEach.call(document.querySelectorAll("input.gap-in"),fit)}
  document.addEventListener("input",function(e){if(e.target&&e.target.classList&&e.target.classList.contains("gap-in"))fit(e.target)},true);
  setInterval(run,250);
  window.addEventListener("resize",function(){[].forEach.call(document.querySelectorAll("input.gap-in"),function(i){i._fk=""});run()});
})();


/* Keep IPA symbols exact (lowercase) inside headings/tags that are CSS-uppercased */
(function(){
  var RE=/\/([^\s\/<>]{1,10})\//g,busy=0,t=null;
  function fix(root){
    if(busy)return;busy=1;
    try{
      var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT,null),list=[],n;
      while((n=w.nextNode())){
        var p=n.parentElement;if(!p)continue;
        if(!n.nodeValue||n.nodeValue.indexOf("/")<0)continue;
        if(/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT)$/.test(p.tagName))continue;
        if(p.classList&&p.classList.contains("ipa-n"))continue;
        RE.lastIndex=0;if(!RE.test(n.nodeValue))continue;
        if(getComputedStyle(p).textTransform!=="uppercase")continue;
        list.push(n);
      }
      list.forEach(function(n){
        var txt=n.nodeValue,fr=document.createDocumentFragment(),last=0,m;RE.lastIndex=0;
        while((m=RE.exec(txt))){
          if(m.index>last)fr.appendChild(document.createTextNode(txt.slice(last,m.index)));
          var sp=document.createElement("span");sp.className="ipa-n";sp.textContent=m[0];fr.appendChild(sp);last=m.index+m[0].length;
        }
        if(last<txt.length)fr.appendChild(document.createTextNode(txt.slice(last)));
        n.parentNode.replaceChild(fr,n);
      });
    }catch(e){}
    busy=0;
  }
  function later(){clearTimeout(t);t=setTimeout(function(){fix()},120)}
  if(document.readyState!=="loading")fix();else document.addEventListener("DOMContentLoaded",function(){fix()});
  new MutationObserver(function(ms){
    for(var i=0;i<ms.length;i++){if(ms[i].addedNodes.length){later();return}}
  }).observe(document.documentElement,{childList:true,subtree:true});
})();
