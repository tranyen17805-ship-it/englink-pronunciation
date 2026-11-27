/* Bài kiểm tra chẩn đoán (Test A) — nội dung + audio riêng */
var DT_AUDIO={s1:"s1.mp3",s2:"s2.mp3",s3:"s3.mp3"};var DT_LINK={"s1": "https://claude.ai/artifact/Dzwy1o8N7w83yqGLetiwKG", "s2": "https://claude.ai/artifact/Dzwy1o8N7w83yqGLetiwKG", "s3": "https://claude.ai/artifact/Dzwy1o8N7w83yqGLetiwKG"};
var DT_S1=[["1a","1b","2a","2b","2c","3a","3b","4a","4b","5a","5b","5c"],["6a","6b","7a","7b","7c","8a","8b","9a","9b","10a","10b","11a","11b"],["12a","12b","13a","13b","14a","14b","14c","14d","15a","15b","16a","16b","16c"],["17a","17b","18a","18b","19a","19b","20a","21a","22a","22b","23a","23b","24a"]];
var DT_SAME=["1a","5c","8b","9b","12b","15b","17b","18b","19b","24a"];
var DT_S2=["u","d","d","u","u","u","d","d","u","d"];
var DT_S3=[["nowhere","birthday","mistake","toilet","postcard"],["guitar","eighteen","today","machine","English"],["away","brother","breakfast","frightened","valley"],["comfortable","vegetables","photograph","lemonade","minimal"],["telephoning","supermarket","conversation","exercises","helicopter"]];
var DT_A3=[2,4,0,3,2];
function dtAud(k,l){var u=DT_AUDIO[k];return '<div class="dt-aud"><b>\ud83d\udd0a '+l+'</b>'+(u?'<audio controls preload="none" src="'+u+'"></audio>':(DT_LINK[k]?'<a class="btn-o" target="_blank" href="'+DT_LINK[k]+'">▶ Mở trang audio</a>':'<span>Chưa có audio</span>'))+'</div>'}
function dtCell(v,l){return '<button type="button" class="dt-c" data-v="'+v+'" aria-label="'+l+'"></button>'}
function dtT1(ids){return '<table class="dt-t"><tr><th></th><th>S</th><th>D</th><th>?</th><th></th></tr>'+ids.map(function(id){var a=DT_SAME.indexOf(id)>-1?"S":"D";return '<tr class="dt-r" data-a="'+a+'"><td class="dt-id">'+id+'</td><td>'+dtCell("S","S")+'</td><td>'+dtCell("D","D")+'</td><td>'+dtCell("?","?")+'</td><td class="dt-k">'+a+'</td></tr>'}).join("")+'</table>'}
function dtT2(a,b){return '<table class="dt-t"><tr><th></th><th>\u2197</th><th>\u2198</th><th>?</th><th></th></tr>'+DT_S2.slice(a,b).map(function(x,i){return '<tr class="dt-r" data-a="'+x+'"><td class="dt-id">'+(a+i+1)+'</td><td>'+dtCell("u","lên")+'</td><td>'+dtCell("d","xuống")+'</td><td>'+dtCell("?","?")+'</td><td class="dt-k">'+(x==="u"?"\u2197":"\u2198")+'</td></tr>'}).join("")+'</table>'}
function dtW(){return DT_S3.map(function(ws,i){return '<div class="dt-r dt-w" data-a="'+DT_A3[i]+'"><b class="dt-n">'+(i+1)+'</b><div class="dt-ws">'+ws.map(function(w,j){return '<button type="button" class="dt-c dt-wd" data-v="'+j+'">'+w+'</button>'}).join("")+'</div><span class="dt-k">\u2192 '+ws[DT_A3[i]]+'</span></div>'}).join("")}
function dtBar(adv){return '<div class="row"><button type="button" class="btn-o" data-dt="check">Kiểm tra</button><button type="button" class="btn-o" data-dt="reset">Làm lại</button><span class="score dt-score"></span></div><p class="dt-adv" hidden>'+adv+'</p>'}
var DT_SND=[[1,"iː","sheep","3","1a"],[1,"tʃ","chip","120","1b"],[2,"ɪ","ship","7","2a"],[2,"f","fan","131","2b, 2c"],[3,"e","pen","11","3a"],[3,"g","girl","101","3b"],[4,"æ","man","15","4a"],[4,"dʒ","jam","124","4b"],[5,"ɑː","heart","23","5a, 5b"],[5,"t","table","","5c"],[6,"v","van","135","6a, 6b"],[7,"ɒ","clock","29","7a"],[7,"ŋ","ring","168","7b, 7c"],[8,"ɔː","ball","","8a"],[8,"p","pen","81","8b"],[9,"ʊ","book","36","9a"],[9,"k","key","97","9b"],[10,"uː","boot","39","10a"],[10,"r","rain","176","10b"],[11,"ʌ","cup","19","11a"],[11,"h","hat","147","11b"],[12,"n","nose","165","12a"],[12,"aʊ","house","63","12b"],[13,"ə","camera","48","13a"],[13,"ð","the feather","155","13b"],[14,"ɜː","girl","43","14a, 14b, 14c"],[14,"d","door","93","14d"],[15,"eɪ","male","54","15a"],[15,"s","sun","107","15b"],[16,"əʊ","phone","66","16a, 16b"],[16,"j","yellow","143","16c"],[17,"aɪ","fine","57","17a"],[17,"w","window","139","17b"],[18,"ɪə","year","70","18a"],[18,"b","baby","85","18b"],[19,"eə","chair","73","19a"],[19,"m","mouth","162","19b"],[20,"z","zoo","110","20a"],[21,"ʃ","shoe","114","21a"],[22,"ɔɪ","boy","60","22a"],[22,"l","letter","172","22b"],[23,"θ","thin","151","23a, 23b"],[24,"ʒ","television","117","24a"]];
var DT_BT=["some cheese (cheap cheese); some tea (Chinese tea)","fifty biscuits; four fish","ten eggs (big eggs)","jam; apples and oranges; a cabbage","ten tomatoes (large tomatoes)","five kilos of veal (very good veal)","some strong string (long string)","four forks (small forks); spoons; cups; small paper plates","some good sugar; milk; coffee; a cake","pick up Jude’s blue shoes at the shoe shop; two kilos of brown rice; a grapefruit","nuts; honey; half a dozen hot buns","one lemon; nine brown onions; flowers for the house","some paper for my mother’s letters; collect Grandfather’s leather jacket from the cleaner’s","a girl’s shirt and skirt (size thirteen); cold drinks (don’t get dry ginger); some good bread","eight small cakes and paper plates; some sausages for supper","some yellow roses for your sister","white wine (sweet wine); some ice","beer for Bob (buy it from the pub near here)","some shampoo for Claire’s hair; some pears","some tins of New Zealand peas, or frozen beans","fresh English fish from the fish shop","a toy for the little boy (a blue or yellow ball)","something for Mr Smith (it’s his birthday on Thursday)","a small cheap television for the garage"];
function dtB(){
 var h='<section class="card inner lqs dt-sec"><div class="step"><b class="l">B</b><p><b>TEST B · Đọc danh sách mua sắm</b> Shopping list</p></div>'
  +'<p class="ia-t">Test B cần <b>giáo viên, người bản ngữ hoặc gần bản ngữ</b> hỗ trợ. Học sinh đọc to từng mục; người chấm ghi kết quả cho từng âm vào phiếu kết quả bên dưới.</p>'
  +'<p class="ia-t">Có thể ghi âm bài đọc, hoặc cho học sinh đọc lại nhiều lần. Phát âm sai có thể do khó đọc chữ: hãy đọc đúng từ đó rồi bảo học sinh nhắc lại. Nếu nói đúng, thêm <b>R</b>.</p>'
  +'<div class="dt-ex"><p><b>✓</b> không khó với âm này · <b>✗</b> khó với âm này · <b>R</b> có thể khó khi đọc âm này</p></div><div class="dt-bl">';
 for(var i=1;i<=24;i++){
  h+='<div class="dt-bi"><b class="dt-n">'+i+'</b><div class="dt-bt">'+DT_BT[i-1]+'</div><div class="dt-bg">';
  DT_SND.forEach(function(s,k){if(s[0]!==i)return;h+='<div class="dt-r dt-g" data-tb="'+k+'"><span class="dt-gl">/'+s[1]+'/</span>'+["✓","✗","R"].map(function(g){return '<button type="button" class="dt-c dt-gb" data-v="'+g+'">'+g+'</button>'}).join("")+'</div>'});
  h+='</div></div>'}
 return h+'</div></section>'}
