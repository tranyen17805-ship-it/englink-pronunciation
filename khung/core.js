var CIMG=BASE+"lesson-e/";   /* ảnh của Bài E nằm trong thư mục lesson-e */
/* Englink · khung dùng chung: nội dung Bài E (các phần mở đầu), bản đồ sách, trình chiếu, trình phát audio. Sửa file này = ảnh hưởng mọi trang. */

function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var LIE=[{id:"all",t:"Bài E",s:"Phát âm và tiếng Anh hằng ngày",sub:[["howto","Cách dùng sách này","Giới thiệu \u00b7 ký hiệu \u00b7 mặt nạ"],["dtest","Bài kiểm tra chẩn đoán","Test A \u00b7 Test B \u00b7 phiếu kết quả"],["start","Bài 1","Cuộc sống hằng ngày"],["goals","Mục tiêu","Mục tiêu bài học"],["spell","Chính tả","Tên, số điện thoại, email"],["ipa","Giới thiệu IPA","Bảng phiên âm"],["chart","Bảng IPA & luyện tập","44 âm · cặp âm dễ nhầm · 10 câu hỏi"],["vowels","Nguyên âm","/ɪ/ /iː/ /æ/ /e/"],["pairs","Cặp từ tối thiểu","Ship / sheep · bad / bed · think / sink · very / wary"],["cons","Phụ âm","/θ/ /s/ /v/ /w/"],["tongue","Câu nói líu lưỡi","Luyện trước gương"],["guess","Đoán âm","Nghe và chọn âm"],["greet","Chào hỏi","Tình huống hằng ngày"],["intro","Tự giới thiệu","Thói quen và đuôi -s"],["read","Thói quen hằng ngày","Đọc hiểu và tổng kết"],["listen","Luyện nói","Nghe và phỏng vấn"]]}];
var CONTENT={};
CONTENT["ie-start"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">★</b><p><b>BÀI 1</b> Cuộc sống hằng ngày</p></div><p class="ia-t"><b>Chủ đề:</b> bản thân và cuộc sống hằng ngày · 90 phút</p><figure class="ie-fig"><img src="${CIMG}fig-8142f3.jpg" alt="A smiling teacher and students in an English class"></figure></section></div>`;
CONTENT["ie-goals"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">✓</b><p><b>MỤC TIÊU BÀI HỌC</b> Sau bài học, bạn có thể:</p></div><ul class="ie-obj"><li><span>🔤</span><b>Đánh vần tên, số điện thoại và email bằng bảng chữ cái tiếng Anh.</b></li><li><span>🔈</span><b>Đọc ký hiệu phiên âm của 4 nguyên âm và 4 phụ âm.</b></li><li><span>👂</span><b>Phân biệt và phát âm 4 cặp âm dễ nhầm trong từ và câu.</b></li><li><span>👋</span><b>Chào hỏi và tự giới thiệu trong tình huống hằng ngày.</b></li></ul><p class="ia-t"><b>Mục tiêu cuối:</b> nói 6–8 câu về bản thân mà không cần đọc.</p></section></div>`;
CONTENT["ie-spell"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">1</b><p><b>CHÍNH TẢ</b> Luyện các chữ cái có âm gần giống nhau. Nghe, nhắc lại, rồi đánh vần qua điện thoại.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="${CIMG}fig-081022.jpg" alt="The English alphabet with phonetic symbols"><figcaption>Bảng chữ cái tiếng Anh</figcaption></figure><figure class="ie-fig"><img src="${CIMG}fig-46ba84.jpg" alt="A man writes while talking on the phone"><figcaption>Đánh vần qua điện thoại</figcaption></figure></div><p class="ia-t"><b>Khởi động:</b> nói tên bạn và một việc bạn làm vào cuối tuần.</p><div class="ie-grp"><div><h4>Nhóm 1 · âm /iː/</h4><div class="ie-sm"><button type="button" class="flm-chip ia-say" data-ia-say="B.">B</button><button type="button" class="flm-chip ia-say" data-ia-say="C.">C</button><button type="button" class="flm-chip ia-say" data-ia-say="D.">D</button><button type="button" class="flm-chip ia-say" data-ia-say="E.">E</button><button type="button" class="flm-chip ia-say" data-ia-say="G.">G</button><button type="button" class="flm-chip ia-say" data-ia-say="P.">P</button><button type="button" class="flm-chip ia-say" data-ia-say="T.">T</button><button type="button" class="flm-chip ia-say" data-ia-say="V.">V</button><button type="button" class="flm-chip ia-say" data-ia-say="Z.">Z</button></div></div><div><h4>Nhóm 2 · âm /eɪ/</h4><div class="ie-sm"><button type="button" class="flm-chip ia-say" data-ia-say="A.">A</button><button type="button" class="flm-chip ia-say" data-ia-say="H.">H</button><button type="button" class="flm-chip ia-say" data-ia-say="J.">J</button><button type="button" class="flm-chip ia-say" data-ia-say="K.">K</button></div></div></div><p class="ia-t">Nghe và gõ lại những gì bạn nghe.</p><div class="ib-gr"><b>1</b><button type="button" class="flm-chip ia-say ib-st" data-ia-say="W, E, N, D, Y" aria-label="Listen">▶</button> <span class="ib-h">Tên</span> <input type="text" class="ib-in s" data-ans="wendy" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Name"></div><div class="ib-gr"><b>2</b><button type="button" class="flm-chip ia-say ib-st" data-ia-say="zero, nine, eight, three, two, one, seven, four, six, five" aria-label="Listen">▶</button> <span class="ib-h">Số điện thoại</span> <input type="text" class="ib-in s" data-ans="0983217465|0983 217 465" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Phone number"></div><div class="ib-gr"><b>3</b><button type="button" class="flm-chip ia-say ib-st" data-ia-say="T, O, M, dot, V, U, at, M, A, I, L, dot, C, O, M" aria-label="Listen">▶</button> <span class="ib-h">Email</span> <input type="text" class="ib-in s" data-ans="tom.vu@mail.com" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Email"></div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Kiểm tra</button><button class="btn-o" type="button" data-ib="show">Xem đáp án</button><button class="btn-o" type="button" data-ib="rst">Làm lại</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Làm việc theo cặp</summary><p>Học sinh A đánh vần một tên, một số điện thoại và một email “qua điện thoại”. Học sinh B ghi lại, rồi đổi vai.</p></details></section></div>`;
CONTENT["ie-ipa"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">2</b><p><b>GIỚI THIỆU IPA</b> Bảng IPA cho biết các âm tiếng Anh. Tìm các âm hôm nay: /ɪ/ /iː/ /æ/ /e/ và /θ/ /s/ /v/ /w/.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="${CIMG}fig-ff1530.jpg" alt="Phonemic chart of 44 English sounds"><figcaption>Bảng phiên âm</figcaption></figure><figure class="ie-fig"><img src="${CIMG}fig-87ac2c.jpg" alt="Vowel quadrilateral with example words"><figcaption>Hình thang nguyên âm</figcaption></figure></div></section></div>`;
CONTENT["ie-vowels"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">3</b><p><b>NGUYÊN ÂM</b> Xem bảng IPA. Quan sát miệng bạn trong gương hoặc camera điện thoại, rồi đọc từng từ.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="${CIMG}fig-d11a63.jpg" alt="Mouth shapes for English vowels"><figcaption>Vị trí miệng</figcaption></figure><figure class="ie-fig"><img src="${CIMG}fig-3e0511.jpg" alt="Mouth shapes for /i/ /ɪ/ /e/"><figcaption>Hình miệng</figcaption></figure></div><table class="ie-t"><tr><th>Âm</th><th>Từ</th><th>Miệng</th></tr><tr><td class="ie-ipa">/ɪ/</td><td>ship <button type="button" class="flm-chip ia-say ib-st" data-ia-say="ship" aria-label="Listen">▶</button></td><td>ngắn · môi thả lỏng</td></tr><tr><td class="ie-ipa">/iː/</td><td>sheep <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sheep" aria-label="Listen">▶</button></td><td>dài · môi kéo ngang như cười</td></tr><tr><td class="ie-ipa">/æ/</td><td>bad <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bad" aria-label="Listen">▶</button></td><td>miệng mở rộng · hàm hạ xuống</td></tr><tr><td class="ie-ipa">/e/</td><td>bed <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bed" aria-label="Listen">▶</button></td><td>miệng mở vừa · ngắn hơn /æ/</td></tr></table><p class="ia-t">Đoán âm: đọc từng từ và chọn nguyên âm của nó.</p><div class="ia-q ia-two"><div class="ia-r"><span><b>bad</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bad" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/æ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div><div class="ia-r"><span><b>ship</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="ship" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/ɪ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div><div class="ia-r"><span><b>bed</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bed" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/e/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div><div class="ia-r"><span><b>sheep</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sheep" aria-label="Listen">▶</button></span><select class="ia-s" data-ans="/iː/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Kiểm tra</button><button class="btn-o" type="button" data-ia="show">Xem đáp án</button><button class="btn-o" type="button" data-ia="rst">Làm lại</button><span class="score"></span></div></section></div>`;
CONTENT["ie-pairs"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">4</b><p><b>CẶP TỪ TỐI THIỂU</b> Xem các thẻ. Đọc từng cặp, rồi đọc cặp đó trong một câu, 3 lần.</p></div><div class="ie-figs"><figure class="ie-fig"><img src="${CIMG}fig-ef2db3.jpg" alt="Cards: ship sheep, bad bed, think sink, very wary"><figcaption>Các cặp hôm nay</figcaption></figure><figure class="ie-fig"><img src="${CIMG}fig-836c99.jpg" alt="Chart of English minimal pairs"><figcaption>Thêm cặp từ tối thiểu</figcaption></figure></div><div class="ie-tw">The <b>ship</b> is next to the <b>sheep</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="The ship is next to the sheep." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw">The <b>bad</b> cat sat on the <b>bed</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="The bad cat sat on the bed." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw">I <b>think</b> the boat will <b>sink</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="I think the boat will sink." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw">She is <b>very</b> <b>wary</b> of the <b>vet</b>. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="She is very wary of the vet." aria-label="Listen">▶</button><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><details class="vb-tn"><summary>Ghi chú cho giáo viên</summary><p>Ghi lại học sinh còn nhầm /θ/ – /s/ và /v/ – /w/ để ôn ở bài sau.</p></details></section></div>`;
CONTENT["ie-cons"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">5</b><p><b>PHỤ ÂM</b> Luyện /θ/, /s/, /v/ và /w/. Chú ý vị trí của lưỡi và môi.</p></div><table class="ie-t"><tr><th>Âm</th><th>Từ</th><th>Miệng</th></tr><tr><td class="ie-ipa">/θ/</td><td>think <button type="button" class="flm-chip ia-say ib-st" data-ia-say="think" aria-label="Listen">▶</button></td><td>đầu lưỡi giữa hai hàm răng</td></tr><tr><td class="ie-ipa">/s/</td><td>sink <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sink" aria-label="Listen">▶</button></td><td>lưỡi sau răng · luồng hơi rít</td></tr><tr><td class="ie-ipa">/v/</td><td>very <button type="button" class="flm-chip ia-say ib-st" data-ia-say="very" aria-label="Listen">▶</button></td><td>răng trên chạm môi dưới · có rung thanh quản</td></tr><tr><td class="ie-ipa">/w/</td><td>wary <button type="button" class="flm-chip ia-say ib-st" data-ia-say="wary" aria-label="Listen">▶</button></td><td>môi tròn · răng không chạm</td></tr></table><div class="ie-figs"><figure class="ie-fig"><img src="${CIMG}fig-3368bc.jpg" alt="Place of articulation diagram"><figcaption>Vị trí cấu âm</figcaption></figure><figure class="ie-fig"><img src="${CIMG}fig-94b0b2.jpg" alt="How to pronounce th"><figcaption>/θ/ · đầu lưỡi giữa hai hàm răng</figcaption></figure></div></section></div>`;
CONTENT["ie-tongue"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">6</b><p><b>CÂU NÓI LÍU LƯỠI</b> Dùng gương, quan sát lưỡi và môi. Đọc chậm rồi nhanh dần. Mỗi câu đọc 3 lần.</p></div><figure class="ie-fig"><img src="${CIMG}fig-68a77b.jpg" alt="A student practises the th sound in a mirror"></figure><div class="ie-tw"><b>Six thick thistle sticks</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Six thick thistle sticks" aria-label="Listen">▶</button> <span class="ib-h">/θ/ và /s/</span><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><div class="ie-tw"><b>Very well, Wendy, we will wait</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Very well, Wendy, we will wait" aria-label="Listen">▶</button> <span class="ib-h">/v/ và /w/</span><br><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div><p class="ia-t">Từ nào khó nhất với bạn?</p></section></div>`;
CONTENT["ie-guess"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">7</b><p><b>ĐOÁN ÂM</b> Nghe từng từ. Chọn âm cần tìm: nguyên âm trong ship / sheep / bad / bed, hoặc phụ âm đầu trong think / sink / very / wary.</p></div><div class="ia-q ia-two"><div class="ia-r"><span><b>1</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sheep" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/iː/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>2</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bed" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/e/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>3</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="think" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/θ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>4</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="very" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/v/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>5</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="ship" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/ɪ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>6</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="wary" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/w/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>7</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="sink" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/s/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div><div class="ia-r"><span><b>8</b> <button type="button" class="flm-chip ia-say ib-st" data-ia-say="bad" aria-label="Listen">▶ nghe</button></span><select class="ia-s" data-ans="/æ/"><option value="">–</option><option>/ɪ/</option><option>/iː/</option><option>/æ/</option><option>/e/</option><option>/θ/</option><option>/s/</option><option>/v/</option><option>/w/</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Kiểm tra</button><button class="btn-o" type="button" data-ia="show">Xem đáp án</button><button class="btn-o" type="button" data-ia="rst">Làm lại</button><span class="score"></span></div><details class="vb-tn"><summary>Từ (dành cho giáo viên)</summary><p>1 sheep /iː/ · 2 bed /e/ · 3 think /θ/ · 4 very /v/ · 5 ship /ɪ/ · 6 wary /w/ · 7 sink /s/ · 8 bad /æ/</p></details></section></div>`;
CONTENT["ie-greet"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">8</b><p><b>CHÀO HỎI</b> Nối mỗi tình huống với lời chào phù hợp nhất. Sau đó luyện với bạn cùng lớp.</p></div><figure class="ie-fig"><img src="${CIMG}fig-d540c8.jpg" alt="Two people shake hands and smile"></figure><div class="ia-q"><div class="ia-r" style="flex-wrap:wrap"><span><b>1</b> Bạn gặp hàng xóm mới vào buổi sáng.</span><select class="ia-s" data-ans="Good morning! How are you doing?"><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div><div class="ia-r" style="flex-wrap:wrap"><span><b>2</b> Bạn gặp đồng nghiệp mới.</span><select class="ia-s" data-ans="Nice to meet you. I work in …"><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div><div class="ia-r" style="flex-wrap:wrap"><span><b>3</b> Bạn gặp lại bạn cũ.</span><select class="ia-s" data-ans="Long time no see! What have you been up to?"><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div><div class="ia-r" style="flex-wrap:wrap"><span><b>4</b> Bạn gọi đồ ăn qua điện thoại.</span><select class="ia-s" data-ans="Hello, I’d like to order … please."><option value="">–</option><option>Good morning! How are you doing?</option><option>Nice to meet you. I work in …</option><option>Long time no see! What have you been up to?</option><option>Hello, I’d like to order … please.</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Kiểm tra</button><button class="btn-o" type="button" data-ia="show">Xem đáp án</button><button class="btn-o" type="button" data-ia="rst">Làm lại</button><span class="score"></span></div><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="Good morning! How are you doing?">Good morning! How are you doing?</button><button type="button" class="flm-chip ia-say" data-ia-say="Nice to meet you. I work in …">Nice to meet you. I work in …</button><button type="button" class="flm-chip ia-say" data-ia-say="Long time no see! What have you been up to?">Long time no see! What have you been up to?</button><button type="button" class="flm-chip ia-say" data-ia-say="Hello, I’d like to order … please.">Hello, I’d like to order … please.</button></div></section></div>`;
CONTENT["ie-intro"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">9</b><p><b>TỰ GIỚI THIỆU</b> Đọc bài mẫu. Sau đó nói 6–8 câu về bản thân. Chú ý đuôi -s với he / she.</p></div><figure class="ie-fig"><img src="${CIMG}fig-b4edf3.jpg" alt="Two students talk to each other in class"></figure><div class="ie-tw">My name is … · I’m … years old. · I live in … · On weekdays, I usually wake up at … · I go to … by … · In my free time, I like …<br><button type="button" class="flm-chip ia-say" data-ia-say="My name is Lan. I’m twenty years old. I live in Hanoi. On weekdays, I usually wake up at six.">My name is Lan. I’m twenty years old. I live in Hanoi. On weekdays, I usually wake up at six.</button></div><p class="ia-t">Đổi câu: I → she / he.</p><div class="ib-gr"><b>1</b>I wake up at six. → She <input type="text" class="ib-in s" data-ans="wakes" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> up at six.</div><div class="ib-gr"><b>2</b>I go to work by bus. → He <input type="text" class="ib-in s" data-ans="goes" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> to work by bus.</div><div class="ib-gr"><b>3</b>I watch TV in the evening. → She <input type="text" class="ib-in s" data-ans="watches" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> TV in the evening.</div><div class="ib-gr"><b>4</b>I study English. → He <input type="text" class="ib-in s" data-ans="studies" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="verb"> English.</div><div class="row ia-bar"><button class="btn" type="button" data-ib="chk">Kiểm tra</button><button class="btn-o" type="button" data-ib="show">Xem đáp án</button><button class="btn-o" type="button" data-ib="rst">Làm lại</button><span class="score ib-score"></span></div><details class="vb-tn"><summary>Ghi chú cho giáo viên</summary><p>Chỉ vào IPA trong tài liệu khi sửa phát âm.</p></details></section></div>`;
CONTENT["ie-read"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">10</b><p><b>ĐỌC</b> Gạch chân các động từ, rồi đọc. Trả lời câu hỏi.</p></div><figure class="ie-fig"><img src="${CIMG}fig-42230e.jpg" alt="A man’s daily routine: waking up, running, eating, studying"></figure><div class="ie-tw">Maria works in an office in the city centre. Every morning she wakes up at six thirty and takes the bus to work. She starts at eight o’clock. At twelve, she has lunch with her colleagues in the office. After work, she goes home and cooks dinner. In the evening, she does exercise: she runs in the park near her house for thirty minutes. Then she watches a film or reads a book. She goes to bed at ten thirty. <button type="button" class="flm-chip ia-say ib-st" data-ia-say="Maria works in an office in the city centre. Every morning she wakes up at six thirty and takes the bus to work. She starts at eight o’clock. At twelve, she has lunch with her colleagues in the office. After work, she goes home and cooks dinner. In the evening, she does exercise: she runs in the park near her house for thirty minutes. Then she watches a film or reads a book. She goes to bed at ten thirty." aria-label="Listen">▶</button></div><div class="ia-q"><div class="ia-r"><span><b>1</b> How does Maria go to work?</span><select class="ia-s" data-ans="by bus"><option value="">–</option><option>by bus</option><option>by bike</option><option>on foot</option></select></div><div class="ia-r"><span><b>2</b> Where does she have lunch?</span><select class="ia-s" data-ans="in the office"><option value="">–</option><option>at home</option><option>in the office</option><option>in a café</option></select></div><div class="ia-r"><span><b>3</b> What does she do in the evening?</span><select class="ia-s" data-ans="She runs in the park"><option value="">–</option><option>She runs in the park</option><option>She goes shopping</option><option>She plays football</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Kiểm tra</button><button class="btn-o" type="button" data-ia="show">Xem đáp án</button><button class="btn-o" type="button" data-ia="rst">Làm lại</button><span class="score"></span></div><p class="ia-t"><b>Tự kiểm tra:</b></p><div class="ie-tw"><label><input type="checkbox"> Mình đánh vần được tên, số điện thoại và email.</label><br><label><input type="checkbox"> Mình phát âm được /ɪ/ /iː/ /æ/ /e/ và /θ/ /s/ /v/ /w/.</label><br><label><input type="checkbox"> Mình nói được 6 câu về bản thân mà không cần đọc.</label></div><details class="vb-tn"><summary>Danh sách kiểm tra của giáo viên</summary><p>Học sinh đọc đúng IPA? Có nhầm /θ/–/s/ hoặc /v/–/w/? Nói được 4 cặp âm trong câu hoàn chỉnh? Tự giới thiệu được 6+ câu? Ghi lại ai cần ôn trước bài 2.</p></details></section></div>`;
CONTENT["ie-listen"]=`<div class="lq"><section class="card inner lqs"><div class="step"><b class="l">11</b><p><b>NGHE</b> Nghe hai người hàng xóm mới. Nghe lại và chọn đáp án.</p></div><figure class="ie-fig"><img src="${CIMG}fig-35a5d6.jpg" alt="Students interview each other in pairs"></figure><div class="row"><button class="btn" type="button" data-ia-play="1">▶ Phát</button><button class="btn-o" type="button" data-ia-play="0">■ Dừng</button></div><div class="ia-dlg"><p class="ia-ln r1"><b>Anna</b> <span>Hi! I’m Anna. I just moved in next door.</span> <button type="button" class="flm-chip ia-say" data-ia-say="Hi! I’m Anna. I just moved in next door." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Ben</b> <span>Nice to meet you, Anna. I’m Ben. What do you do?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Nice to meet you, Anna. I’m Ben. What do you do?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Anna</b> <span>I work in a hospital. I usually start at eight and finish at five.</span> <button type="button" class="flm-chip ia-say" data-ia-say="I work in a hospital. I usually start at eight and finish at five." aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Ben</b> <span>That’s early! I’m a designer, so I work from home. I start at nine.</span> <button type="button" class="flm-chip ia-say" data-ia-say="That’s early! I’m a designer, so I work from home. I start at nine." aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Anna</b> <span>Lucky you! What do you do in your free time?</span> <button type="button" class="flm-chip ia-say" data-ia-say="Lucky you! What do you do in your free time?" aria-label="Listen">▶</button></p><p class="ia-ln r0"><b>Ben</b> <span>I play badminton on Saturdays, and I’m gonna join a gym next week. How about you?</span> <button type="button" class="flm-chip ia-say" data-ia-say="I play badminton on Saturdays, and I’m gonna join a gym next week. How about you?" aria-label="Listen">▶</button></p><p class="ia-ln r1"><b>Anna</b> <span>I love cooking, and I wanna try yoga.</span> <button type="button" class="flm-chip ia-say" data-ia-say="I love cooking, and I wanna try yoga." aria-label="Listen">▶</button></p></div><div class="ia-q"><div class="ia-r"><span><b>1</b> Anna starts work at …</span><select class="ia-s" data-ans="eight"><option value="">–</option><option>seven</option><option>eight</option><option>nine</option></select></div><div class="ia-r"><span><b>2</b> Ben’s job is …</span><select class="ia-s" data-ans="designer"><option value="">–</option><option>doctor</option><option>designer</option><option>teacher</option></select></div><div class="ia-r"><span><b>3</b> Ben plays badminton on …</span><select class="ia-s" data-ans="Saturdays"><option value="">–</option><option>Saturdays</option><option>Sundays</option><option>Fridays</option></select></div></div><div class="row ia-bar"><button class="btn" type="button" data-ia="chk">Kiểm tra</button><button class="btn-o" type="button" data-ia="show">Xem đáp án</button><button class="btn-o" type="button" data-ia="rst">Làm lại</button><span class="score"></span></div><p class="ia-t"><b>Nói nhanh:</b> gonna = going to · wanna = want to · did you → “didja”</p><p class="ia-t"><b>Nói:</b> phỏng vấn bạn cùng lớp, rồi kể cho cả lớp 2–3 câu với He / She + động từ thêm -s.</p><div class="row"><button type="button" class="flm-chip ia-say" data-ia-say="What do you do?">What do you do?</button><button type="button" class="flm-chip ia-say" data-ia-say="What time do you usually get up?">What time do you usually get up?</button><button type="button" class="flm-chip ia-say" data-ia-say="How do you get to work or school?">How do you get to work or school?</button><button type="button" class="flm-chip ia-say" data-ia-say="What do you like to do in your free time?">What do you like to do in your free time?</button></div></section></div>`;
["start","goals","spell","ipa","vowels","pairs","cons","tongue","guess","greet","intro","read","listen"].forEach(function(k){if(CONTENT["ie-"+k]!==undefined)CONTENT["ie-all-"+k]=CONTENT["ie-"+k]});
/* ===== IPA chart & practice (from SLIDES_IPA.pptx) ===== */
var IX_IMG={"i3": CIMG+"i3.png", "i1": CIMG+"i1.jpg", "i2": CIMG+"i2.jpg", "i4": CIMG+"i4.jpg", "i5": CIMG+"i5.jpg", "i6": CIMG+"i6.jpg"};
var IX_TR={ship:"\u0283\u026ap",book:"b\u028ak",bed:"bed",cat:"k\u00e6t",cup:"k\u028cp",hot:"h\u0252t",about:"\u0259\u02Eaba\u028at",sheep:"\u0283i\u02d0p",food:"fu\u02d0d",car:"k\u0251\u02d0",door:"d\u0254\u02d0",bird:"b\u025c\u02d0d",day:"de\u026a",my:"ma\u026a",boy:"b\u0254\u026a",go:"\u0261\u0259\u028a",now:"na\u028a",near:"n\u026a\u0259",hair:"he\u0259",tour:"t\u028a\u0259",pen:"pen",ten:"ten",fan:"f\u00e6n",think:"\u03b8\u026a\u014bk",sip:"s\u026ap",church:"t\u0283\u025c\u02d0t\u0283",hat:"h\u00e6t",bad:"b\u00e6d",dog:"d\u0252\u0261",van:"v\u00e6n",this:"\u00f0\u026as",zoo:"zu\u02d0",vision:"\u02c8v\u026a\u0292\u0259n",judge:"d\u0292\u028cd\u0292",man:"m\u00e6n",net:"net",sing:"s\u026a\u014b",leg:"le\u0261",red:"red",yes:"jes",wet:"wet"};
IX_TR.about="\u0259\u02c8ba\u028at";
var IX_V1=[["\u026a","ship"],["\u028a","book"],["e","bed"],["\u00e6","cat"],["\u028c","cup"],["\u0252","hot"],["\u0259","about"]],
 IX_V2=[["i\u02d0","sheep"],["u\u02d0","food"],["\u0251\u02d0","car"],["\u0254\u02d0","door"],["\u025c\u02d0","bird"]],
 IX_D1=[["e\u026a","day"],["a\u026a","my"],["\u0254\u026a","boy"]],IX_D2=[["\u0259\u028a","go"],["a\u028a","now"]],IX_D3=[["\u026a\u0259","near"],["e\u0259","hair"],["\u028a\u0259","tour"]],
 IX_C1=[["p","pen"],["t","ten"],["k","cat"],["f","fan"],["\u03b8","think"],["s","sip"],["\u0283","ship"],["t\u0283","church"],["h","hat"]],
 IX_C2=[["b","bad"],["d","dog"],["\u0261","go"],["v","van"],["\u00f0","this"],["z","zoo"],["\u0292","vision"],["d\u0292","judge"],["m","man"],["n","net"],["\u014b","sing"],["l","leg"],["r","red"],["j","yes"],["w","wet"]];
function ixT(a,c){return '<button type="button" class="ix-t '+c+'" data-ia-say="'+esc(a[1])+'" aria-label="'+esc(a[1])+'"><span class="ix-i">/'+esc(a[0])+'/</span><span class="ix-w">'+esc(a[1])+'</span><span class="ix-tr">/'+esc(IX_TR[a[1]])+'/</span></button>'}
function ixG(title,list,c,cols){return '<div class="ix-p"><h4 class="ix-ph">'+title+'</h4><div class="ix-tiles" style="--cols:'+cols+'">'+list.map(function(a){return ixT(a,c)}).join("")+'</div></div>'}
function ixLeg(){return '<div class="ix-leg"><span><i class="c-mono"></i>12 nguy\u00ean \u00e2m \u0111\u01a1n</span><span><i class="c-dip"></i>8 nguy\u00ean \u00e2m \u0111\u00f4i</span><span><i class="c-vl"></i>9 ph\u1ee5 \u00e2m v\u00f4 thanh</span><span><i class="c-vd"></i>15 ph\u1ee5 \u00e2m h\u1eefu thanh</span></div>'}
function ixCmp(cols){return '<div class="ix-cmp">'+cols.map(function(c){return '<div class="ix-cc"><h4 class="ix-pair">'+c.h+'</h4>'+(c.w?'<div class="ix-wp">'+c.w.map(function(w){return '<button type="button" class="ix-wb" data-ia-say="'+esc(w[0])+'"><b>'+esc(w[0])+'</b> <span>/'+esc(w[1])+'/</span></button>'}).join("")+'</div>':"")+'<p class="ix-nt">'+c.n+'</p>'+(c.s?'<div class="ix-ws">'+c.s+'</div>':"")+'<img src="'+c.img+'" alt="'+esc(c.h)+'"></div>'}).join("")+'</div>'}
var IX_B=[
 {t:"The English IPA chart",s:"20 vowels / nguy\u00ean \u00e2m \u00b7 24 consonants / ph\u1ee5 \u00e2m",c:"ix-s1",b:function(){return ixLeg()+'<div class="ix-two"><div class="ix-p"><h4 class="ix-ph">20 Vowels \u00b7 Nguy\u00ean \u00e2m</h4><div class="ix-tiles" style="--cols:4">'+IX_V1.concat(IX_V2).map(function(a){return ixT(a,"c-mono")}).join("")+IX_D1.concat(IX_D2,IX_D3).map(function(a){return ixT(a,"c-dip")}).join("")+'</div></div><div class="ix-p"><h4 class="ix-ph">24 Consonants \u00b7 Ph\u1ee5 \u00e2m</h4><div class="ix-tiles" style="--cols:6">'+IX_C1.map(function(a){return ixT(a,"c-vl")}).join("")+IX_C2.map(function(a){return ixT(a,"c-vd")}).join("")+'</div></div></div>'}},
 {t:"Vowels \u2014 Nguy\u00ean \u00e2m",s:"Monophthongs \u00b7 12 \u00e2m \u2014 Diphthongs \u00b7 8 \u00e2m",c:"ix-s2",b:function(){return '<div class="ix-two">'+ixG("Monophthongs \u00b7 12 \u00e2m",IX_V1.concat(IX_V2),"c-mono",3)+ixG("Diphthongs \u00b7 8 \u00e2m",IX_D1.concat(IX_D2,IX_D3),"c-dip",3)+'</div>'}},
 {t:"Monophthongs \u2014 Nguy\u00ean \u00e2m \u0111\u01a1n",s:"Ng\u1eafn v\u00e0 d\u00e0i",c:"ix-s3",b:function(){return '<div class="ix-two">'+ixG("Nguy\u00ean \u00e2m ng\u1eafn \u00b7 7",IX_V1,"c-mono",3)+ixG("Nguy\u00ean \u00e2m d\u00e0i \u00b7 5",IX_V2,"c-mono",3)+'</div>'}},
 {t:"Diphthongs \u2014 Nguy\u00ean \u00e2m \u0111\u00f4i",s:"Chuy\u1ec3n v\u1ec1 /\u026a/, /\u028a/ ho\u1eb7c /\u0259/",c:"ix-s4",b:function(){return '<div class="ix-three">'+ixG("Chuy\u1ec3n v\u1ec1 /\u026a/",IX_D1,"c-dip",1)+ixG("Chuy\u1ec3n v\u1ec1 /\u028a/",IX_D2,"c-dip",1)+ixG("Chuy\u1ec3n v\u1ec1 /\u0259/",IX_D3,"c-dip",1)+'</div>'}},
 {t:"Consonants \u2014 Ph\u1ee5 \u00e2m",s:"Voiceless \u00b7 9 \u2014 Voiced \u00b7 15",c:"ix-s5",b:function(){return '<div class="ix-two">'+ixG("Voiceless \u00b7 9",IX_C1,"c-vl",3)+ixG("Voiced \u00b7 15",IX_C2,"c-vd",3)+'</div>'}},
 {t:"Ph\u00e2n bi\u1ec7t nguy\u00ean \u00e2m d\u1ec5 nh\u1ea7m",s:"Nghe, nh\u00ecn h\u00ecnh mi\u1ec7ng r\u1ed3i so s\u00e1nh",c:"ix-s6",b:function(){return ixCmp([
   {h:"/\u026a/ \u2194 /i\u02d0/",w:[["ship","\u0283\u026ap"],["sheep","\u0283i\u02d0p"]],n:"/i\u02d0/: l\u01b0\u1ee1i cao v\u00e0 tr\u01b0\u1edbc h\u01a1n, th\u01b0\u1eddng d\u00e0i h\u01a1n.",img:IX_IMG.i3},
   {h:"/e/ \u2194 /\u00e6/",w:[["bed","bed"],["bad","b\u00e6d"]],n:"/\u00e6/: m\u1edf h\u00e0m r\u1ed9ng h\u01a1n, l\u01b0\u1ee1i th\u1ea5p h\u01a1n.",img:IX_IMG.i1},
   {h:"/\u028a/ \u2194 /u\u02d0/",w:[["full","f\u028al"],["fool","fu\u02d0l"]],n:"/u\u02d0/: th\u01b0\u1eddng d\u00e0i h\u01a1n, m\u00f4i tr\u00f2n; v\u1ecb tr\u00ed l\u01b0\u1ee1i c\u00f3 th\u1ec3 thay \u0111\u1ed5i theo gi\u1ecdng.",img:IX_IMG.i2}])}},
 {t:"Ph\u1ee5 \u00e2m: v\u1ecb tr\u00ed l\u01b0\u1ee1i & \u0111\u1ed9 rung",s:"Ba c\u1eb7p ph\u1ee5 \u00e2m d\u1ec5 nh\u1ea7m",c:"ix-s7",b:function(){return ixCmp([
   {h:"/\u03b8/ \u2194 /\u00f0/",n:"\u0110\u1ea7u l\u01b0\u1ee1i ch\u1ea1m nh\u1eb9 gi\u1eefa r\u0103ng. Th\u1ed5i h\u01a1i /\u03b8/; th\u00eam rung thanh qu\u1ea3n /\u00f0/.",s:'<button type="button" class="ix-wb" data-ia-say="think"><b>think</b></button> \u2194 <button type="button" class="ix-wb" data-ia-say="this"><b>this</b></button>',img:IX_IMG.i4},
   {h:"/s/ \u2194 /\u0283/",n:"/s/: l\u01b0\u1ee1i g\u1ea7n l\u1ee3i tr\u00ean; /\u0283/: l\u01b0\u1ee1i l\u00f9i v\u1ec1 sau l\u1ee3i, m\u00f4i c\u00f3 th\u1ec3 h\u01a1i tr\u00f2n.",s:'<button type="button" class="ix-wb" data-ia-say="sip"><b>sip</b></button> \u2194 <button type="button" class="ix-wb" data-ia-say="ship"><b>ship</b></button>',img:IX_IMG.i5},
   {h:"/t\u0283/ \u2194 /d\u0292/",n:"Ch\u1eb7n h\u01a1i r\u1ed3i nh\u1ea3 qua khe h\u1eb9p sau l\u1ee3i. /t\u0283/ v\u00f4 thanh, /d\u0292/ h\u1eefu thanh.",s:'<button type="button" class="ix-wb" data-ia-say="church"><b>church</b></button> \u2194 <button type="button" class="ix-wb" data-ia-say="judge"><b>judge</b></button>',img:IX_IMG.i6}])}}
];
var IX_Q=[
 ["\u0283\u026ap",["sheep","ship","sip","shop"],1,"/\u026a/ ng\u1eafn, l\u01b0\u1ee1i th\u1ea5p h\u01a1n /i\u02d0/."],
 ["\u0283i\u02d0p",["ship","cheap","shape","sheep"],3,"/i\u02d0/ d\u00e0i, l\u01b0\u1ee1i cao v\u00e0 h\u01b0\u1edbng tr\u01b0\u1edbc."],
 ["\u03b8\u026a\u014bk",["think","sink","thin","thank"],0,"/\u03b8/: \u0111\u1ea7u l\u01b0\u1ee1i ch\u1ea1m nh\u1eb9 gi\u1eefa hai h\u00e0m r\u0103ng, kh\u00f4ng rung thanh qu\u1ea3n."],
 ["\u00f0\u026as",["these","dish","this","thus"],2,"/\u00f0/: c\u00f9ng v\u1ecb tr\u00ed /\u03b8/ nh\u01b0ng c\u00f3 rung thanh qu\u1ea3n."],
 ["t\u0283\u025c\u02d0t\u0283",["charge","church","chess","search"],1,"/t\u0283/ l\u00e0 ph\u1ee5 \u00e2m t\u1eafc-x\u00e1t v\u00f4 thanh; /\u025c\u02d0/ l\u00e0 nguy\u00ean \u00e2m d\u00e0i."],
 ["d\u0292\u028cd\u0292",["charge","jazz","jog","judge"],3,"/d\u0292/ l\u00e0 ph\u1ee5 \u00e2m t\u1eafc-x\u00e1t h\u1eefu thanh; /\u028c/ l\u00e0 nguy\u00ean \u00e2m ng\u1eafn."],
 ["tr\u026ap",["trip","drip","trap","trick"],0,"/tr/ l\u00e0 c\u1ee5m /t/ + /r/, kh\u00f4ng ph\u1ea3i \u00e2m v\u1ecb \u0111\u01a1n."],
 ["dr\u026a\u014bk",["trick","drunk","drink","drip"],2,"/dr/ l\u00e0 c\u1ee5m /d/ + /r/; cu\u1ed1i t\u1eeb c\u00f3 /\u014bk/."],
 ["b\u00e6d",["bed","bad","bat","bud"],1,"/\u00e6/: m\u1edf h\u00e0m r\u1ed9ng h\u01a1n /e/."],
 ["bed",["bad","bid","bet","bed"],3,"/e/: h\u00e0m m\u1edf v\u1eeba, l\u01b0\u1ee1i \u1edf ph\u00eda tr\u01b0\u1edbc."]
];
function ixQ(i){var q=IX_Q[i],L="ABCD";return '<div class="ix-q" data-q="'+i+'" data-a="'+L[q[2]]+'" data-w="'+esc(q[1][q[2]])+'"><div class="ix-qh"><span class="ix-k">PRACTICE / NH\u1eacN DI\u1ec6N PHI\u00caN \u00c2M</span><div class="ix-qt">C\u00e2u '+(i+1)+' / '+IX_Q.length+'</div><div class="ix-bar"><i></i></div><small class="ix-prog">0/'+IX_Q.length+' ho\u00e0n th\u00e0nh</small></div><div class="ix-ipa">/'+esc(q[0])+'/</div><div class="ix-opts">'+q[1].map(function(w,j){return '<button type="button" class="ix-opt" data-l="'+L[j]+'"><b>'+L[j]+'</b><span>'+esc(w)+'</span></button>'}).join("")+'</div><div class="ix-fb" aria-live="polite"></div><p class="ix-note" hidden>'+esc(q[3])+'</p><div class="ix-row"><button type="button" class="ix-ls" data-ia-say="'+esc(q[1][q[2]])+'" hidden>\u25b6 Listen</button><button type="button" class="ix-next" hidden>Next \u203a</button></div><small class="ix-hint">Ch\u1ecdn t\u1eeb ti\u1ebfng Anh t\u01b0\u01a1ng \u1ee9ng v\u1edbi phi\u00ean \u00e2m.</small></div>'}
function ixSlides(){var L=IX_B.map(function(x){return ['<h2 class="pn-h pn-h2">'+x.t+'</h2><p class="pn-sub">'+x.s+'</p>'+x.b(),"ix-sl "+x.c]});
 IX_Q.forEach(function(q,i){L.push([ixQ(i),"ix-sl ix-qs"])});return L}
function ixPage(){var h='<div class="lq">';
 IX_B.forEach(function(x,i){h+='<section class="card inner lqs ix"><div class="step"><b class="l">'+(i+1)+'</b><p><b>'+x.t+'</b> \u00b7 '+x.s+'</p></div>'+x.b()+'</section>'});
 h+='<section class="card inner lqs ix ix-quiz"><div class="step"><b class="l">8</b><p><b>Practice</b> \u00b7 Nh\u1eadn di\u1ec7n phi\u00ean \u00e2m. Ch\u1ecdn t\u1eeb ti\u1ebfng Anh \u0111\u00fang.</p></div><div class="ix-qs-list">';
 IX_Q.forEach(function(q,i){h+=ixQ(i)});
 return h+'</div><div class="row"><button type="button" class="btn-o ix-reset">Làm lại</button></div></section></div>'}
CONTENT["ie-chart"]=ixPage();CONTENT["ie-all-chart"]=CONTENT["ie-chart"];
document.addEventListener("click",function(e){
 var t=e.target;if(!t.closest)return;
 var o=t.closest(".ix-opt");
 if(o){var q=o.closest(".ix-q");if(q.classList.contains("done")||o.classList.contains("no"))return;
  var fb=q.querySelector(".ix-fb");
  if(o.dataset.l===q.dataset.a){o.classList.add("ok");q.classList.add("done");fb.className="ix-fb ok";fb.textContent="Correct!";
   q.querySelector(".ix-note").hidden=false;q.querySelector(".ix-ls").hidden=false;q.querySelector(".ix-next").hidden=false;
   try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(q.dataset.w);u.lang="en-GB";u.rate=.9;speechSynthesis.speak(u)}catch(x){}
  }else{o.classList.add("no");fb.className="ix-fb no";fb.textContent="Try again! Ch\u1ecdn l\u1ea1i \u1edf tr\u00ean"}
  var sc=q.closest(".pres")||q.closest(".ix-quiz")||document,all=sc.querySelectorAll(".ix-q"),d=sc.querySelectorAll(".ix-q.done").length;
  [].forEach.call(sc.querySelectorAll(".ix-prog"),function(p){p.textContent=d+"/"+all.length+" ho\u00e0n th\u00e0nh"});
  [].forEach.call(sc.querySelectorAll(".ix-bar i"),function(b){b.style.width=(d/all.length*100)+"%"});
  return}
 var n=t.closest(".ix-next");
 if(n){var pn=n.closest(".pres")&&document.querySelector(".pres .pr-n");if(pn){pn.click();return}
  var nx=n.closest(".ix-q").nextElementSibling;if(nx&&nx.scrollIntoView)nx.scrollIntoView({behavior:"smooth",block:"center"});return}
 var r=t.closest(".ix-reset");
 if(r){var sc2=r.closest(".ix-quiz")||document;
  [].forEach.call(sc2.querySelectorAll(".ix-q"),function(q){q.classList.remove("done");[].forEach.call(q.querySelectorAll(".ix-opt"),function(b){b.classList.remove("ok","no")});var f=q.querySelector(".ix-fb");f.className="ix-fb";f.textContent="";q.querySelector(".ix-note").hidden=true;q.querySelector(".ix-ls").hidden=true;q.querySelector(".ix-next").hidden=true});
  [].forEach.call(sc2.querySelectorAll(".ix-prog"),function(p){p.textContent="0/"+IX_Q.length+" ho\u00e0n th\u00e0nh"});
  [].forEach.call(sc2.querySelectorAll(".ix-bar i"),function(b){b.style.width="0"})}
});
/* ===== How to use this book (intro slides) ===== */
function hwI(ic,h){return '<div class="hw-i"><span class="hw-ic">'+ic+'</span><div>'+h+'</div></div>'}
function hwC(h,c){return '<div class="hw-c '+(c||"")+'">'+h+'</div>'}
function hwS(n,h){return '<div class="hw-st"><b>'+n+'</b><div>'+h+'</div></div>'}
var HW_B=[
 {t:"Cách dùng sách này",s:"Giới thiệu",c:"hw-s1",b:function(){return '<div class="hw-g3">'+
  hwC('<div class="hw-big">50</div><p>bài học trong sách</p>')+
  hwC('<div class="hw-big">7</div><p>trong đó là <b>bài ôn tập</b></p>','alt')+
  hwC('<div class="hw-big">1</div><p>âm mới trong mỗi bài còn lại</p>')+'</div>'+
  '<p class="hw-p">Mỗi bài còn luyện thêm <b>trọng âm</b> và <b>ngữ điệu</b>, rất quan trọng khi giao tiếp.</p>'+
  '<p class="hw-p">Bạn có thể học <b>một mình</b> hoặc <b>theo lớp cùng giáo viên</b>.</p>'}},
 {t:"Bạn cần chuẩn bị",s:"Trước khi bắt đầu",c:"hw-s2",b:function(){return '<div class="hw-list">'+
  hwI("\ud83c\udfa7","Thiết bị <b>nghe đĩa CD</b> và <b>ghi âm giọng nói</b>")+
  hwI("\ud83e\ude9e","Một <b>chiếc gương nhỏ</b> để so sánh vị trí môi với hình minh họa")+
  hwI("\ud83c\udfad","<b>Mặt nạ</b> (cắt ở trang 185). Dùng ở đầu hầu hết các bài (trừ Bài 1) và để luyện thêm các âm khó.")+'</div>'}},
 {t:"Trước hết, tìm bài quan trọng nhất",s:"Hai bước",c:"hw-s3",b:function(){return '<div class="hw-list">'+
  hwS(1,"Nếu được, xem tiếng mẹ đẻ của bạn trong <b>Danh sách lỗi thường gặp</b> (website: http://www.cambridge.org/elt/elt_projectpage.asp?id=2500905) và in phần đó ra.")+
  hwS(2,"Làm ít nhất một <b>bài kiểm tra chẩn đoán</b> (trang ix–xi).<ul><li>Học một mình: làm <b>Test A</b>.</li><li><b>Test B</b> cần giáo viên hoặc người bản ngữ giúp.</li><li>Học với giáo viên: thầy/cô quyết định có làm hay không.</li></ul>")+'</div>'}},
 {t:"Chọn cách học",s:"Chọn lộ trình",c:"hw-s4",b:function(){return '<div class="hw-g2">'+
  hwC('<h4>Cách 1</h4><p>Học <b>trước các bài quan trọng nhất</b> với bạn.</p>')+
  hwC('<h4>Cách 2</h4><p><b>Học từ đầu</b>, dành nhiều thời gian hơn cho các bài quan trọng nhất.</p>','alt')+'</div>'+
  '<ul class="hw-ul"><li>Có thể học <b>Phần A (nguyên âm)</b> và <b>Phần B (phụ âm)</b> song song.</li><li>Có thể làm thêm <b>bảy bài ôn tập</b>.</li><li>Đọc <b>Making English sounds</b> trước mỗi phần (trang 1–2, 79–80) để nắm từ vựng cần thiết.</li></ul>'}},
 {t:"Các ký hiệu trong sách",s:"Biểu tượng và ý nghĩa",c:"hw-s5",b:function(){return '<div class="hw-list">'+
  hwI("\ud83d\udd0a","Phần này có <b>ghi âm</b>.")+
  hwI("\ud83d\udd11","Đáp án ở phần <b>Key</b> (trang 186–224).")+
  hwI("\ud83d\udc65","Bài này hợp để làm <b>theo cặp hoặc nhóm</b>. Học một mình thì tưởng tượng có bạn học cùng.")+
  hwI("\ud83c\udfad","<b>Dùng mặt nạ</b> (xem trang vi).")+
  hwI("\ud83c\udf10","<b>Vào website</b> để luyện thêm.")+'</div>'}},
 {t:"Các ký hiệu khác",s:"Ngữ điệu, trọng âm và IPA",c:"hw-s6",b:function(){return '<div class="hw-g2">'+
  hwC('<h4>Ngữ điệu</h4><p>Dùng mũi tên: <span class="hw-ar">\u2197 \u2198</span></p>')+
  hwC('<h4>Trọng âm từ</h4><p>In <b>đậm</b>, ví dụ pro<b>nun</b>ciation, <b>stu</b>dent</p>','alt')+
  hwC('<h4>Trọng âm câu</h4><p><u>Gạch chân</u>: <u>Sentence</u> <u>stress</u> is <u>shown</u> with <u>underlining</u>.</p><p>Hoặc dùng chấm to và nhỏ: <span class="hw-dots"><i class="b"></i><i></i> <i class="b"></i> <i></i> <i class="b"></i> <i></i> <i class="b"></i><i></i><i></i><i></i></span></p>')+
  hwC('<h4>Ký hiệu phiên âm</h4><p>Bảng phiên âm quốc tế <b>(IPA)</b>. Không biết ký hiệu vẫn dùng được sách, nhưng học IPA giúp bạn tra cách đọc từ mới trong từ điển. <i>Cambridge Advanced Learner’s Dictionary</i> dùng các ký hiệu này.</p>')+'</div>'}},
 {t:"Cặp từ tối thiểu và hội thoại",s:"Hai dạng bài tập",c:"hw-s7",b:function(){return '<div class="hw-g2">'+
  hwC('<h4>Bài tập 2 · Cặp từ tối thiểu</h4><p>Hầu hết các bài (trừ Bài 1) luyện phân biệt hai âm trong <b>từ và câu</b>.</p><p>Nếu tiếng Việt không có một trong hai âm, luyện cặp từ giúp bạn <b>nghe được rồi phát âm được</b> âm tiếng Anh đó.</p>')+
  hwC('<h4>Hội thoại</h4><p>Hội thoại có <b>ghi âm</b>. Bạn có thể tua lại đĩa CD để nghe nhiều lần.</p><p>Nếu không thích tua lại, hãy nghe hội thoại <b>sau khi</b> làm xong bài tập.</p>','alt')+'</div>'}},
 {t:"Mặt nạ (1)",s:"Ở đầu bài tập cặp từ tối thiểu",c:"hw-s8",b:function(){return '<div class="hw-list">'+
  hwI("\ud83c\udfad","Hầu hết các bài sau Bài 1 đều yêu cầu dùng mặt nạ. Biểu tượng mặt nạ ở đầu bài nghĩa là “dùng mặt nạ”.")+
  hwI("\ud83d\udc42","Bắt đầu với mặt nạ <b>che phần chữ</b>. Chỉ nhìn hình và nghe các cặp âm: trước là từ, sau là câu.")+
  hwI("\ud83c\udfaf","Cách này giúp bạn <b>tập trung nghe</b> âm trước.")+
  hwI("\ud83d\udd01","Sau lần nghe đầu, tua lại đĩa để nghe và nhắc lại.")+'</div>'}},
 {t:"Mặt nạ (2)",s:"Luyện thêm âm khó",c:"hw-s9",b:function(){return '<p class="hw-p">Ví dụ dùng ở cuối bài. Phát âm đúng các âm đối lập và cố nhớ từ, câu.</p><div class="hw-g4">'+
  hwC('<b class="hw-n">1</b><h4>Đeo mặt nạ</h4><p>Nghe và nhắc lại.</p>')+
  hwC('<b class="hw-n">2</b><h4>Bỏ mặt nạ</h4><p>Đọc to.</p>','alt')+
  hwC('<b class="hw-n">3</b><h4>Đeo mặt nạ</h4><p>Nhớ và nói to.</p>')+
  hwC('<b class="hw-n">4</b><h4>Bỏ mặt nạ</h4><p>Đọc to để kiểm tra.</p>','alt')+'</div>'}},
 {t:"Cách luyện thêm",s:"Âm khó",c:"hw-s10",b:function(){return '<div class="hw-list">'+
  hwS(1,"<b>Làm thẻ chơi</b>: photo bảng cặp từ tối thiểu (khoảng 4 bản) rồi cắt từng cặp. Chơi các trò thẻ trong bài ôn tập.<ul><li>Học một mình: <b>Pick up pairs</b> (Bài 7, trang 27) hoặc <b>Pick up same sounds</b> (Bài 14, trang 52).</li></ul>")+
  hwS(2,"<b>Xem website</b> (http://www.cambridge.org/elt/elt_projectpage.asp?id=2500905) để tìm thêm tài liệu luyện âm này.")+'</div>'}}
];
function hwSlides(){return HW_B.map(function(x){return ['<h2 class="pn-h pn-h2">'+x.t+'</h2><p class="pn-sub">'+x.s+'</p>'+x.b(),"hw-sl "+x.c]})}
function hwPage(){var h='<div class="lq">';HW_B.forEach(function(x,i){h+='<section class="card inner lqs hw"><div class="step"><b class="l">'+(i+1)+'</b><p><b>'+x.t+'</b> \u00b7 '+x.s+'</p></div>'+x.b()+'</section>'});return h+'</div>'}
CONTENT["ie-howto"]=hwPage();CONTENT["ie-all-howto"]=CONTENT["ie-howto"];
/* ===== Diagnostic Test A ===== */
var TRK={};
var TRK_LINK={};
(function(){
var TA={},PEND={};
function fmt(t){t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+":"+("0"+(t%60)).slice(-2)}
function au(k){
  if(TA[k])return TA[k];
  var a=new Audio(TRK[k]);a.preload="metadata";TA[k]=a;
  ["timeupdate","loadedmetadata","durationchange","play","pause","ended","seeked"].forEach(function(n){a.addEventListener(n,sync)});
  a.addEventListener("loadedmetadata",function(){if(PEND[k]!=null&&isFinite(a.duration)){a.currentTime=PEND[k]*a.duration;PEND[k]=null;sync()}});
  return a;
}
function sync(){
  var ps=document.querySelectorAll(".trk-p");
  for(var n=0;n<ps.length;n++){
    var p=ps[n],k=p.getAttribute("data-k"),a=TA[k],r=p.querySelector(".trk-r"),t=p.querySelector(".trk-t");
    var d=a&&isFinite(a.duration)?a.duration:0,c=a?a.currentTime:0,f=d?c/d:0;
    if(!p._drag){r.value=Math.round(f*1000)}
    r.style.setProperty("--p",(r.value/10)+"%");
    t.textContent=fmt(c)+" / "+(d?fmt(d):"–:––");
  }
  var bs=document.querySelectorAll("[data-trk]");
  for(var m=0;m<bs.length;m++){var b=bs[m],aa=TA[b.dataset.trk];b.textContent=(aa&&!aa.paused&&!aa.ended)?"\u23f8 Dừng":"\u25b6 Nghe"}
}
function pauseOthers(k){for(var x in TA){if(x!==k&&!TA[x].paused)TA[x].pause()}}
function enhance(){
  var bs=document.querySelectorAll("[data-trk]:not([data-trk-e])");
  for(var n=0;n<bs.length;n++){
    var b=bs[n],k=b.dataset.trk;b.setAttribute("data-trk-e","1");
    if(!TRK[k])continue;
    var p=document.createElement("span");p.className="trk-p";p.setAttribute("data-k",k);
    p.innerHTML='<input type="range" class="trk-r" min="0" max="1000" step="1" value="0" aria-label="Tua audio"><span class="trk-t">0:00 / –:––</span>';
    b.insertAdjacentElement("afterend",p);
  }
  if(bs.length)sync();
}
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-trk]");if(!b)return;
  var k=b.dataset.trk;
  if(!TRK[k]){if(TRK_LINK[k])window.open(TRK_LINK[k],"_blank");return}
  var a=au(k);
  if(!a.paused&&!a.ended){a.pause();return}
  pauseOthers(k);if(a.ended)a.currentTime=0;
  var pr=a.play();if(pr&&pr.catch)pr.catch(function(){});
  sync();
});
function seek(r){
  var p=r.closest(".trk-p"),k=p.getAttribute("data-k"),a=au(k),f=r.value/1000;
  if(isFinite(a.duration)&&a.duration>0){a.currentTime=f*a.duration;PEND[k]=null}else{PEND[k]=f}
  sync();
}
document.addEventListener("input",function(e){var r=e.target;if(r&&r.classList&&r.classList.contains("trk-r"))seek(r)});
document.addEventListener("pointerdown",function(e){var r=e.target;if(r&&r.classList&&r.classList.contains("trk-r")){r.closest(".trk-p")._drag=1;au(r.closest(".trk-p").getAttribute("data-k"))}},true);
["pointerup","pointercancel"].forEach(function(n){document.addEventListener(n,function(){[].forEach.call(document.querySelectorAll(".trk-p"),function(p){p._drag=0});sync()},true)});
document.addEventListener("keydown",function(e){var r=e.target;if(r&&r.classList&&r.classList.contains("trk-r")){e.stopPropagation()}},false);
var tm=null;function later(){clearTimeout(tm);tm=setTimeout(enhance,80)}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes.length){later();return}}}).observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState!=="loading")enhance();else document.addEventListener("DOMContentLoaded",enhance);
})();

