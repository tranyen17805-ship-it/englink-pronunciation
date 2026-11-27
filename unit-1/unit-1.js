/* Bài 1 · /iː/ sheep — nội dung + audio + ảnh riêng của Bài 1 */
Object.assign(TRK,{a5:"a5.mp3",a6:"a6.mp3",a7:"a7.mp3",a8:"a8.mp3",a9:"a9.mp3",a10:"a10.mp3",a11:"a11.mp3"});
/* ===== UNIT 1 · /iː/ sheep ===== */
var U1_IMG={tea:"tea.jpg",mouth:"mouth.jpg",lips:"lips.jpg",w1:"w1-1e3ff6.jpg",w4:"w4-01be73.jpg",w2:"w2-6976db.jpg",w5:"w5-609df2.jpg",w3:"w3-8256cd.jpg",w6:"w6-a7190a.jpg"};

function sylRow(spec,pat){
  pat=String(pat).replace(/[^Oo]/g,"");var k=0,out=[];
  String(spec).trim().split(/\s+/).forEach(function(tok){
    var lead=(tok.match(/^[‘“"(]+/)||[""])[0];tok=tok.slice(lead.length);
    var trail=(tok.match(/[.,?!’”":;)]+$/)||[""])[0];tok=tok.slice(0,tok.length-trail.length);
    var mult=1,mm=tok.match(/\{(\d+)\}$/);if(mm){mult=+mm[1];tok=tok.slice(0,mm.index)}
    var parts=tok.split("|");
    if(mult>1){
      var d="";for(var q=0;q<mult;q++){var bb=pat.charAt(k++)==="O";d+='<i class="u-c '+(bb?"u-cb":"u-cs")+'"></i>'}
      out.push('<span class="u-sy"><span class="u-sy-t">'+lead+tok+trail+'</span><span class="u-dots">'+d+'</span></span>');return;
    }
    parts.forEach(function(p,j){
      var big=pat.charAt(k++)==="O",last=j===parts.length-1;
      out.push('<span class="u-sy'+(last?'':' j')+'"><span class="u-sy-t">'+(j===0?lead:'')+(big?'<u>'+p+'</u>':p)+(last?trail:'')+'</span><i class="u-c '+(big?'u-cb':'u-cs')+'"></i></span>');
    });
  });
  if(k!==pat.length&&window.console)console.warn("sylRow mismatch",spec,k,pat.length);
  return '<span class="u-sylrow">'+out.join("")+'</span>';
}
function u1Slides(){
  function trk(k,l){return '<div class="dt-aud"><b>\ud83d\udd0a '+l+'</b><button type="button" class="btn-o" data-trk="'+k+'">\u25b6 Nghe</button></div>'}
  function sp(w){return '<button type="button" class="va-say" data-ia-say="'+w.replace(/<[^>]+>/g,"")+'" aria-label="Listen">\u25b6</button>'}
  function im(k,l){return U1_IMG[k]?'<img class="va-im" src="'+U1_IMG[k]+'" alt="">':'<div class="va-ph">'+l+'</div>'}
  function H(t,s){t=t.replace(/\/[^\s\/<>]{1,8}\//g,'<span class="ipa-n">$&</span>');return '<h3 class="va-h">'+t+'</h3>'+(s?'<p class="va-sub">'+s+'</p>':'')}
  function bar(a,b){return '<div class="va-bar"><button type="button" class="btn-o" data-sd="'+a+'">Kiểm tra</button><button type="button" class="btn-o" data-sd="'+b+'">Hiện đáp án</button><span class="va-sc"></span></div>'}
  function sel(a,o){return '<select class="fz-s" data-a="'+a+'" aria-label="gap"><option value="">?</option>'+o.map(function(x){return '<option>'+x+'</option>'}).join("")+'</select><span class="fz-k"></span>'}
  function nt(en,vi){return '<div class="u10n"><b>📝 Note</b><p>'+en+'</p>'+(vi?'<p class="u10v">'+vi+'</p>':'')+'</div>'}
  var S=[];function add(i,h,c,t){S.push([h,c||"",t,i])}
  var W=[["sheep","Look out for that <u>sheep</u>."],["leak","Stop it <u>leak</u>ing!"],["cheeks","What lovely <u>cheeks</u>!"],["peel","This <u>peel</u>’s got vitamin C in it."],["bean","Throw out that <u>bean</u>."],["leave","He’s going to <u>leave</u>."]];
  var IM=["w1","w4","w2","w5","w3","w6"];
  add(-1,'<div class="va-ttl"><span class="va-chip">Phần A · Bài 1 / 50</span><h3 class="va-h va-big">/iː/</h3><p class="va-sub2">sheep</p></div>',"va-t0","Unit 1");
  add(0,'<div class="u-two u-dlg"><div>'+H("Unit 1 · /iː/ sheep")+'<div class="u-dia"><p>– Do you like your t<b>ea</b> sw<b>ee</b>t? '+sp("Do you like your tea sweet?")+'</p><p>– Yes. Thr<b>ee</b> sugars, pl<b>ea</b>se. '+sp("Yes. Three sugars, please.")+'</p></div></div><div class="u-pic">'+im("tea","Ảnh: ấm trà")+'</div></div>',"u-s","Example");
  add(0,'<div class="u-two"><div>'+H("1 · Target sound /iː/")+'<ul class="u-cmd"><li>Open your mouth very little.</li><li>/iː/ is a long sound.</li><li>Listen and repeat: /iː/ '+sp("ee")+'</li></ul>'+trk("a5","A5 · Target sound /iː/")+'</div><div class="u-pic">'+im("mouth","Ảnh: miệng/lưỡi")+im("lips","Ảnh: môi")+'</div></div>',"u-s","Target sound");
  function pic(i,x){return '<div class="u-bigpic">'+(U1_IMG[IM[i]]?'<img class="va-im" src="'+U1_IMG[IM[i]]+'" alt="'+x[0]+'">':'<div class="va-ph">Ảnh: '+x[0]+'</div>')+'</div>'}
  add(1,H("2a · Sound /iː/ words","Listen and repeat the words.")+'<div class="u6g">'+W.map(function(x,i){return '<div class="u6c">'+(U1_IMG[IM[i]]?'<img class="u6i" src="'+U1_IMG[IM[i]]+'" alt="'+x[0]+'">':'<div class="va-ph">Ảnh: '+x[0]+'</div>')+'<div class="u6t"><span class="u6w">'+x[0]+'</span>'+ipaTag(x[0])+sp(x[0])+'</div></div>'}).join("")+'</div>'+trk("a6","A6 · Listen and repeat the words"),"u-s","2a · Words");
  add(1,H("2b + 2c · Sentences and stress","Listen to the sentences. Underlined = louder and slower.")+'<div class="sbsg">'+W.map(function(x,i){var r=i%2,im=U1_IMG[IM[i]]?'<img class="sbsi" src="'+U1_IMG[IM[i]]+'" alt="'+x[0]+'">':'',tx='<div class="sbsx"><b class="sbsw">'+x[0]+'</b><span class="u-st">'+x[1]+'</span></div>';return '<div class="sbsc'+(r?' r':'')+'">'+(r?sp(x[1])+tx+im:im+tx+sp(x[1]))+'</div>'}).join("")+'</div>'+trk("a7","A7 · Listen to the sentences"),"u-s","2b + 2c · Sentences");
  add(1,H("2d · Listen again and repeat","Say each sentence 3 times.")+W.map(function(x){return '<div class="u-sr"><span class="u-st">'+x[1]+'</span>'+sp(x[1])+'<span class="u-x3"><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></span></div>'}).join("")+trk("a7","A7 · Listen to the sentences"),"u-s","2d · Repeat");
  var ICO={cheese:"🧀",beef:"🥩",tea:"🍵",eat:"🍽️",meal:"🍲",three:"3️⃣",cheap:"🏷️",please:"🙏",me:"🙋",Peter:"👦",people:"👥",Edam:"🧀",evening:"🌇",Eastfield:"📍",biscuit:"🍪",cheesecake:"🍰",Janine:"👩",repeat:"🔁"};
  function wl(a){return a.map(function(w){var k=w.replace(/<[^>]+>/g,""),ic=ICO[k]?'<span class="va-ic" aria-hidden="true">'+ICO[k]+'</span>':'';return '<div class="va-t">'+ic+'<span class="va-w">'+w+'</span>'+ipaTag(w)+sp(w)+'</div>'}).join("")}
  add(2,H("3a · Practise /iː/","Read the words aloud.")+'<h4 class="u-h4">One syllable</h4><div class="va-tiles u-w5">'+wl(["cheese","beef","tea","eat","meal","three","cheap","please","me"])+'</div>',"u-s","3a · Words 1");
  add(2,H("3a · Practise /iː/","Read the words aloud.")+'<h4 class="u-h4">Two syllables · stress on the 1st</h4><div class="va-tiles u-w5">'+wl(["<b>Pe</b>ter","<b>peo</b>ple","<b>E</b>dam","<b>eve</b>ning","<b>East</b>field","<b>bis</b>cuit","<b>cheese</b>cake"])+'</div><h4 class="u-h4">Two syllables · stress on the 2nd</h4><div class="va-tiles u-w5">'+wl(["Ja<b>nine</b>","re<b>peat</b>"])+'</div>',"u-s","3a · Words 2");
  var OPT=["cheese","Peter","eat","please","tea","beef","three","me","teas"];
  var DL=[["CHRISTINA",["What would you like to eat, ",[1,"Peter"],"? The cheese sandwiches are the cheapest."]],["PETER",["Er… mmm… oh, a ",[2,"cheese"]," sandwich, please, Christina."]],["CHRISTINA",["Cheese… mmm Janine? Would you like a ",[3,"beef"]," sandwich or a cheese sandwich?"]],["JANINE",["A cheese sandwich, ",[4,"please"],"."]],["PETER",["What about you, Christina? Would you like cheese or ",[5,"beef"],"?"]],["WAITRESS",["Are you all ready to order? What would you like to ",[6,"eat"],"?"]],["CHRISTINA",["Er, we’ll have one beef sandwich, two cheese sandwiches and, mmm, ",[7,"tea"]," for me."]],["JANINE",["Tea for ",[8,"me"]," too, please."]],["PETER",["Yes, make that three ",[9,"teas"],", please."]],["WAITRESS",["(writing down the order) One beef sandwich, two cheese sandwiches and ",[10,"three"]," teas."]]];
  function dl(a,b,full){return '<div class="u-dl">'+DL.slice(a,b).map(function(l){return '<p class="u-d"><b>'+l[0]+':</b> '+l[1].map(function(p){return typeof p==="string"?p:(full?'<span class="u-ans">'+p[1]+'</span>':'<sup>'+p[0]+'</sup>'+sel(p[1],OPT))}).join("")+'</p>'}).join("")+'</div>'}
  var box='<div class="u-box">'+["cheese","Peter","eat","please","tea","beef","three","me","teas","beef"].map(function(w){return '<span>'+w+'</span>'}).join("")+'</div>';
  var bank='<div class="bank dnd u-bank">'+["cheese","Peter","eat","please","tea","beef","three","me","teas","beef"].map(function(w){return '<span class="chip">'+w+'</span>'}).join("")+'</div>';
  add(2,'<div class="va-x">'+H("3b · Fill the gaps (1–5)","In a café: ‘It’s cheaper to eat at Marguerite’s’")+box+bank+dl(0,5)+bar("fchk","fshow")+trk("a8","A8 · Listen to the dialogue")+'</div>',"u-s","3b · Gaps 1–5");
  add(2,'<div class="va-x">'+H("3b · Fill the gaps (6–10)","Kéo từ vào chỗ trống, hoặc chạm từ rồi chạm vào chỗ trống.")+box+bank+dl(5,10)+bar("fchk","fshow")+trk("a8","A8 · Listen to the dialogue")+'</div>',"u-s","3b · Gaps 6–10");
  add(2,H("3c · Listen again to check","Read the dialogue aloud. Record your voice.")+dl(0,10,1)+trk("a8","A8 · Listen again to check"),"u-s u-sm","3c · Check");
  add(3,H("4a · Intonation of questions with ‘or’","Listen and repeat. The voice goes down at the end \u2198")+["Would you like veal or beef?","Would you like coffee or tea?","Would you like coffee, tea or milk?"].map(function(q){return '<div class="u-sr"><span class="u-st">'+q+' <i>\u2198</i></span>'+sp(q)+'</div>'}).join("")+nt("Intonation is the voice going up or down. This movement up or down begins on the most important word in a phrase or sentence. In questions with ‘or’, the intonation usually goes down at the end.","Ngữ điệu là giọng lên hoặc xuống. Sự lên/xuống bắt đầu từ từ quan trọng nhất trong cụm hoặc câu. Với câu hỏi có ‘or’, giọng thường xuống ở cuối câu.")+trk("a9","A9 · Listen and repeat"),"u-s","4a · Intonation");
  add(3,'<div class="u-two"><div>'+H("4b · Role play","Work in a group of 4–5. Take turns to be the waiter.")+'<ul class="u-cmd"><li>Ask: Would you like … or …?</li><li>One person gives the order.</li><li>The waiter repeats the order.</li></ul>'+nt("Use the menu to practise in a group of four or five. If possible, also practise using other menus. In an expensive restaurant, the waiter or waitress can be more formal, saying “Good evening” before asking for the order.","Nhà hàng sang trọng: người phục vụ nói trang trọng hơn, chào “Good evening” trước khi hỏi món.")+'</div><div class="u-menu"><b>EASTFIELD RESTAURANT</b><h4>MENU</h4><i>Soup</i><p>leek soup or pea soup</p><i>Meat</i><p>veal or beef</p><i>Vegetables</i><p>beans or peas</p><i>Sweets</i><p>cheesecake or ice cream or peaches</p><i>Drinks</i><p>coffee or tea</p><i>Biscuits and Cheese</i><p>Edam cheese or Brie</p></div></div>',"u-s","4b · Role play");
  (function(){
    var D=[["W","Would you like l<b>ee</b>k soup or p<b>ea</b> soup?","Would you like leek soup or pea soup?"],["G","P<b>ea</b> soup, pl<b>ea</b>se.","Pea soup, please."],["W","Would you like v<b>ea</b>l or b<b>ee</b>f?","Would you like veal or beef?"],["G","B<b>ee</b>f, pl<b>ea</b>se.","Beef, please."],["W","Would you like coffee or t<b>ea</b>?","Would you like coffee or tea?"],["G","T<b>ea</b>, pl<b>ea</b>se.","Tea, please."],["W","So that’s p<b>ea</b> soup, b<b>ee</b>f and t<b>ea</b>. Right?","So that’s pea soup, beef and tea. Right?"],["G","Yes, pl<b>ea</b>se. Thank you!","Yes, please. Thank you!"]];
    add(3,'<div class="u-two u-dlg"><div>'+H("4b · Role play · Sample","W = waiter · G = guest. Listen and repeat the model dialogue.")+'<div class="u-dia u8">'+D.map(function(x){return '<p><span class="u8s u8'+x[0]+'">'+x[0]+'</span><span class="u8t">'+x[1]+'</span>'+sp(x[2])+'</p>'}).join("")+'</div></div></div>',"u-s","4b · Sample");
  })();
  var NA=[["Japan","Japanese"],["Nepal","Nepalese"],["Vietnam","Vietnamese"],["China","Chinese"],["Bali","Balinese"],["Malta","Maltese"],["Portugal","Portuguese"],["Lebanon","Lebanese"]],NO=["Lebanese","Nepalese","Portuguese","Chinese","Vietnamese","Maltese","Japanese","Balinese"];
  (function(){
    var CL=["China","Bali","Malta","Portugal","Lebanon","Japan","Nepal","Vietnam"],NL=["Vietnamese","Maltese","Balinese","Japanese","Chinese","Nepalese","Lebanese","Portuguese"];
    var ANS=NA.map(function(n){return n[0]+":"+n[1]}).join("|");
    function star(cx,cy,r,rot){var p=[],i,an;for(i=0;i<10;i++){an=Math.PI/180*(rot+i*36);var rr=i%2?r*.382:r;p.push((cx+rr*Math.cos(an)).toFixed(2)+","+(cy+rr*Math.sin(an)).toFixed(2))}return '<polygon points="'+p.join(" ")+'" fill="#ffde00"/>'}
    var FG={
      China:'<rect width="30" height="20" fill="#de2910"/>'+star(5.5,5.5,3.2,-90)+star(10.5,2.5,1,-70)+star(12.5,5,1,-50)+star(12.5,8,1,-20)+star(10.5,10.5,1,-0),
      Bali:'<rect width="30" height="10" fill="#e70011"/><rect y="10" width="30" height="10" fill="#fff"/>',
      Malta:'<rect width="15" height="20" fill="#fff"/><rect x="15" width="15" height="20" fill="#cf142b"/><rect x="2.3" y="2" width="4.4" height="1.6" fill="#b9bcc2"/><rect x="3.7" y="0.7" width="1.6" height="4.4" fill="#b9bcc2"/>',
      Portugal:'<rect width="12" height="20" fill="#046a38"/><rect x="12" width="18" height="20" fill="#da291c"/><circle cx="12" cy="10" r="3.6" fill="#ffe000"/><circle cx="12" cy="10" r="2" fill="#da291c"/><circle cx="12" cy="10" r="1" fill="#fff"/>',
      Lebanon:'<rect width="30" height="20" fill="#fff"/><rect width="30" height="5" fill="#ed1c24"/><rect y="15" width="30" height="5" fill="#ed1c24"/><polygon points="15,5.2 11.2,12.2 18.8,12.2" fill="#00a651"/><polygon points="15,7.5 10.2,14 19.8,14" fill="#00a651"/><rect x="14.4" y="13.6" width="1.2" height="1.4" fill="#6b3d1e"/>',
      Japan:'<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
      Nepal:'<rect width="30" height="20" fill="#fff"/><polygon points="3,1 21,10.2 10.5,10.2 21,19 3,19" fill="#dc143c" stroke="#003893" stroke-width="1.3" stroke-linejoin="round"/><circle cx="8" cy="7.6" r="1.4" fill="#fff"/><circle cx="8" cy="14.4" r="1.7" fill="#fff"/>',
      Vietnam:'<rect width="30" height="20" fill="#da251d"/>'+star(15,10.6,6.2,-90)
    };
    function fl(v){return FG[v]?'<span class="u9f"><svg viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">'+FG[v]+'</svg></span>':''}
    function it(sd,v){return '<button type="button" class="u9i" data-s="'+sd+'" data-v="'+v+'">'+(sd==="c"?fl(v):"")+'<span class="u9t">'+v+'</span></button>'}
    add(3,'<div class="u9" data-ans="'+ANS+'">'+H("4c · Word stress · nationalities","Nối nước với quốc tịch đúng: bấm một nước rồi bấm một quốc tịch, hoặc kéo từ nước sang quốc tịch.")+nt("Note the stress on the last syllable.","Chú ý trọng âm rơi vào âm tiết cuối của các từ quốc tịch đuôi -ese (ví dụ: Chinese, Japanese).")
      +'<div class="u9c"><div class="u9col"><div class="u9h">Countries</div>'+CL.map(function(v){return it("c",v)}).join("")+'</div><div class="u9col"><div class="u9h">Nationalities</div>'+NL.map(function(v){return it("n",v)}).join("")+'</div><svg class="u9svg" aria-hidden="true"></svg></div>'
      +'<div class="u9bar"><button type="button" class="btn-o" data-u9="chk">Kiểm tra</button><button type="button" class="btn-o" data-u9="show">Hiện đáp án</button><button type="button" class="btn-o" data-u9="clr">Xóa nối</button><span class="u9sc"></span></div>'
      +trk("a10","A10 · Listen to the sentences about these countries")+'</div>',"u-s","4c · Nationalities");
  })();
  add(3,H("4d · Moving stress","Listen and respond, like the example.")+'<div class="u-ex"><span>Example</span> Is this bread from Beirut?<br><b>Yes, it’s Lebanese. It’s Lebanese bread.</b> '+sp("Yes, it’s Lebanese. It’s Lebanese bread.")+'</div>'+nt("The stress of these ‘-ese’ nationalities changes if the next word is strongly stressed.","Trọng âm của các từ quốc tịch -ese thay đổi khi từ đứng sau được nhấn mạnh (ví dụ: Chinese → Chinese tea).")+["Yes, it’s Chinese. It’s Chinese tea.","Yes, it’s Japanese. It’s Japanese seaweed.","Yes, it’s Balinese. It’s Balinese ice cream.","Yes, it’s Vietnamese. It’s Vietnamese rice."].map(function(a,i){return '<div class="u-rr"><b>'+(i+1)+'</b><button type="button" class="btn-o" data-sd="rev">Answer</button><span class="rv" hidden>'+a+' '+sp(a)+'</span></div>'}).join("")+trk("a11","A11 · Listen and respond"),"u-s","4d · Respond");
  add(3,'<div class="u-rr2">'+H("5 · Spelling","Look back at this unit. How do we write /iː/?")+'<button type="button" class="btn-o" data-sd="rev">Answer</button><div class="rv" hidden><div class="va-tiles u-sp"><div class="va-t"><span class="va-ipa">ee</span><span class="va-w">three, sweet</span></div><div class="va-t"><span class="va-ipa">ea</span><span class="va-w">eat, speak</span></div><div class="va-t"><span class="va-ipa">e</span><span class="va-w">be, these</span></div><div class="va-t"><span class="va-ipa">i</span><span class="va-w">policeman</span></div><div class="va-t"><span class="va-ipa">eo</span><span class="va-w">people</span></div><div class="va-t"><span class="va-ipa">ei</span><span class="va-w">ceiling</span></div><div class="va-t"><span class="va-ipa">ie</span><span class="va-w">piece</span></div></div></div></div>',"u-s","5 · Spelling");
  return S;
}
(function(){
  var L=u1Slides();UC[1]=[0,1,2,3].map(function(k){return L.filter(function(x){return x[3]===k}).map(function(x){return '<div class="u-card">'+x[0]+'</div>'}).join("")});
  CONTENT["ie-u1"]=uFrame(UN[0]);CONTENT["ie-all-u1"]=CONTENT["ie-u1"];
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("[data-sd]");if(!t)return;var a=t.dataset.sd,bx=t.closest(".va-x");
    if(a==="rev"){var r=t.parentElement.querySelector(".rv");if(r){r.hidden=!r.hidden;var pl=t.parentElement.querySelector(".u-pl");if(pl)pl.hidden=!r.hidden;t.textContent=r.hidden?"Answer":"Hide"}return}
    if(!bx)return;
    if(a==="fchk"){var ss=[].slice.call(bx.querySelectorAll(".fz-s")),ok=0;ss.forEach(function(s){var g=s.value===s.dataset.a;if(g)ok++;s.classList.toggle("ok",g);s.classList.toggle("no",!g);var w=s.nextElementSibling,k=w;if(w&&w.classList&&w.classList.contains("chips-sel")){w.classList.toggle("ok",g);w.classList.toggle("no",!g);k=w.nextElementSibling}if(k)k.textContent=g?"\u2713":"\u2717 "+s.dataset.a});bx.querySelector(".va-sc").textContent=ok+"/"+ss.length+" đúng"}
    else if(a==="frst"){[].forEach.call(bx.querySelectorAll(".fz-s"),function(s){s.value="";s.classList.remove("ok","no");var w=s.nextElementSibling,k=w;if(w&&w.classList&&w.classList.contains("chips-sel")){var i=w.querySelector("input.gap-in");if(i){i.value="";i.dataset.m=""}w.classList.remove("ok","no");k=w.nextElementSibling}if(k)k.textContent=""});[].forEach.call(bx.querySelectorAll(".bank .chip"),function(h){h.classList.remove("used")});bx.querySelector(".va-sc").textContent=""}
    else if(a==="fshow"){[].forEach.call(bx.querySelectorAll(".fz-s"),function(s){s.value=s.dataset.a;s.classList.add("ok");s.classList.remove("no");var k=s.nextElementSibling;if(k&&k.classList&&k.classList.contains("chips-sel"))k=k.nextElementSibling;if(k)k.textContent="\u2713"});bx.querySelector(".va-sc").textContent=""}
  });
})();