function dtRows(a,b){return DT_SND.slice(a,b).map(function(s,j){var i=a+j,first=i===0||DT_SND[i-1][0]!==s[0];return '<tr data-l="/'+s[1]+'/ '+s[2]+'"><td class="dt-sd"><b>'+(first?s[0]:"")+'</b> /'+s[1]+'/ <small>('+s[2]+')</small></td><td class="dt-xc dt-xb" data-tb="'+i+'"><span>'+(s[3]||"–")+'</span> <b class="dt-bc" data-tb="'+i+'"></b></td><td class="dt-xc dt-xa" data-ta="'+s[4]+'">'+s[4]+'</td><td class="dt-xc"><input type="text" class="dt-fi" aria-label="Findings"></td></tr>'}).join("")}
function dtSheet(){
 var hd='<tr><th>Âm</th><th>Trang · Test B</th><th>Test A</th><th>Danh sách lỗi</th></tr>';
 return '<section class="card inner lqs dt-sec"><div class="step"><b class="l">\ud83d\udcdd</b><p><b>PHIẾU KẾT QUẢ</b> Results sheet</p></div>'
  +'<p class="ia-t">Ở bất kỳ cột nào trong ba cột, bấm vào ô để đánh dấu <b>✗</b> cạnh âm có thể khó. Kết quả Test A và Test B tự điền vào cột tương ứng.</p>'
  +'<div class="dt-grid dt-sheet"><table class="dt-t">'+hd+dtRows(0,22)+'</table><table class="dt-t">'+hd+dtRows(22,DT_SND.length)+'</table></div>'
  +'<div class="row"><button type="button" class="btn" data-dt="sum">Tổng hợp âm cần luyện</button><button type="button" class="btn-o" data-dt="clr">Xóa dấu ✗</button></div><p class="dt-adv dt-sum" hidden></p></section>'}