/* ===== 4c matching (nối nước - quốc tịch) ===== */
(function(){
var NS="http://www.w3.org/2000/svg";
function item(w,sd,v){var l=w.querySelectorAll('.u9i[data-s="'+sd+'"]');for(var i=0;i<l.length;i++)if(l[i].dataset.v===v)return l[i];return null}
function sc(box){var r=box.getBoundingClientRect();return box.offsetWidth&&r.width?r.width/box.offsetWidth:1}
function pos(el,box,side){var r=el.getBoundingClientRect(),b=box.getBoundingClientRect(),k=sc(box);return [((side==="r"?r.right:r.left)-b.left)/k,(r.top+r.height/2-b.top)/k]}
function pth(a,b){var d=Math.max(30,Math.abs(b[0]-a[0])*.5);return "M"+a[0]+","+a[1]+" C"+(a[0]+d)+","+a[1]+" "+(b[0]-d)+","+b[1]+" "+b[0]+","+b[1]}
function line(svg,d,cls){var p=document.createElementNS(NS,"path");p.setAttribute("d",d);p.setAttribute("class","u9l"+(cls?" "+cls:""));svg.appendChild(p)}
function draw(w){
  var box=w.querySelector(".u9c"),svg=w.querySelector(".u9svg");
  while(svg.firstChild)svg.removeChild(svg.firstChild);
  if(!box.offsetWidth)return;
  var m=w._m||{},res=w._r||{},used={};
  for(var c in m){
    var ce=item(w,"c",c),ne=item(w,"n",m[c]);if(!ce||!ne)continue;used[m[c]]=1;
    line(svg,pth(pos(ce,box,"r"),pos(ne,box,"l")),res[c]===1?"ok":res[c]===0?"no":"");
  }
  if(w._d&&w._d.pt){var se=w._d.el,r=w._d.side==="c"?pos(se,box,"r"):pos(se,box,"l");line(svg,w._d.side==="c"?pth(r,w._d.pt):pth(w._d.pt,r),"drag")}
  [].forEach.call(w.querySelectorAll(".u9i"),function(e){
    var sd=e.dataset.s,v=e.dataset.v,on=sd==="c"?(v in m):!!used[v];
    e.classList.toggle("on",on);e.classList.toggle("sel",!!(w._s&&w._s===e));
    var ok=null;if(sd==="c"&&res[v]!==undefined)ok=res[v];if(sd==="n"){for(var c2 in m)if(m[c2]===v&&res[c2]!==undefined)ok=res[c2]}
    e.classList.toggle("ok",ok===1);e.classList.toggle("no",ok===0);
  });
}
function ans(w){var o={};w.dataset.ans.split("|").forEach(function(x){var p=x.split(":");o[p[0]]=p[1]});return o}
function connect(w,c,n){
  var m=w._m=w._m||{};for(var k in m){if(m[k]===n)delete m[k]}
  m[c]=n;w._r={};w._s=null;w.querySelector(".u9sc").textContent="";draw(w);
}
function point(w,e){var c=w.querySelector(".u9c"),b=c.getBoundingClientRect(),k=sc(c);return [(e.clientX-b.left)/k,(e.clientY-b.top)/k]}
document.addEventListener("pointerdown",function(e){
  var el=e.target.closest&&e.target.closest(".u9i");if(!el)return;
  var w=el.closest(".u9"),sd=el.dataset.s;
  if(w._s&&w._s.dataset.s!==sd){var c=sd==="n"?w._s.dataset.v:el.dataset.v,n=sd==="n"?el.dataset.v:w._s.dataset.v;connect(w,c,n);return}
  w._s=el;w._d={el:el,side:sd,pt:null,moved:0,x:e.clientX,y:e.clientY};draw(w);
  function mv(ev){var d=w._d;if(!d)return;if(Math.abs(ev.clientX-d.x)+Math.abs(ev.clientY-d.y)>6)d.moved=1;if(d.moved){d.pt=point(w,ev);draw(w)}}
  function up(ev){
    document.removeEventListener("pointermove",mv,true);document.removeEventListener("pointerup",up,true);document.removeEventListener("pointercancel",up,true);
    var d=w._d;w._d=null;
    if(d&&d.moved){
      var t=document.elementFromPoint(ev.clientX,ev.clientY),te=t&&t.closest&&t.closest(".u9i");
      if(te&&te.closest(".u9")===w&&te.dataset.s!==d.side){connect(w,d.side==="c"?d.el.dataset.v:te.dataset.v,d.side==="c"?te.dataset.v:d.el.dataset.v);return}
      w._s=null;
    }
    draw(w);
  }
  document.addEventListener("pointermove",mv,true);document.addEventListener("pointerup",up,true);document.addEventListener("pointercancel",up,true);
  e.preventDefault();
},true);
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-u9]");if(!b)return;
  var w=b.closest(".u9"),a=b.dataset.u9,sc=w.querySelector(".u9sc"),A=ans(w);w._m=w._m||{};
  if(a==="clr"){w._m={};w._r={};w._s=null;sc.textContent="";draw(w);return}
  if(a==="show"){w._m={};for(var c in A)w._m[c]=A[c];w._r={};for(var c2 in A)w._r[c2]=1;w._s=null;sc.textContent="8/8";draw(w);return}
  if(a==="chk"){var ok=0,tot=0;w._r={};for(var k in A){tot++;if(w._m[k]===A[k]){ok++;w._r[k]=1}else if(w._m[k]){w._r[k]=0}}
    sc.textContent=ok+"/"+tot+" đúng"+(w._m&&Object.keys(w._m).length<tot?" · còn "+(tot-Object.keys(w._m).length)+" chưa nối":"");draw(w)}
});
function setup(){
  var l=document.querySelectorAll(".u9:not([data-e])");
  for(var i=0;i<l.length;i++){var w=l[i];w.setAttribute("data-e","1");w._m={};w._r={};(function(w){try{new ResizeObserver(function(){draw(w)}).observe(w.querySelector(".u9c"))}catch(x){}})(w);draw(w)}
}
var tm=null;function later(){clearTimeout(tm);tm=setTimeout(setup,80)}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes.length){later();return}}}).observe(document.documentElement,{childList:true,subtree:true});
window.addEventListener("resize",function(){[].forEach.call(document.querySelectorAll(".u9"),draw)});
if(document.readyState!=="loading")setup();else document.addEventListener("DOMContentLoaded",setup);
})();

