/* Englink · khởi chạy từng trang. Mỗi HTML khai báo window.EL_PAGE = {mode, id}:
   home   → index.html  : khung + bản đồ sách (ô nào có trang thì bấm được)
   lesson → lesson-e.html: các phần mở đầu của Bài E (định tuyến #s-<id>)
   single → unit-N.html / test-a.html: đúng một bài */
var PAGE=window.EL_PAGE||{mode:"home"};
var lib=document.getElementById("lib");
var SB;
if(PAGE.mode==="lesson"){
  LIE[0].sub=LIE[0].sub.filter(function(y){return !y[3]&&y[0]!=="dtest"});
}
SB=LIE[0].sub;
var CHEV='<svg><use href="#i-chev"/></svg>';

function sectionHTML(y,o){
  return '<div class="card ovp"><button class="bk" type="button" '+o.back+'>'+CHEV+o.backLabel+'</button>'
   +'<div class="sh2"><span class="n">'+o.num+'</span><h2>'+esc(y[1])+'</h2></div><p>'+esc(y[2]||"")+'</p>'
   +'<button class="btn present" type="button" data-pr="'+y[0]+'" style="margin:4px 0 14px">\u25b6 Trình chiếu</button>'
   +'<div id="sec-body">'+(CONTENT["ie-"+y[0]]||'<div class="soon">Nội dung sẽ được thêm vào đây.</div>')+'</div></div>'+(o.nav||"");
}

function renderHome(){
  lib.innerHTML='<div class="card ovp"><div class="sh2"><h2>Englink \u00b7 Phát âm và tiếng Anh hằng ngày</h2></div>'
    +'<p>Chọn một phần để bắt đầu.</p>'
    +lcard("\ud83d\udcd8","Bài E \u00b7 Các phần mở đầu","Cách dùng sách \u00b7 IPA \u00b7 nguyên âm \u00b7 phụ âm \u00b7 luyện nói","lesson")
    +lcard("\ud83d\udcdd","Bài kiểm tra chẩn đoán","Test A","dtest")+'</div>'
    +'<div class="card ovp"><div id="sec-body">'+CONTENT["ie-map"]+'</div></div>';
  [].forEach.call(lib.querySelectorAll(".mp-t"),function(b){
    if(!PAGES[b.dataset.s]){b.classList.add("mp-soon");b.setAttribute("aria-disabled","true");b.title="Sắp có"}
  });
}

function renderSingle(){
  var y=SB.filter(function(z){return z[0]===PAGE.id})[0];
  if(!y){lib.innerHTML='<div class="card ovp"><div class="soon">Không tìm thấy bài này.</div></div>';return}
  var isU=/^u\d+$/.test(y[0]),nav="";
  if(isU){
    var i=UNIT_ORDER.indexOf(y[0]),pv=UNIT_ORDER[i-1],nx=UNIT_ORDER[i+1];
    nav='<div class="pn"><button class="btn-o pv" type="button" data-href="'+(pv?BASE+PAGES[pv]:BASE+"index.html")+'">Trước</button>'
      +(nx?'<button class="btn nx" type="button" data-href="'+BASE+PAGES[nx]+'">Tiếp</button>':'')+'</div>';
  }
  lib.innerHTML=sectionHTML(y,{back:'data-href="'+BASE+'index.html"',backLabel:isU?"Bản đồ sách":"Trang chủ",num:isU?y[0].slice(1):"\ud83d\udcdd",nav:nav});
}

function renderLesson(){
  var id=(location.hash.match(/^#s-(\w+)$/)||[])[1],i=SB.findIndex(function(y){return y[0]===id});
  if(i<0){
    lib.innerHTML='<div class="card ovp"><button class="bk" type="button" data-href="'+BASE+'index.html">'+CHEV+'Trang chủ</button>'
      +'<div class="sh2"><h2>Bài E \u00b7 Phát âm và tiếng Anh hằng ngày</h2></div><p>'+SB.length+' phần, học lần lượt theo thứ tự.</p>'
      +'<button class="btn present" type="button" data-pr="1" style="margin:4px 0 14px">\u25b6 Trình chiếu tất cả</button>'
      +SB.map(function(y,j){return lcard(j+1,y[1],y[2]||"",y[0])}).join("")+'</div>';
  }else{
    var y=SB[i],pv=SB[i-1],nx=SB[i+1];
    lib.innerHTML=sectionHTML(y,{back:'data-s=""',backLabel:"Bài E",num:i+1,
      nav:'<div class="pn"><button class="btn-o pv" type="button" data-s="'+(pv?pv[0]:"")+'">Trước</button>'+(nx?'<button class="btn nx" type="button" data-s="'+nx[0]+'">Tiếp</button>':'')+'</div>'});
  }
  window.scrollTo(0,0);
}

function render(){
  if(PAGE.mode==="home")renderHome();
  else if(PAGE.mode==="lesson")renderLesson();
  else renderSingle();
}

lib.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;
  if(b.dataset.pr){presentE(b.dataset.pr==="1"?null:b.dataset.pr);return}
  var nav=b.classList.contains("lc")||b.classList.contains("bk")||b.classList.contains("pv")||b.classList.contains("nx");
  if(!nav)return;
  if(b.dataset.href){location.href=b.dataset.href;return}
  if(PAGE.mode==="home"){var t=PAGES[b.dataset.s];if(t)location.href=BASE+t;return}
  if(PAGE.mode==="lesson"&&b.dataset.s!==undefined){
    try{location.hash=b.dataset.s?"s-"+b.dataset.s:"";if(!b.dataset.s)history.replaceState(null,"",location.pathname+location.search)}catch(err){}
    render();
  }
});
window.addEventListener("hashchange",function(){if(PAGE.mode==="lesson")render()});
render();