function dtPage(){
 var U="http://www.cambridge.org/elt/elt_projectpage.asp?id=2500905",S='<section class="card inner lqs dt-sec">';
 var h='<div class="lq">';
 h+=S+'<div class="step"><b class="l">\u2713</b><p><b>BÀI KIỂM TRA CHẨN ĐOÁN</b> Diagnostic Test A</p></div>'
  +'<p class="ia-t">Mọi học sinh làm <b>Test A</b>. <b>Test B</b> cần giáo viên hoặc người bản ngữ / gần bản ngữ hỗ trợ.</p>'
  +'<p class="ia-t">Bài kiểm tra <b>không để chấm điểm</b>. Nó giúp bạn tìm ra âm và khía cạnh phát âm có thể khó nhất với mình. Đối chiếu thêm với <b>Danh sách lỗi thường gặp</b> trên website: '+U+'</p></section>';
 h+=S.replace('dt-sec">','dt-sec" data-sec="s1">')+'<div class="step"><b class="l">1</b><p><b>PHẦN 1 · Phân biệt âm</b> Sound discrimination</p></div>'
  +'<p class="ia-t">Không dừng hoặc phát lại đoạn ghi âm. Mỗi câu bạn nghe hai từ: có thể <b>giống nhau</b> hoặc <b>khác nhau một âm</b>. Chỉ nghe một lần, rồi chọn cột <b>S</b> (same) hoặc <b>D</b> (different). Không chắc thì chọn <b>?</b>.</p>'
  +'<div class="dt-ex"><p><b>Ví dụ:</b> nghe “sheep sheep” → chọn <b>S</b></p><p>Nghe “sheep ship” → chọn <b>D</b></p><p>Không chắc → chọn <b>?</b></p></div>'
  +dtAud("s1","Phần 1 · Sound discrimination")+'<div class="dt-grid">'+DT_S1.map(dtT1).join("")+'</div>'+dtBar("Đánh dấu ✗ các câu sai, bỏ trống hoặc chọn ?. Có thể bạn cần luyện thêm các âm này. Đối chiếu với Danh sách lỗi thường gặp.")+'</section>';
 h+=S+'<div class="step"><b class="l">2</b><p><b>PHẦN 2 · Ngữ điệu</b> Intonation</p></div>'
  +'<p class="ia-t">Không dừng hoặc phát lại. Nghe Lucy nói chuyện điện thoại với Lesley. Ở một số câu giọng <b>lên</b> (\u2197) ở cuối câu, ở số khác giọng <b>xuống</b> (\u2198). Chọn cột \u2197 hoặc \u2198 cho mỗi câu; không chắc thì chọn <b>?</b>. Nghe ví dụ trước.</p>'
  +'<div class="dt-ex"><p><b>Ví dụ:</b> a) That’s Lesley, isn’t it? <span class="ar">\u2197</span></p><p>b) That’s Lesley, isn’t it? <span class="ar">\u2198</span></p></div>'
  +dtAud("s2","Phần 2 · Intonation")+'<div class="dt-grid">'+dtT2(0,5)+dtT2(5,10)+'</div>'+dtBar("Sai ở phần này: có thể bạn cần luyện ngữ điệu. Đối chiếu với Danh sách lỗi thường gặp.")+'</section>';
 h+=S+'<div class="step"><b class="l">3</b><p><b>PHẦN 3 · Trọng âm từ</b> Word stress</p></div>'
  +'<p class="ia-t">Không dừng hoặc phát lại. Mỗi câu, chọn <b>một từ có trọng âm khác</b> với các từ còn lại.</p>'
  +dtAud("s3","Phần 3 · Word stress")+dtW()+dtBar("Sai ở phần này: có thể bạn cần luyện trọng âm từ. Đối chiếu với Danh sách lỗi thường gặp.")+'</section>';
 
 return h+dtB()+dtSheet()+'</div>'}