(function(){try{

(function(){var C=5,q=0;
function idx(s){var b=s.querySelector('.step b.l');if(b){var c=b.textContent.trim().toLowerCase(),n=parseInt(c,10);if(!isNaN(n))return (n-1+C*20)%C;if(c)return (c.charCodeAt(0)-97+C*20)%C}return null}
function chips(){document.querySelectorAll('.lq select:not([data-chips]),.pres .pr-s select:not([data-chips])').forEach(function(s){var sc=s.closest('section'),typed=sc&&sc.querySelector('.bank');if(!typed&&!s.closest('.pres'))return;s.dataset.chips=1;if(typed){var w=document.createElement('span');w.className='chips-sel';w.dataset.typed=1;var inp=document.createElement('input');inp.type='text';inp.className='gap-in';inp.placeholder='type here';inp.autocomplete='off';inp.spellcheck=false;inp.oninput=function(){var v=inp.value.trim().toLowerCase(),m='';Array.prototype.forEach.call(s.options,function(o){if(o.value!==''&&o.textContent.trim().toLowerCase()===v)m=o.value});inp.dataset.m=m?'1':'';s.value=m;s.dispatchEvent(new Event('change',{bubbles:true}));sync()};w.appendChild(inp);s.insertAdjacentElement('afterend',w);return}var box=document.createElement('div');box.className='chips-sel';Array.prototype.forEach.call(s.options,function(o){if(o.value==='')return;var b=document.createElement('button');b.type='button';b.textContent=o.textContent.replace(/\s+/g,' ').trim();b.dataset.v=o.value;b.onclick=function(){if(s.disabled)return;s.value=(s.value===o.value)?'':o.value;s.dispatchEvent(new Event('change',{bubbles:true}));sync()};box.appendChild(b)});s.insertAdjacentElement('afterend',box);if(Array.prototype.every.call(box.children,function(b){return b.textContent.length<=3}))box.dataset.short=1})}
function sync(){document.querySelectorAll('.chips-sel').forEach(function(box){var s=box.previousElementSibling;if(!s||s.tagName!=='SELECT')return;box.className='chips-sel'+(s.classList.contains('ok')?' ok':'')+(s.classList.contains('no')?' no':'')+(s.disabled?' dis':'');var ti=box.querySelector('input.gap-in');if(ti){if(s.value!==''){var oo=s.options[s.selectedIndex];if(oo&&ti.value.trim().toLowerCase()!==oo.textContent.trim().toLowerCase())ti.value=oo.textContent.trim();ti.dataset.m='1'}else if(ti.dataset.m==='1'){ti.value='';ti.dataset.m=''}ti.disabled=s.disabled;return}Array.prototype.forEach.call(box.children,function(b){b.classList.toggle('on',s.value===b.dataset.v)})})}
document.addEventListener('click',function(){setTimeout(sync,0)},true);
function scan(){q=0;document.querySelectorAll('.lq .lqs:not(.mag),.pres .pr-s:not(.mag):not(.pr-title)').forEach(function(s,i){var k=idx(s);if(k===null)k=i%C;s.classList.add('mag','k'+k)});chips();sync()}
try{new MutationObserver(function(){if(!q){q=1;requestAnimationFrame(scan)}}).observe(document.body,{childList:true,subtree:true});scan()}catch(e){}
})();

}catch(err){console.warn("block 17",err)}})();
(function(){try{

(function(){function norm(s){return String(s||'').replace(/[\s%]/g,'').toLowerCase()}
document.addEventListener('click',function(e){var pb=e.target.closest&&e.target.closest('[data-pos]');if(pb){Array.prototype.forEach.call(pb.parentNode.children,function(c){c.classList.remove('on')});pb.classList.add('on');return}
  var t=e.target.closest&&e.target.closest('[data-br]');if(!t)return;var box=t.closest('.br-box');if(!box)return;var m=t.dataset.br,ok=0,n=0;
  Array.prototype.forEach.call(box.querySelectorAll('select[data-k]'),function(x){if(x.dataset.fixed)return;n++;
    if(m==='rst'){x.value='';x.classList.remove('ok','no')}
    else if(m==='show'){x.value=x.dataset.k;x.classList.remove('no');x.classList.add('ok');ok++}
    else{x.classList.remove('ok','no');if(x.value===x.dataset.k){x.classList.add('ok');ok++}else if(x.value){x.classList.add('no')}}});
  var o=t.parentNode.querySelector('.br-score');if(o)o.textContent=m==='rst'?'':(m==='show'?'Answers shown':ok+' / '+n)});
document.addEventListener('change',function(e){var x=e.target;if(x.matches&&x.matches('.br-box select'))x.classList.remove('ok','no')});
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('.ws-syl,[data-ws]');if(!t)return;var root=t.closest('.lq')||document;
  if(t.classList.contains('ws-syl')){var w=t.parentNode;Array.prototype.forEach.call(w.children,function(c){c.classList.remove('on')});t.classList.add('on');w.classList.remove('ok','no');return}
  var m=t.dataset.ws,ok=0,ws=Array.prototype.slice.call(root.querySelectorAll('.ws-w'));
  ws.forEach(function(w){var k=+w.dataset.k,ch=Array.prototype.slice.call(w.children),sel=ch.findIndex(function(c){return c.classList.contains('on')});
    if(m==='rst'){ch.forEach(function(c){c.classList.remove('on')});w.classList.remove('ok','no')}
    else if(m==='show'){ch.forEach(function(c,i){c.classList.toggle('on',i===k)});w.classList.remove('no');w.classList.add('ok');ok++}
    else{w.classList.remove('ok','no');if(sel===k){w.classList.add('ok');ok++}else if(sel>=0){w.classList.add('no')}}});
  var o=root.querySelector('.ws-score');if(o)o.textContent=m==='rst'?'':(m==='show'?'Answers shown':ok+' / '+ws.length)});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-fam]');if(!b)return;var k=b.dataset.fam,root=b.closest('section')||document;
if(k==='audio'){var a=b.closest('.audio').querySelector('audio'),f=document.createElement('input');f.type='file';f.accept='audio/*';f.onchange=function(){if(f.files[0]){a.src=URL.createObjectURL(f.files[0]);a.play&&a.play().catch(function(){})}};f.click();return}
var gs=root.querySelectorAll('.mf .gap'),sc=root.querySelector('.fam-score');
if(k==='check'){var n=0;gs.forEach(function(g){var r=norm(g.value)===norm(g.dataset.ans);if(r)n++;g.classList.toggle('ok',r);g.classList.toggle('no',!r&&g.value.trim()!=='')});if(sc)sc.textContent=n+' / '+gs.length+' correct'}
else if(k==='reset'){gs.forEach(function(g){g.value='';g.classList.remove('ok','no')});if(sc)sc.textContent=''}
else if(k==='show'){gs.forEach(function(g){g.value=g.dataset.ans;g.classList.add('ok');g.classList.remove('no')});if(sc)sc.textContent=''}
});})();

}catch(err){console.warn("block 18",err)}})();
(function(){try{

(function(){
function rowSel(r,v,show){var bs=r.querySelectorAll("[data-vp]");bs.forEach(function(b){b.classList.toggle("on",b.dataset.vp===v);b.classList.remove("ok","no")});r.dataset.sel=v||""; r.querySelector(".vp-res").textContent=show?r.dataset.w:""}
document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-vp]");
  if(b){var r=b.closest(".vp-r");if(r.dataset.ex)return;rowSel(r,b.dataset.vp,false);return}
  var c=t.closest("[data-vpc]");
  if(c){var root=c.closest(".vpx")||document,rows=Array.prototype.slice.call(root.querySelectorAll(".vp-r:not(.ex)")),sc=root.querySelector(".score"),k=c.dataset.vpc;
    if(k==="chk"){var n=0;rows.forEach(function(r){var s=r.dataset.sel;if(!s)return;var ok=s===r.dataset.k,sb=r.querySelector('[data-vp="'+s+'"]');sb.classList.remove("on");sb.classList.add(ok?"ok":"no");r.querySelector(".vp-res").textContent=ok?r.dataset.w:"";if(ok)n++});sc.textContent=n+" / "+rows.length+" correct"}
    else if(k==="show"){rows.forEach(function(r){rowSel(r,r.dataset.k,true);r.querySelector('[data-vp="'+r.dataset.k+'"]').classList.add("ok");r.querySelector('[data-vp="'+r.dataset.k+'"]').classList.remove("on")});sc.textContent="Answers shown"}
    else{rows.forEach(function(r){rowSel(r,"",false)});sc.textContent=""}
    return}
  var w=t.closest(".vb-w");if(w){w.classList.toggle("pos");return}
  var sy=t.closest("[data-say]");if(sy){try{var u=new SpeechSynthesisUtterance(sy.dataset.say);u.lang="en-GB";u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(x){}}
});
})();

}catch(err){console.warn("block 19",err)}})();
(function(){try{

(function(){
function ok(e){e.classList.add("ok");e.classList.remove("no")}
document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-show]");
  if(b){var id=b.dataset.show,sc=b.closest(".pr-s")||document.getElementById(id)||document,sc2=document.getElementById(id);
    var sel=(b.closest(".pr-s")?sc:(sc2||sc)).querySelectorAll("select[data-ans]");
    sel.forEach(function(x){if(!x.disabled){x.value=x.dataset.ans;ok(x)}});
    var out=document.getElementById({quotes:"score",m1:"s_m1",m2:"s_m2",pvs:"s_pv"}[id]);if(out)out.textContent="Answers shown";return}
  b=t.closest("[data-showpa]");
  if(b){var sc=b.closest(".pr-s")||document;sc.querySelectorAll(".vb-pa").forEach(function(x){x.hidden=false});return}
  b=t.closest("[data-showkey]");
  if(b){var sc=b.closest(".pr-s")||document,ins=sc.querySelectorAll("#conv input,.conv input");
    ins.forEach(function(x,k){var a=window.EF1A_KEY&&window.EF1A_KEY[k];if(a&&!x.readOnly){x.value=a.split("|")[0];ok(x)}});
    var o=sc.querySelector("#score2")||document.getElementById("score2");if(o)o.textContent="Answers shown"}
});
})();

}catch(err){console.warn("block 20",err)}})();
(function(){try{

document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-showp]");if(!b)return;
  var sc=b.closest(".pr-s")||document,id=b.dataset.showp;
  if(id==="cards"){sc.querySelectorAll("#cards input,.cd input").forEach(function(x,k){var w=(window.EF_PW||[])[k];if(w&&!x.readOnly){x.value=w;x.classList.add("ok");x.classList.remove("no")}});var o=document.getElementById("scP");if(o)o.textContent="Answers shown"}
  else{sc.querySelectorAll("#mlist select,.mrow select").forEach(function(x){x.value=x.dataset.ans;x.classList.add("ok");x.classList.remove("no")});var o=document.getElementById("scM");if(o)o.textContent="Answers shown"}
});

}catch(err){console.warn("block 21",err)}})();
(function(){try{

document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-showls]");
  if(b){var sc=b.closest(".pr-s")||document;sc.querySelectorAll("#lsm select,.mrow select").forEach(function(x){if(x.disabled)return;var n=x.parentNode.firstChild&&x.parentNode.firstChild.textContent.trim(),k=window.EF_LSKEY&&window.EF_LSKEY[n];if(k){x.value=k;x.classList.add("ok");x.classList.remove("no")}});var o=document.getElementById("lsSc");if(o)o.textContent="Answers shown";return}
  b=t.closest("[data-ashl]");
  if(b){var d=b.closest(".vb-as"),sc=b.closest("section")||document;(d?[d]:Array.prototype.slice.call(sc.querySelectorAll(".vb-as"))).forEach(function(x){x.classList.toggle("off")})}
});

}catch(err){console.warn("block 22",err)}})();
(function(){try{

(function(){
var HW=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve"];
var MW={5:"five",10:"ten",20:"twenty",25:"twenty-five"};
var DG={0:"",5:"oh five",10:"ten",15:"fifteen",20:"twenty",25:"twenty-five",30:"thirty",35:"thirty-five",40:"forty",45:"forty-five",50:"fifty",55:"fifty-five"};
function clk(root){
  var h=+root.querySelector('[data-clk="h"]').value,m=+root.querySelector('[data-clk="m"]').value,nx=h%12+1,w1,w2;
  w1=m===0?HW[h]+" o’clock":HW[h]+" "+DG[m];
  if(m===0)w2=HW[h]+" o’clock";else if(m===15)w2="a quarter past "+HW[h];else if(m===30)w2="half past "+HW[h];else if(m===45)w2="a quarter to "+HW[nx];
  else if(m<30)w2=MW[m]+" past "+HW[h];else w2=MW[60-m]+" to "+HW[nx];
  root.querySelector(".clk-1").textContent=w1;root.querySelector(".clk-2").textContent=w2;
  var b=root.querySelectorAll(".vb-say");b[0].dataset.say=w1;b[1].dataset.say=w2;
  root.querySelector(".clk-h").setAttribute("transform","rotate("+((h%12)*30+m*.5)+" 60 60)");
  root.querySelector(".clk-m").setAttribute("transform","rotate("+(m*6)+" 60 60)");
}
document.addEventListener("change",function(e){
  var t=e.target;if(!t.closest)return;
  var c=t.closest(".clk");if(c&&t.dataset.clk){clk(c);return}
  var k=t.closest(".rd-chks");if(k){var box=k.parentNode,n=k.querySelectorAll("input:checked").length;box.querySelector(".rd-cnt b").textContent=n}
});
document.addEventListener("click",function(e){
  var b=e.target.closest&&e.target.closest("[data-showrd]");if(!b)return;
  var sc=b.closest(".pr-s")||document;
  sc.querySelectorAll("#rdBody .rd-d,.rd-d").forEach(function(r,n){var x=(window.EF_RB||[])[n];if(!x)return;var i=r.querySelector("input"),sl=r.querySelector("select");i.value=x[1];sl.value=x[2];i.classList.add("ok");sl.classList.add("ok");i.classList.remove("no");sl.classList.remove("no")});
  var o=document.getElementById("rdSc");if(o)o.textContent="Answers shown";
});
})();

}catch(err){console.warn("block 23",err)}})();
(function(){try{

(function(){
var K=[["dad|father","caught"],["lemon","olive oil"],["notebook"],["animals","garden","olive trees","grapes"],["sandwich","pitta"]],
    A=["my dad caught","lemon and olive oil","a small blue notebook","animals, a garden, olive trees, and grapes","Greek sandwich with pitta bread"];
function gaps(){return Array.prototype.slice.call(document.querySelectorAll("#ltPhotos .gap,.lt-p .gap"))}
document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-reveal]");
  if(b){var sc=b.closest("[data-rv]")||b.closest(".pr-s")||document;sc.querySelectorAll(".vb-pa").forEach(function(x){x.hidden=false});return}
  b=t.closest("[data-lt]");
  if(b){var g=gaps(),o=document.getElementById("ltSc"),k=b.dataset.lt;
    if(k==="chk"){var n=0;g.forEach(function(x,i){var v=x.value.trim().toLowerCase();var ok=v&&K[i].every(function(w){return w.split("|").some(function(a){return v.indexOf(a)>-1})});if(ok)n++;x.classList.toggle("ok",!!ok);x.classList.toggle("no",!ok&&v!=="")});if(o)o.textContent=n+" / "+g.length+" correct"}
    else if(k==="show"){g.forEach(function(x,i){x.value=A[i];x.classList.add("ok");x.classList.remove("no")});if(o)o.textContent="Answers shown"}
    else{g.forEach(function(x){x.value="";x.classList.remove("ok","no")});if(o)o.textContent=""}
  }
});
})();

}catch(err){console.warn("block 24",err)}})();
(function(){try{

document.addEventListener("click",function(e){
  var t=e.target;if(!t.closest)return;
  var b=t.closest("[data-showgp]");
  if(b){var sc=b.closest(".pr-s")||document.getElementById(b.dataset.showgp)||document;
    sc.querySelectorAll(".gp-s").forEach(function(p){var bs=p.querySelectorAll(".o button"),k=+p.dataset.k;if(!bs[k])return;bs.forEach(function(x){x.classList.remove("on","ok","no")});bs[k].classList.add("on","ok")});return}
  b=t.closest("[data-stress]");
  if(b){var q=document.getElementById("gpQ"),on;if(q){on=q.classList.toggle("st-on")}var sl=b.closest(".pr-s");if(sl){sl.classList.toggle("st-on")}
    document.querySelectorAll(".pres #gpQ,.pres .gp-q").forEach(function(x){x.classList.toggle("st-on")})}
});

}catch(err){console.warn("block 25",err)}})();
(function(){try{
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-pmclr]");if(!b)return;var r=b.closest(".wr-two")||document;Array.prototype.forEach.call(r.querySelectorAll("input.pm-in"),function(i){i.value=""})});
}catch(err){console.warn("block 26",err)}})();
(function(){try{

(function(){
function show(r,i){var cs=r.querySelectorAll(".fc-card");i=Math.max(0,Math.min(cs.length-1,i));
 cs.forEach(function(c,k){c.classList.toggle("on",k===i);c.classList.remove("flip")});
 r.dataset.i=i;r.querySelector(".fc-cnt").textContent=(i+1)+" / "+cs.length;
 r.querySelector(".fc-bar i").style.width=((i+1)/cs.length*100)+"%";
 r.querySelector("[data-fc=prev]").disabled=i===0;r.querySelector("[data-fc=next]").disabled=i===cs.length-1;
 try{speechSynthesis.cancel()}catch(e){}}
function flip(r){var c=r.querySelector(".fc-card.on");if(c)c.classList.toggle("flip")}
function go(r,d){show(r,(+r.dataset.i||0)+d)}
document.addEventListener("click",function(e){
 var b=e.target.closest("[data-fc]");
 if(b){var s=b.closest(".fc-s"),r=s&&s.querySelector(".fc"),k=b.dataset.fc;if(!r)return;
  if(k==="next")go(r,1);else if(k==="prev")go(r,-1);else if(k==="flip")flip(r);
  else if(k==="view"){var l=s.querySelector(".fc-list"),on=l.hidden;l.hidden=!on;r.hidden=on;b.textContent=on?"Flashcards":"List view"}
  return}
 var c=e.target.closest(".fc-card");
 if(c&&!e.target.closest("button")&&c.classList.contains("on"))c.classList.toggle("flip")});
document.addEventListener("keydown",function(e){
 var r=e.target.closest&&e.target.closest(".fc");if(!r)return;
 var k=e.key;
 if(k==="ArrowRight"){e.preventDefault();e.stopPropagation();go(r,1)}
 else if(k==="ArrowLeft"){e.preventDefault();e.stopPropagation();go(r,-1)}
 else if((k===" "||k==="Enter")&&!e.target.closest("button")){e.preventDefault();e.stopPropagation();flip(r)}
},true);
})();

}catch(err){console.warn("block 30",err)}})();
(function(){try{

(function(){
var drag=null,sel=null,sup=0;
function sec(el){return el&&el.closest('section')}
function isDnd(box){var c=sec(box);return !!(c&&c.querySelector('.bank.dnd'))}
function blanks(c){return [].slice.call(c.querySelectorAll('.chips-sel[data-typed]'))}
function val(b){var i=b.querySelector('input.gap-in');return i?i.value.trim():''}
function mark(c){var used=blanks(c).map(val).filter(Boolean).map(function(v){return v.toLowerCase()});
 var cnt={};used.forEach(function(v){cnt[v]=(cnt[v]||0)+1});[].forEach.call(c.querySelectorAll('.bank.dnd .chip'),function(h){var t=h.textContent.trim().toLowerCase(),u=cnt[t]>0;if(u)cnt[t]--;h.classList.toggle('used',u)})}
function put(box,text){
 var inp=box.querySelector('input.gap-in'),s=box.previousElementSibling,c=sec(box);
 if(!inp||!s||s.tagName!=='SELECT'||s.disabled)return;
 if(text&&[].filter.call(c.querySelectorAll('.bank.dnd .chip'),function(h){return h.textContent.trim().toLowerCase()===text.toLowerCase()}).length<2)blanks(c).forEach(function(b){if(b!==box&&val(b).toLowerCase()===text.toLowerCase())put(b,'')});
 inp.value=text;inp.dispatchEvent(new Event('input',{bubbles:true}));
 setTimeout(function(){mark(c)},0);
}
function clrSel(){if(sel){sel.classList.remove('sel');sel=null}}
function under(x,y,c){var el=document.elementFromPoint(x,y),b=el&&el.closest&&el.closest('.chips-sel[data-typed]');return b&&sec(b)===c?b:null}
function hover(b){[].forEach.call(document.querySelectorAll('.chips-sel.dz'),function(x){if(x!==b)x.classList.remove('dz')});if(b)b.classList.add('dz')}
document.addEventListener('pointerdown',function(e){
 if(e.button>0)return;
 var ch=e.target.closest('.bank.dnd .chip'),bx=e.target.closest('.chips-sel[data-typed]'),src=null;
 if(ch)src={el:ch,text:ch.textContent.trim(),from:null};
 else if(bx&&isDnd(bx)&&val(bx))src={el:bx,text:val(bx),from:bx};
 if(!src)return;
 drag={src:src,x:e.clientX,y:e.clientY,moved:false,ghost:null,c:sec(src.el)};
 if(ch)e.preventDefault();
});
document.addEventListener('pointermove',function(e){
 if(!drag)return;
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){
  drag.moved=true;clrSel();
  var g=document.createElement('span');g.className='chip dnd-ghost';g.textContent=drag.src.text;
  var ref=drag.c&&drag.c.querySelector('.bank.dnd .chip');if(ref){var cs=getComputedStyle(ref);g.style.fontSize=cs.fontSize;g.style.padding=cs.padding;g.style.borderRadius=cs.borderRadius;g.style.background='var(--gsoft)';g.style.border='2px solid var(--g1)';g.style.color='var(--ink)';g.style.fontWeight='700'}
  document.body.appendChild(g);drag.ghost=g;
  if(!drag.src.from)drag.src.el.classList.add('dragging');
 }
 if(drag.moved){drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';hover(under(e.clientX,e.clientY,drag.c))}
});
function end(e,cancel){
 if(!drag)return;var d=drag;drag=null;
 if(d.ghost)d.ghost.remove();hover(null);d.src.el.classList&&d.src.el.classList.remove('dragging');
 if(d.moved){
  if(cancel)return;
  var t=under(e.clientX,e.clientY,d.c);
  if(t){put(t,d.src.text)}else if(d.src.from){put(d.src.from,'')}
  d.moved='done';sup=Date.now();
 } else if(!d.src.from){ // tap on a bank chip
  if(sel===d.src.el)clrSel();else{clrSel();sel=d.src.el;sel.classList.add('sel')}
 }
}
document.addEventListener('pointerup',function(e){end(e,false)});
document.addEventListener('pointercancel',function(e){end(e,true)});
document.addEventListener('click',function(e){
 if(Date.now()-sup<80)return;
 var b=e.target.closest('.chips-sel[data-typed]');
 if(b&&isDnd(b)){
  if(sel&&sec(sel)===sec(b)){put(b,sel.textContent.trim());clrSel()}
  else if(val(b)){put(b,'')}
  return;
 }
 if(e.target.closest('[data-flm]')){var c=sec(e.target);if(c)setTimeout(function(){mark(c)},60)}
});
document.addEventListener('dragstart',function(e){if(e.target.closest&&e.target.closest('.bank.dnd'))e.preventDefault()});
})();

}catch(err){console.warn("block 32",err)}})();
(function(){try{
(function(){var D=document;function root(e){return e.closest(".pr-s")||e.closest("section")||D}
function say(t,done){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-GB";u.rate=.9;if(done)u.onend=done;speechSynthesis.speak(u)}catch(x){if(done)done()}}
var tm=null,playing=0;
D.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-ia],[data-ia-say],[data-ia-play],[data-ia-timer]");if(!t)return;var r=root(t),d=t.dataset;
if(d.iaSay!==undefined){say(d.iaSay);return}
if(d.iaPlay!==undefined){playing=0;try{speechSynthesis.cancel()}catch(x){}if(d.iaPlay==="1"){var ls=[].slice.call((t.closest(".lq")||D).querySelectorAll(".ia-say[data-ia-say]")).filter(function(b){return b.closest(".ia-ln")}),i=0;playing=1;(function nx(){if(!playing||i>=ls.length)return;var b=ls[i++];ls.forEach(function(x){x.closest(".ia-ln").style.outline=""});b.closest(".ia-ln").style.outline="2px solid var(--g1)";say(b.dataset.iaSay,nx)})()}return}
if(d.iaTimer){clearInterval(tm);var s=+d.iaTimer,o=r.querySelector(".ia-time");function f(){o.textContent=Math.floor(s/60)+":"+("0"+s%60).slice(-2)}f();tm=setInterval(function(){s--;f();if(s<=0){clearInterval(tm);o.textContent="Time’s up!"}},1000);return}
var m=d.ia;
if(m==="words"){r.querySelectorAll(".ia-ans").forEach(function(x){x.hidden=!x.hidden});return}
if(m==="sug"){r.querySelectorAll("input[data-sg]").forEach(function(x){x.checked=x.dataset.sg==="1"});return}if(m==="clr"){r.querySelectorAll("input[data-sg]").forEach(function(x){x.checked=false});return}if(m==="dlg"){r.querySelectorAll(".ia-in-d").forEach(function(x){x.hidden=!x.hidden});return}
var sels=[].slice.call(r.querySelectorAll("select.ia-s")),ok=0;
sels.forEach(function(x){x.classList.remove("ok","no");if(m==="rst")x.value="";else if(m==="show"){x.value=x.dataset.ans;x.classList.add("ok");ok++}else if(x.value===x.dataset.ans){x.classList.add("ok");ok++}else if(x.value)x.classList.add("no")});
var sc=r.querySelector(".score");if(sc)sc.textContent=m==="rst"?"":m==="show"?"Answers shown":ok+" / "+sels.length+" correct"})})();
}catch(err){console.warn("block 33",err)}})();
(function(){try{
(function(){var D=document;
function norm(s){return String(s||"").toLowerCase().replace(/[’‘`´]/g,"'").replace(/'/g,"").replace(/[.?!,;]+$/,"").replace(/\s+/g," ").trim()}
function ex(s){s=String(s||"").toLowerCase().replace(/[’‘`´]/g,"'");s=s.replace(/\b(he|she|it|that|there|what|who|here)'s\b/g,"$1 is").replace(/\b(you|we|they)'re\b/g,"$1 are").replace(/\bi'm\b/g,"i am").replace(/\b([a-z]+)n't\b/g,"$1 not");return s.replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim()}
function okIn(i){var f=i.hasAttribute("data-lax")?ex:norm;return (i.getAttribute("data-ans")||"").split("|").map(f).indexOf(f(i.value))>-1}
function root(e){return e.closest(".pr-s")||e.closest("section")||D}
D.addEventListener("click",function(e){
 var b=e.target.closest&&e.target.closest("[data-ib]");if(!b)return;
 var m=b.getAttribute("data-ib"),r=root(b);
 if(m==="tbl"){var tb=r.querySelector(".ic-tbl");if(tb){tb.classList.toggle("on");b.textContent=tb.classList.contains("on")?"Hide completed table":"Show completed table"}return}
 if(m==="hl"){var p=r.querySelector(".ib-phone");if(p){p.classList.toggle("on");b.textContent=p.classList.contains("on")?"Hide highlights":"Highlight the verbs"}return}
 var ins=[].slice.call(r.querySelectorAll("input.ib-in")),ok=0;
 ins.forEach(function(i){i.classList.remove("ok","no");
  if(m==="rst"){i.value=""}
  else if(m==="show"){i.value=i.getAttribute("data-ans").split("|")[0];i.classList.add("ok");ok++}
  else if(okIn(i)){i.classList.add("ok");ok++}
  else if(i.value.trim())i.classList.add("no")});
 var sc=r.querySelector(".ib-score");if(sc)sc.textContent=m==="rst"?"":m==="show"?"Answers shown":ok+" / "+ins.length+" correct"});
D.addEventListener("keydown",function(e){
 var t=e.target;if(!t||!t.classList||!t.classList.contains("ib-in"))return;
 e.stopPropagation();
 if(e.key==="Enter"){var c=root(t).querySelector('[data-ib="chk"]');if(c)c.click()}
},true);
})();
}catch(err){console.warn("block 34",err)}})();