CONTENT["ie-dtest"]=dtPage();CONTENT["ie-all-dtest"]=CONTENT["ie-dtest"];
function dtSyncA(sec){var bad=[];[].forEach.call(sec.querySelectorAll(".dt-r.no .dt-id"),function(x){bad.push(x.textContent)});[].forEach.call(document.querySelectorAll(".dt-xa"),function(td){td.classList.toggle("x",td.dataset.ta.split(", ").some(function(i){return bad.indexOf(i)>-1}))})}
function dtSyncB(id,v){[].forEach.call(document.querySelectorAll(".dt-bc[data-tb=\""+id+"\"]"),function(x){x.textContent=v});[].forEach.call(document.querySelectorAll(".dt-xb[data-tb=\""+id+"\"]"),function(td){td.classList.toggle("x",v==="✗")})}
document.addEventListener("click",function(e){var t=e.target;if(!t.closest)return;
 var c=t.closest(".dt-c");
 if(c){var r=c.closest(".dt-r");if(!r)return;[].forEach.call(r.querySelectorAll(".dt-c"),function(x){x.classList.remove("on")});c.classList.add("on");r.classList.remove("ok","no");if(r.dataset.tb!==undefined)dtSyncB(r.dataset.tb,c.dataset.v);return}
 var xc=t.closest(".dt-xc");if(xc){if(!t.closest("input"))xc.classList.toggle("x");return}
 var b=t.closest("[data-dt]");if(!b)return;var sec=b.closest(".dt-sec"),a=b.dataset.dt;
 if(a==="key"){var kb=sec.querySelector(".dt-keybox");kb.hidden=!kb.hidden;b.textContent=kb.hidden?"Xem đáp án":"Ẩn đáp án";return}
 if(a==="sum"){var o=[];[].forEach.call(sec.querySelectorAll("tr[data-l]"),function(tr){if(tr.querySelector(".dt-xc.x"))o.push(tr.dataset.l)});var p=sec.querySelector(".dt-sum");p.hidden=false;p.textContent=o.length?"Âm có thể khó ("+o.length+"): "+o.join(" · ")+". Đối chiếu trang tương ứng để luyện thêm.":"Chưa đánh dấu âm nào.";return}
 if(a==="clr"){[].forEach.call(sec.querySelectorAll(".dt-xc.x"),function(x){x.classList.remove("x")});sec.querySelector(".dt-sum").hidden=true;return}
 var rows=sec.querySelectorAll(".dt-r"),adv=sec.querySelector(".dt-adv"),sc=sec.querySelector(".dt-score");
 if(a==="reset"){[].forEach.call(rows,function(r){r.classList.remove("ok","no");[].forEach.call(r.querySelectorAll(".dt-c"),function(x){x.classList.remove("on")})});sc.textContent="";adv.hidden=true;if(sec.dataset.sec==="s1")dtSyncA(sec);return}
 if(a==="check"){var ok=0;[].forEach.call(rows,function(r){var s=r.querySelector(".dt-c.on"),g=!!s&&s.dataset.v===r.dataset.a;if(g)ok++;r.classList.toggle("ok",g);r.classList.toggle("no",!g)});
  sc.textContent=ok+"/"+rows.length+" đúng";adv.hidden=ok===rows.length;if(sec.dataset.sec==="s1")dtSyncA(sec)}
});