/* ===== Section A · Vowels · Making English sounds ===== */
var VA_IMG={voice:CIMG+"voice.jpg",m1:CIMG+"m1.jpg",m2:CIMG+"m2.jpg",m3:CIMG+"m3.jpg",m4:CIMG+"m4.jpg",p1:CIMG+"p1.jpg",p2:CIMG+"p2.jpg",p3:CIMG+"p3.jpg",p4:CIMG+"p4.jpg",p5:CIMG+"p5.jpg",p6:CIMG+"p6.jpg",p7:CIMG+"p7.jpg",p8:CIMG+"p8.jpg",p9:CIMG+"p9.jpg"};
var IPX={cheese:"tʃiːz",beef:"biːf",tea:"tiː",eat:"iːt",meal:"miːl",three:"θriː",cheap:"tʃiːp",please:"pliːz",me:"miː",Peter:"ˈpiːtə",people:"ˈpiːpl",Edam:"ˈiːdæm",evening:"ˈiːvnɪŋ",Eastfield:"ˈiːstfiːld",biscuit:"ˈbɪskɪt",cheesecake:"ˈtʃiːzkeɪk",Janine:"dʒəˈniːn",repeat:"rɪˈpiːt",
friend:"frend",terribly:"ˈterəbli",Emma:"ˈemə",expensive:"ɪkˈspensɪv",jealous:"ˈdʒeləs",help:"help",everybody:"ˈevribɒdi",any:"ˈeni",bench:"bentʃ",Kevin:"ˈkevɪn",America:"əˈmerɪkə",Mexican:"ˈmeksɪkən",Emily:"ˈeməli",Ben:"ben",very:"ˈveri",bread:"bred",Eddie:"ˈedi",hello:"həˈləʊ",Adele:"əˈdel",again:"əˈɡen",except:"ɪkˈsept",yourself:"jɔːˈself",lemonade:"ˌleməˈneɪd",
Denmark:"ˈdenmɑːk",Venice:"ˈvenɪs",Edinburgh:"ˈedɪnbrə",Mexico:"ˈmeksɪkəʊ",Mecca:"ˈmekə",Melbourne:"ˈmelbən",Lebanon:"ˈlebənən",Japan:"dʒəˈpæn",Mumbai:"mʊmˈbaɪ",Madrid:"məˈdrɪd",Beirut:"beɪˈruːt","New York":"ˌnjuː ˈjɔːk","the Riviera":"ðə ˌrɪviˈeərə","the Mediterranean":"ðə ˌmedɪtəˈreɪniən",Australia:"ɒˈstreɪliə",Helsinki:"ˈhelsɪŋki",Philadelphia:"ˌfɪləˈdelfiə",
exercise:"ˈeksəsaɪz",expect:"ɪkˈspekt",expedition:"ˌekspəˈdɪʃn",expel:"ɪkˈspel",experiment:"ɪkˈsperɪmənt",expenditure:"ɪkˈspendɪtʃə",expert:"ˈekspɜːt",expression:"ɪkˈspreʃn",extend:"ɪkˈstend",extra:"ˈekstrə",extrovert:"ˈekstrəvɜːt",
Allen:"ˈælən",salad:"ˈsæləd",habit:"ˈhæbɪt",travel:"ˈtrævl",Janet:"ˈdʒænɪt",absent:"ˈæbsənt",sandwich:"ˈsænwɪtʃ",contracts:"ˈkɒntrækts",cancelled:"ˈkænsld",animals:"ˈænɪmlz",Africa:"ˈæfrɪkə",antelope:"ˈæntɪləʊp",Annabelle:"ˈænəbel",Anthony:"ˈæntəni",passengers:"ˈpæsɪndʒəz",anchovy:"ˈæntʃəvi",alligator:"ˈælɪɡeɪtə",advertising:"ˈædvətaɪzɪŋ",ship:"ʃɪp",pen:"pen",book:"bʊk",man:"mæn",cup:"kʌp",clock:"klɒk",camera:"ˈkæmrə",ball:"bɔːl",boot:"buːt",sheep:"ʃiːp",heart:"hɑːt",girl:"ɡɜːl",phone:"fəʊn",year:"jɪə",boy:"bɔɪ",house:"haʊs",male:"meɪl",fine:"faɪn",chair:"tʃeə",easy:"ˈiːzi",he:"hiː",she:"ʃiː",we:"wiː",ask:"ɑːsk",are:"ɑː",arm:"ɑːm",car:"kɑː",leak:"liːk",lick:"lɪk",cheeks:"tʃiːks",chicks:"tʃɪks",peel:"piːl",pill:"pɪl",bean:"biːn",bin:"bɪn",leave:"liːv",live:"lɪv",pin:"pɪn",tin:"tɪn",ten:"ten",pig:"pɪɡ",peg:"peɡ",bill:"bɪl",bell:"bel",chick:"tʃɪk",cheque:"tʃek",x:"eks",axe:"æks",pan:"pæn",men:"men",send:"send",sand:"sænd",gem:"dʒem",jam:"dʒæm",Brad:"bræd"};
function ipaTag(w){var k=String(w).replace(/<[^>]+>/g,""),v=IPX[k];return v?'<span class="u-ipa">/'+v.replace(/[ˈˌ]/g,function(m){return '<b>'+m+'</b>'})+'/</span>':''}
function vaSlides(){
  var SH=[["ɪ","ship"],["e","pen"],["ʊ","book"],["æ","man"],["ʌ","cup"],["ɒ","clock"],["ə","camera"]],
      LG=[["ɔː","ball"],["uː","boot"],["iː","sheep"],["ɑː","heart"],["ɜː","girl"]],
      DP=[["əʊ","phone"],["ɪə","year"],["ɔɪ","boy"],["aʊ","house"],["eɪ","male"],["aɪ","fine"],["eə","chair"]];
  function sp(w){return '<button type="button" class="va-say" data-ia-say="'+w+'" aria-label="Listen">\u25b6</button>'}
  function tile(x){return '<div class="va-t"><span class="va-ipa">/'+x[0]+'/</span><span class="va-w">'+x[1]+'</span>'+ipaTag(x[1])+sp(x[1])+'</div>'}
  function grp(t,sub,a){return ['<h3 class="va-h">'+t+'</h3><p class="va-sub">'+sub+'</p><div class="va-tiles">'+a.map(tile).join("")+'</div>',"va-g",t]}
  function spot(h,sub,a,k,ans,ex){
    return ['<div class="va-x"><h3 class="va-h">'+h+'</h3><p class="va-sub">'+sub+'</p><div class="sd-row" data-a="'+k+'">'+a.map(function(s,i){return '<button type="button" class="sd-b"><small>'+(i+1)+'</small><span class="va-ipa">/'+s+'/</span></button>'}).join("")+'</div><div class="va-bar"><button type="button" class="btn-o" data-sd="chk">'+(ex?'Answer':'Kiểm tra')+'</button><button type="button" class="btn-o" data-sd="rst">Làm lại</button></div><p class="sd-ans" hidden>'+ans+'</p></div>',"va-s",h]}
  function match(h,sub,list,keys,opts,cls){
    var id=cls==="va-m2"?"m":"p",sb=cls==="va-m2"?"Chọn từ đúng với hình.":"Chọn lệnh đúng với hình.";
    return {multi:keys.map(function(a,i){var k=opts.indexOf(a);
      return ['<div class="va-x"><h3 class="va-h">'+h+' · '+(i+1)+' / '+keys.length+'</h3><p class="va-sub">'+sb+'</p><div class="va-pk"><div class="va-pic va-pic1">'+(VA_IMG[id+(i+1)]?'<img class="va-im" src="'+VA_IMG[id+(i+1)]+'" alt="">':'<div class="va-ph">Ảnh '+(i+1)+'</div>')+'<b class="va-n">'+(i+1)+'</b></div><div class="sd-row sd-col" data-a="'+k+'">'+list.map(function(l){return '<button type="button" class="sd-b"><b>'+l[0]+'</b><span>'+l[1]+'</span></button>'}).join("")+'</div></div><div class="va-bar"><button type="button" class="btn-o" data-sd="chk">Kiểm tra</button><button type="button" class="btn-o" data-sd="rst">Làm lại</button></div><p class="sd-ans" hidden><b>'+(i+1)+' → '+a+'</b> '+list[k][1]+'</p></div>',cls+" va-pk1",h+" "+(i+1)]})}}

  function prac(h,sub,w){return ['<h3 class="va-h">'+h+'</h3><p class="va-sub">'+sub+'</p><div class="va-tiles va-wd">'+w.map(function(x){return '<div class="va-t"><span class="va-w">'+x+'</span>'+ipaTag(x)+sp(x)+'</div>'}).join("")+'</div>',"va-p",h]}
  var SP="Spot the different sound";
  var R=[
    ['<div class="va-ttl va-ttl2"><div><span class="va-chip">Section A</span><h3 class="va-h va-big">Vowels</h3><p class="va-sub2">Making English sounds</p><p class="va-sub">Use your voice to make all vowels.</p></div>'+(VA_IMG.voice?'<img class="va-voice" src="'+VA_IMG.voice+'" alt="voice">':'')+'</div>',"va-t0","Section A"],
    grp("Short vowels","Make a short sound",SH),
    grp("Long vowels","Make a long sound",LG),
    grp("Diphthongs","Two vowel sounds",DP),
    spot(SP+" · Example","Chọn âm khác với các âm còn lại.",["æ","e","ʌ","eə","ɒ"],3,"The fourth sound is a diphthong. All the others are short vowels.",1),
    spot(SP+" · 1","Chọn âm khác với các âm còn lại.",["əʊ","ʌ","ɪ","æ","ɒ"],0,"The first sound is a diphthong. All the others are short vowels."),
    spot(SP+" · 2","Chọn âm khác với các âm còn lại.",["ɔɪ","e","ɪə","aɪ","aʊ"],1,"The second sound is a short vowel. All the others are diphthongs."),
    spot(SP+" · 3","Chọn âm khác với các âm còn lại.",["ɒ","iː","ɔː","ɜː","ɑː"],0,"The first sound is a short vowel. All the others are long vowels."),
    match("Match the words with the pictures","Nối từ (a–d) với hình (1–4).",[["a","the back of the tongue"],["b","the lips"],["c","the tip of the tongue"],["d","the front of the tongue"]],["b","c","d","a"],["a","b","c","d"],"va-m2"),
    match("Match the pictures with the instructions","Nối hình (1–9) với lệnh (a–i).",[["a","Open your mouth."],["b","Close your mouth."],["c","Put your tongue forward."],["d","Open your mouth a little. Then open your mouth a little more."],["e","Put your tongue back."],["f","Put your tongue down."],["g","Put your tongue up."],["h","Put your tongue forward and up."],["i","Put your tongue down and back."]],["b","a","d","e","c","g","f","i","h"],["a","b","c","d","e","f","g","h","i"],"va-m3"),
    prac("Put your tongue forward and up.","Practise /iː/",["eat","easy","he","she","we"]),
    prac("Put your tongue down and back.","Practise /ɑː/",["ask","are","arm","car"])
  ];
  var O=[];R.forEach(function(x){if(x.multi)x.multi.forEach(function(y){O.push(y)});else O.push(x)});return O;
}
(function(){
  var L=vaSlides();
  CONTENT["ie-vowa"]='<div class="lq">'+L.map(function(x){return '<section class="card inner lqs va-c">'+x[0]+'</section>'}).join("")+'</div>';
  CONTENT["ie-all-vowa"]=CONTENT["ie-vowa"];
  var sub=LIE[0].sub,i=sub.findIndex(function(y){return y[0]==="dtest"});
  sub.splice(i+1,0,["vowa","Section A · Nguyên âm","Making English sounds"]);
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest(".sd-b,[data-sd]");if(!t)return;
    var bx=t.closest(".va-x");if(!bx)return;
    var row=bx.querySelector(".sd-row"),bs=[].slice.call(bx.querySelectorAll(".sd-b"));
    if(t.classList.contains("sd-b")){if(bx.classList.contains("done"))return;bs.forEach(function(b){b.classList.remove("on")});t.classList.add("on");return}
    var a=t.dataset.sd;
    if(a==="chk"){var k=+row.dataset.a,on=row.querySelector(".sd-b.on");bs.forEach(function(b,j){b.classList.toggle("key",j===k);b.classList.toggle("bad",b===on&&j!==k)});bx.classList.add("done");bx.querySelector(".sd-ans").hidden=false}
    else if(a==="rst"){bs.forEach(function(b){b.classList.remove("on","key","bad")});bx.classList.remove("done");bx.querySelector(".sd-ans").hidden=true}
    else if(a==="mchk"){var rs=[].slice.call(bx.querySelectorAll(".va-m")),ok=0;rs.forEach(function(r){var g=r.querySelector("select").value===r.dataset.a;if(g)ok++;r.classList.toggle("ok",g);r.classList.toggle("no",!g);r.querySelector(".va-k").textContent=g?"\u2713":"\u2717 "+r.dataset.a});bx.querySelector(".va-sc").textContent=ok+"/"+rs.length+" đúng"}
    else if(a==="mrst"){[].forEach.call(bx.querySelectorAll(".va-m"),function(r){r.classList.remove("ok","no");r.querySelector("select").value="";r.querySelector(".va-k").textContent=""});bx.querySelector(".va-sc").textContent=""}
  });
})();



var PNS={};
var PRS=null;
function presentE(only){
  if(PRS)return;
  var sl=[],n="E";
  function mk(label,html,cls,nochip){
    var e=document.createElement("section");e.className="card inner pr-s"+(cls?" "+cls:"");
    e.innerHTML=(label&&!nochip?'<div class="dk-k">'+esc(label)+'</div>':'')+html;sl.push([e,label||""]);return e;
  }
  // === Pronunciation (Lesson E): slide trình chiếu chữ to, từng phần một ===
  (function(){
    function sp(t){return '<button type="button" class="pn-say" data-ia-say="'+esc(t)+'" aria-label="Listen">\u25b6</button>'}
    function parse(h){var d=document.createElement("div");d.innerHTML=h;return d}
    function head(h,sub){return '<h2 class="pn-h">'+h+'</h2>'+(sub?'<p class="pn-sub">'+sub+'</p>':'')}
    function figs(d){return [].map.call(d.querySelectorAll("figure.ie-fig"),function(f){var i=f.querySelector("img"),c=f.querySelector("figcaption");return{src:i.getAttribute("src"),alt:i.getAttribute("alt")||"",cap:c?c.textContent:""}})}
    function imgSlide(f,title){return ['<h2 class="pn-h pn-h2">'+esc(title||f.cap)+'</h2><figure class="pn-img"><img src="'+f.src+'" alt="'+esc(f.alt)+'">'+(title&&f.cap&&f.cap!==title?'<figcaption>'+esc(f.cap)+'</figcaption>':'')+'</figure>',"pn-imgs"]}
    function rowsOf(d){return [].slice.call(d.querySelectorAll("table.ie-t tr")).slice(1).map(function(r){var td=r.children,b=td[1].querySelector("[data-ia-say]");return{ipa:td[0].textContent.trim(),w:b?b.getAttribute("data-ia-say"):td[1].textContent.trim(),m:td[2].textContent.trim()}})}
    function tws(d){return [].map.call(d.querySelectorAll(".ie-tw"),function(t){var b=t.querySelector("[data-ia-say]"),h=t.querySelector(".ib-h"),c=t.cloneNode(true);[].forEach.call(c.querySelectorAll("button,label,br,.ib-h"),function(x){x.remove()});return{html:c.innerHTML.trim(),say:b?b.getAttribute("data-ia-say"):c.textContent.trim(),h:h?h.textContent:""}})}
    function emit(label,list){list.forEach(function(x,i){mk(label+" \u00b7 "+(i+1)+" / "+list.length,x[0],"pn "+(x[1]||""))})}
    function tiles(r){return '<div class="pn-tiles">'+r.map(function(x){return '<div class="pn-tile"><span class="pn-ipa">'+esc(x.ipa)+'</span><span class="pn-w">'+esc(x.w)+sp(x.w)+'</span></div>'}).join("")+'</div>'}
    function soundSlide(x){
      var ls=x.m.split(/\s*\u00b7\s*/).map(function(t){return '<li>'+esc(t)+'</li>'}).join("");
      return ['<div class="pn-one"><div class="pn-big"><span class="pn-ipa">'+esc(x.ipa)+'</span></div><div><div class="pn-word"><span>'+esc(x.w)+'</span>'+sp(x.w)+'</div><ul class="pn-mouth">'+ls+'</ul><span class="pn-chip">Listen \u00b7 say it 3 times</span></div></div>',"pn-snd"];
    }
    var PAIRS=[["ship","/\u026a/","sheep","/i\u02d0/"],["bad","/\u00e6/","bed","/e/"],["think","/\u03b8/","sink","/s/"],["very","/v/","wary","/w/"]];

    PNS["ie-all-ipa"]=function(h,label){
      var d=parse(h),f=figs(d),V=rowsOf(parse(CONTENT["ie-vowels"]||"")),C=rowsOf(parse(CONTENT["ie-cons"]||""));
      function mini(r){return '<div class="pn-mt"><span class="pn-ipa">'+esc(r.ipa)+'</span><span>'+esc(r.w)+'</span></div>'}
      var L=[[head("The IPA chart","International Phonetic Alphabet \u00b7 the sounds of English")+'<div class="pn-grp2"><div><h3 class="pn-gh">Today\u2019s vowels</h3><div class="pn-mini">'+V.map(mini).join("")+'</div></div><div><h3 class="pn-gh">Today\u2019s consonants</h3><div class="pn-mini">'+C.map(mini).join("")+'</div></div></div>',"pn-ipa1"]];
      if(f[0])L.push(imgSlide(f[0],"Phonemic chart \u00b7 44 sounds"));
      if(f[1])L.push(imgSlide(f[1],"Vowel quadrilateral"));
      emit(label,L);
    };

    PNS["ie-all-vowels"]=function(h,label){
      var d=parse(h),f=figs(d),R=rowsOf(d),q=d.querySelector(".ia-q"),bar=d.querySelector(".ia-bar");
      var L=[[head("Vowels","Watch your mouth in a mirror. Listen, then say each word.")+tiles(R),"pn-ov"]];
      if(f.length)L.push(['<h2 class="pn-h pn-h2">Mouth shapes</h2><div class="pn-img2">'+f.map(function(x){return '<figure class="pn-img"><img src="'+x.src+'" alt="'+esc(x.alt)+'"><figcaption>'+esc(x.cap)+'</figcaption></figure>'}).join("")+'</div>',"pn-imgs"]);
      R.forEach(function(x){L.push(soundSlide(x))});
      if(q)L.push([head("Guess the sound","Listen to the word. Choose its vowel.")+q.outerHTML+(bar?bar.outerHTML:""),"pn-quiz"]);
      emit(label,L);
    };

    PNS["ie-all-pairs"]=function(h,label){
      var d=parse(h),f=figs(d),T=tws(d);
      var L=[[head("Minimal pairs","Two words. Only one sound is different.")+'<div class="pn-pgrid">'+PAIRS.map(function(p){return '<div class="pn-pc"><div class="pn-pw">'+p[0]+' <i>\u2260</i> '+p[2]+'</div><div class="pn-pi">'+p[1]+' \u2260 '+p[3]+'</div></div>'}).join("")+'</div>',"pn-ov"]];
      PAIRS.forEach(function(p,i){
        var t=T[i];
        L.push(['<div class="pn-pair"><div class="pn-side"><div class="pn-word"><span>'+p[0]+'</span>'+sp(p[0])+'</div><div class="pn-ipa">'+p[1]+'</div></div><div class="pn-ne">\u2260</div><div class="pn-side"><div class="pn-word"><span>'+p[2]+'</span>'+sp(p[2])+'</div><div class="pn-ipa">'+p[3]+'</div></div></div>'+(t?'<div class="pn-sent"><span>'+t.html+'</span>'+sp(t.say)+'</div><div class="pn-x3"><span>Say it 3 times:</span><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div>':''),"pn-pr"]);
      });
      if(f[1])L.push(imgSlide(f[1],"More minimal pairs"));
      emit(label,L);
    };

    PNS["ie-all-cons"]=function(h,label){
      var d=parse(h),f=figs(d),R=rowsOf(d);
      var L=[[head("Consonants","Look at where your tongue and lips go.")+tiles(R),"pn-ov"]];
      R.forEach(function(x){L.push(soundSlide(x))});
      if(f[0])L.push(imgSlide(f[0],"Place of articulation"));
      if(f[1])L.push(imgSlide(f[1],"How to say /\u03b8/"));
      emit(label,L);
    };

    PNS["ie-all-tongue"]=function(h,label){
      var d=parse(h),f=figs(d),T=tws(d),qq=d.querySelector("p.ia-t");
      var L=[['<div class="pn-mir">'+(f[0]?'<img src="'+f[0].src+'" alt="'+esc(f[0].alt)+'">':'')+'<div>'+head("Tongue twisters","")+'<ol class="pn-steps"><li>Use a mirror.<small>Watch your tongue and lips.</small></li><li>Read slowly, then faster.</li><li>Say each one 3 times.</li></ol></div></div>',"pn-imgs"]];
      T.forEach(function(t,i){L.push(['<div class="pn-tth">'+(t.h?'<span class="pn-chip">'+esc(t.h)+'</span>':'')+'</div><p class="pn-tt">'+t.html+'</p><div class="pn-ttr">'+sp(t.say)+'<div class="pn-x3"><label><input type="checkbox"> 1</label><label><input type="checkbox"> 2</label><label><input type="checkbox"> 3</label></div></div>',"pn-tws"])});
      if(qq)L.push(['<p class="pn-big-q">'+esc(qq.textContent)+'</p>',"pn-end"]);
      emit(label,L);
    };
  })();

  PNS["ie-all-vowa"]=function(h,label){var L=vaSlides();L.forEach(function(x,j){mk(label+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va "+x[1])})};
PNS["ie-all-u1"]=function(h,label){var L=u1Slides();L.forEach(function(x,j){mk("Bài 1 \u00b7 "+x[2]+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va pn-u1 "+x[1])})};
PNS["ie-all-u2"]=function(h,label){var L=u2Slides();L.forEach(function(x,j){mk("Bài 2 \u00b7 "+x[2]+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va pn-u1 "+x[1])})};
PNS["ie-all-u3"]=function(h,label){var L=u3Slides();L.forEach(function(x,j){mk("Bài 3 \u00b7 "+x[2]+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va pn-u1 "+x[1])})};
PNS["ie-all-u4"]=function(h,label){var L=u4Slides();L.forEach(function(x,j){mk("Bài 4 \u00b7 "+x[2]+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va pn-u1 "+x[1])})};
PNS["ie-all-u5"]=function(h,label){var L=u5Slides();L.forEach(function(x,j){mk("Bài 5 \u00b7 "+x[2]+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va pn-u1 "+x[1])})};
PNS["ie-all-u6"]=function(h,label){var L=u6Slides();L.forEach(function(x,j){mk("Bài 6 \u00b7 "+x[2]+" \u00b7 "+(j+1)+" / "+L.length,x[0],"pn pn-va pn-u1 "+x[1])})};
PNS["ie-all-dtest"]=function(h,label){
  var S=[];
  function add(html,cls){S.push([html,cls||""])}
  function hd(t,sub){return '<h2 class="pn-h pn-h2">'+t+'</h2>'+(sub?'<p class="pn-sub">'+sub+'</p>':'')}
  function sec(x){return '<div class="dt-sec">'+x+'</div>'}
  var A1="Đánh dấu \u2717 các câu sai hoặc chọn ?. Có thể bạn cần luyện thêm các âm này.";
  add(hd("Diagnostic Test A","")+'<div class="dt-tiles"><div><b>1</b>Sound<br>discrimination</div><div><b>2</b>Intonation</div><div><b>3</b>Word stress</div></div>');
  add(hd("Part 1 \u00b7 Same or different?","Nghe hai từ. Chọn S, D hoặc ?")+'<div class="dt-ex"><p><b>S</b> (same) \u2192 sheep sheep</p><p><b>D</b> (different) \u2192 sheep ship</p><p><b>?</b> \u2192 không chắc</p></div>'+dtAud("s1","Part 1 \u00b7 Sound discrimination"));
  DT_S1.forEach(function(ids){var m=Math.ceil(ids.length/2);
    add(sec(hd("Part 1 \u00b7 "+ids[0]+" \u2013 "+ids[ids.length-1])+'<div class="dt-grid">'+dtT1(ids.slice(0,m))+dtT1(ids.slice(m))+'</div>'+dtBar(A1)));
  });
  add(hd("Part 2 \u00b7 Intonation","Nghe. Chọn \u2197 hoặc \u2198 ở cuối câu.")+'<div class="dt-ex"><p><b>a)</b> That\u2019s Lesley, isn\u2019t it? <span class="ar">\u2197</span></p><p><b>b)</b> That\u2019s Lesley, isn\u2019t it? <span class="ar">\u2198</span></p></div>'+dtAud("s2","Part 2 \u00b7 Intonation"));
  add(sec(hd("Part 2 \u00b7 Intonation")+'<div class="dt-grid">'+dtT2(0,5)+dtT2(5,10)+'</div>'+dtBar("Sai ở phần này: có thể bạn cần luyện ngữ điệu.")));
  add(hd("Part 3 \u00b7 Word stress","Chọn từ có trọng âm khác.")+dtAud("s3","Part 3 \u00b7 Word stress"));
  add(sec(hd("Part 3 \u00b7 Word stress")+dtW()+dtBar("Sai ở phần này: có thể bạn cần luyện trọng âm từ.")));
  add(hd("Test B \u00b7 Shopping list","Đọc to từng mục."));
  function bi(i){var g="";
    DT_SND.forEach(function(s,k){if(s[0]!==i)return;g+='<div class="dt-r dt-g" data-tb="'+k+'"><span class="dt-gl">/'+s[1]+'/</span>'+["\u2713","\u2717","R"].map(function(v){return '<button type="button" class="dt-c dt-gb" data-v="'+v+'">'+v+'</button>'}).join("")+'</div>'});
    return '<div class="dt-bi"><b class="dt-n">'+i+'</b><div class="dt-bt">'+DT_BT[i-1]+'</div><div class="dt-bg">'+g+'</div></div>'}
  for(var i=1;i<=24;i+=3){var b="";for(var j=i;j<i+3&&j<=24;j++)b+=bi(j);
    add(sec(hd("Test B \u00b7 "+i+" \u2013 "+Math.min(i+2,24))+'<div class="dt-bl">'+b+'</div>'));}
  S.forEach(function(x,j){mk(label+" \u00b7 "+(j+1)+" / "+S.length,x[0],"pn pn-dt "+x[1])});
};
PNS["ie-all-chart"]=function(h,label){var L=ixSlides();L.forEach(function(x,i){mk(label+" \u00b7 "+(i+1)+" / "+L.length,x[0],"pn "+x[1])})};
  function addSec(key,label,title,sub){
    if(PNS[key]&&CONTENT[key]){PNS[key](CONTENT[key],label);return}
    if(!CONTENT[key]){mk(label,'<h2 class="pr-h">'+esc(title)+'</h2><p class="pr-sub">'+esc(sub)+'</p><div class="soon" style="margin-top:18px">Nội dung sẽ được thêm vào đây.</div>');return}
    var tmp=document.createElement("div");tmp.innerHTML=CONTENT[key];
    var lq=tmp.querySelector(".lq");if(!lq)return;
    function adopt(el,lab){
      el.classList.add("pr-s");
      var k=document.createElement("div");k.className="dk-k";k.textContent=lab;el.insertBefore(k,el.firstChild);sl.push([el,lab]);
    }
    Array.prototype.slice.call(lq.children).forEach(function(s){
      var b=s.querySelector(".step b.l"),d=s.querySelector("details.vbank");
      adopt(s,label+(b&&!s.classList.contains("rd")?" · "+b.textContent.toUpperCase():""));
      if(!d)return;
      var kids=Array.prototype.slice.call(d.children).filter(function(k){return k.tagName!=="SUMMARY"}),cu=null,t="";
      d.remove();
      kids.forEach(function(k){
        var kb=k.classList.contains("step")&&k.querySelector("b.l"),isb=kb&&kb.textContent==="b";
        if(k.tagName==="H3"||(isb&&cu)){
          if(k.tagName==="H3")t=k.textContent;
          cu=document.createElement("section");cu.className="card inner";adopt(cu,"Vocabulary Bank · "+t);
        }
        if(cu)cu.appendChild(k);
      });
    });
  }
  var SB=((LIE[0]&&LIE[0].sub)||[]).filter(function(y){return only||!y[3]});
  if(!only)mk("Bài E \u00b7 Các phần",'<div class="pr-hero"><span class="pr-tag">Lesson E \u00b7 '+SB.length+' phần</span><h1>Phát âm và tiếng Anh hằng ngày</h1></div><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 18px;margin-top:22px;text-align:left">'+SB.map(function(y,j){return '<div style="display:flex;gap:10px;align-items:baseline"><b style="color:var(--c,#e2557a);min-width:1.6em">'+(j+1)+'</b><span><b>'+esc(y[1])+'</b><br><small style="opacity:.7">'+esc(y[2]||"")+'</small></span></div>'}).join("")+'</div>',"pr-title",true);
  SB.forEach(function(y){if(only&&y[0]!==only)return;addSec("ie-all-"+y[0],y[1],y[1],y[2]||LIE[0].s)});
  if(!sl.length)return;
  var ov=document.createElement("div");ov.className="pres";ov.setAttribute("role","dialog");ov.setAttribute("aria-label","Lesson E slides");
  ov.innerHTML='<div class="pr-top"><b class="pr-k"></b><span class="pr-c"></span><button type="button" class="pr-fs" aria-label="Fullscreen" title="Fullscreen">⛶</button><button type="button" class="pr-x" aria-label="Close" title="Close (Esc)">✕</button></div><div class="pr-stage lq"></div><div class="pr-bot"><button type="button" class="pr-p" aria-label="Previous slide">‹</button><div class="pr-bar"><i></i></div><select class="pr-sel" aria-label="Jump to slide"></select><button type="button" class="pr-n" aria-label="Next slide">›</button></div>';
  var stage=ov.querySelector(".pr-stage"),bar=ov.querySelector(".pr-bar"),sel=ov.querySelector(".pr-sel"),pb=ov.querySelector(".pr-p"),nb=ov.querySelector(".pr-n");
  function wrap(e){
    var clip=document.createElement("div"),inn=document.createElement("div");clip.className="pr-clip";inn.className="pr-in";
    while(e.firstChild)inn.appendChild(e.firstChild);
    clip.appendChild(inn);e.appendChild(clip);stage.appendChild(e);
  }
  sl.forEach(function(z){wrap(z[0])});
  document.body.appendChild(ov);document.body.style.overflow="hidden";
  sl.forEach(function(z,j){var o=document.createElement("option");o.value=j;o.textContent=(j+1)+". "+z[1];sel.appendChild(o)});
  var k=0;
  function rescale(){stage.style.setProperty("--ps",Math.min(stage.clientWidth/1280,stage.clientHeight/720))}
  function fit(){
    rescale();
    var e=sl[k][0],clip=e.firstChild,inn=clip.firstChild,cs=getComputedStyle(e);
    var avail=e.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2,s=1.4,h;
    clip.style.overflowY="hidden";
    if(e.classList.contains("pn-u1")||e.classList.contains("pn-va")){
      /* slide các Bài: tìm hệ số phóng to LỚN NHẤT mà nội dung vẫn vừa chiều cao slide, để chữ và ảnh lấp đầy trang */
      var lo=0.5,hi=3.5,m;s=0.5;
      for(var q=0;q<14;q++){m=(lo+hi)/2;inn.style.transform="scale("+m+")";inn.style.width=(100/m)+"%";h=inn.offsetHeight;if(h*m<=avail){s=m;lo=m}else hi=m}
      inn.style.transform="scale("+s+")";inn.style.width=(100/s)+"%";h=inn.offsetHeight;
    }else for(var t=0;t<14;t++){
      inn.style.transform=s!==1?"scale("+s+")":"";inn.style.width=(100/s)+"%";
      h=inn.offsetHeight;
      if(h*s<=avail||s<=0.5)break;
      s=Math.max(0.5,Math.min(s-0.04,avail/h*0.99));
    }
    if(h*s>avail){clip.style.height=avail+"px";clip.style.overflowY="auto"}else clip.style.height=Math.ceil(h*s)+"px";
  }
  function show(j){
    k=Math.max(0,Math.min(sl.length-1,j));
    sl.forEach(function(z,m){z[0].classList.toggle("on",m===k)});
    ov.querySelector(".pr-k").textContent=sl[k][1]||"Lesson E";
    ov.querySelector(".pr-c").textContent=(k+1)+" / "+sl.length;
    bar.firstChild.style.width=((k+1)/sl.length*100)+"%";sel.value=k;
    pb.disabled=k===0;nb.disabled=k===sl.length-1;
    fit();
  }
  function close(){
    document.removeEventListener("keydown",kd,true);window.removeEventListener("resize",fit);window.removeEventListener("hashchange",close);
    ov.remove();document.body.style.overflow="";PRS=null;
    try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}
    
  }
  function kd(e){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    var typing=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
    if(e.key==="Escape"&&!document.fullscreenElement){e.stopImmediatePropagation();close();return}
    if(typing)return;
    var d=e.key==="ArrowRight"||e.key==="PageDown"?1:e.key==="ArrowLeft"||e.key==="PageUp"?-1:0;
    if(d){e.preventDefault();e.stopImmediatePropagation();show(k+d)}
    else if(e.key==="Home"){show(0)}else if(e.key==="End"){show(sl.length-1)}
  }
  pb.onclick=function(){show(k-1)};nb.onclick=function(){show(k+1)};
  sel.onchange=function(){show(+sel.value);sel.blur()};
  bar.onclick=function(e){var r=bar.getBoundingClientRect();show(Math.floor((e.clientX-r.left)/r.width*sl.length))};
  ov.querySelector(".pr-x").onclick=close;
  ov.querySelector(".pr-fs").onclick=function(){try{var r=document.fullscreenElement?document.exitFullscreen():ov.requestFullscreen();if(r&&r.catch)r.catch(function(){})}catch(e){}};
  stage.addEventListener("click",function(){setTimeout(fit,60)});
  stage.addEventListener("change",function(){setTimeout(fit,60)});
  stage.addEventListener("load",fit,true);
  var tx=null;
  stage.addEventListener("touchstart",function(e){tx=/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)?null:e.touches[0].clientX},{passive:true});
  stage.addEventListener("touchend",function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>70)show(k+(dx<0?1:-1))});
  document.addEventListener("keydown",kd,true);window.addEventListener("resize",fit);window.addEventListener("hashchange",close);
  PRS={close:close};show(0);
}

/* ===== Bản đồ sách + khung riêng cho 50 bài ===== */
var UN=[[1,"iː","sheep"],[2,"ɪ","ship"],[3,"e","pen"],[4,"æ","man"],[5,"ʌ","cup"],[6,"ɑː","heart"],[7,"","","1–6"],[8,"ɒ","clock"],[9,"ɔː","ball"],[10,"ʊ","book"],[11,"uː","boot"],[12,"ɜː","girl"],[13,"ə","a camera"],[14,"","","8–13"],[15,"eɪ","male"],[16,"aɪ","fine"],[17,"ɔɪ","boy"],[18,"aʊ","house"],[19,"əʊ","phone"],[20,"ɪə","year"],[21,"eə","chair"],[22,"","","15–21"],[23,"p","pen"],[24,"b","baby"],[25,"t","table"],[26,"d","door"],[27,"k","key"],[28,"g","girl"],[29,"","","23–28"],[30,"s","sun"],[31,"z","zoo"],[32,"ʃ","shoe"],[33,"ʒ","television"],[34,"tʃ","chip"],[35,"dʒ","January"],[36,"","","30–35"],[37,"f","fan"],[38,"v","van"],[39,"w","window"],[40,"j","yellow"],[41,"h","hat"],[42,"θ","thin"],[43,"ð","the feather"],[44,"","","37–43"],[45,"m","mouth"],[46,"n","nose"],[47,"ŋ","ring"],[48,"l","letter, ball"],[49,"r","rain"],[50,"","","45–49"]];
var UBLK=[[1,7],[8,14],[15,22],[23,29],[30,36],[37,44],[45,50]];
var UC={}; /* UC[n]=[html slot 1, html slot 2, ...] : nội dung chi tiết của từng bài sẽ được thêm vào đây */
function uSec(n){return n<=22?"Phần A · Nguyên âm":"Phần B · Phụ âm"}
function uTitle(u){return u[3]?"Bài "+u[0]+" · Ôn tập":"Bài "+u[0]+" · /"+u[1]+"/ ("+u[2]+")"}
function uSub(u){return u[3]?uSec(u[0])+" · ôn Bài "+u[3]:uSec(u[0])}
function uFrame(u){
 var n=u[0],rev=!!u[3];
 var slots=rev?[["Nhắc lại các âm","Recap"],["Luyện tập","Practice"],["Trò chơi","Games"]]:[["Giới thiệu âm","Introduction"],["Luyện tập","Practice"],["Hội thoại","Dialogue"],["Luyện thêm","Extra practice"]];
 var h='<div class="lq"><section class="card inner u-cover pr-title"><div class="pr-hero"><span class="pr-tag">'+uSec(n)+' · Bài '+n+' / 50</span>'
  +(rev?'<h1>Ôn tập</h1><h2>Bài '+u[3]+'</h2>':'<h1>/'+u[1]+'/</h1><h2>'+u[2]+'</h2>')+'</div></section>';
 slots.forEach(function(s,i){
  h+='<section class="card inner lqs u-slot"><div class="step"><b class="l">'+(i+1)+'</b><p><b>'+s[0].toUpperCase()+'</b> '+s[1]+'</p></div>'+((UC[n]&&UC[n][i])||'<div class="soon">Nội dung sẽ được thêm vào đây.</div>')+'</section>'});
 return h+'</div>'}
function uTile(u){return '<button class="lc mp-t'+(u[3]?' mp-rev':'')+'" type="button" data-s="u'+u[0]+'"><b class="mp-n">'+u[0]+'</b>'+(u[3]?'<span class="mp-i">Ôn tập</span><small>Bài '+u[3]+'</small>':'<span class="mp-i">/'+u[1]+'/</span><small>'+u[2]+'</small>')+'</button>'}
function uMap(){
 var h='<div class="lq"><section class="card inner u-cover pr-title"><div class="pr-hero"><span class="pr-tag">Bản đồ sách</span><h1>50 bài</h1><h2>Phần A · 22 bài nguyên âm &nbsp;|&nbsp; Phần B · 28 bài phụ âm</h2><p>Bấm vào một bài để mở khung của bài đó</p></div></section>';
 UBLK.forEach(function(b){
  var a=b[0]<=22,k=a?"A":"B";
  h+='<section class="card inner lqs mp"><div class="step"><b class="l">'+k+'</b><p><b>'+(a?"PHẦN A · NGUYÊN ÂM":"PHẦN B · PHỤ ÂM")+'</b> Bài '+b[0]+'–'+b[1]+'</p></div><div class="mp-g">'+UN.filter(function(u){return u[0]>=b[0]&&u[0]<=b[1]}).map(uTile).join("")+'</div></section>'});
 return h+'</div>'}
(function(){
 var sub=LIE[0].sub;
 sub.push(["map","Bản đồ sách","50 bài · Phần A nguyên âm · Phần B phụ âm",1]);
 UN.forEach(function(u){sub.push(["u"+u[0],uTitle(u),uSub(u),1]);CONTENT["ie-u"+u[0]]=uFrame(u);CONTENT["ie-all-u"+u[0]]=CONTENT["ie-u"+u[0]]});
 CONTENT["ie-map"]=uMap();CONTENT["ie-all-map"]=CONTENT["ie-map"];
})();

function lcard(n,t,s,target){return '<button class="lc" type="button" data-s="'+target+'">'+(n?'<span class="n">'+n+'</span>':'')+'<span class="tt"><b>'+esc(t)+'</b>'+(s?'<small>'+esc(s)+'</small>':'')+'</span><svg class="cv"><use href="#i-chev"/></svg></button>'}

