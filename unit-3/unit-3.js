/* Bài 3 · /e/ pen — nội dung + audio + ảnh riêng của Bài 3 */
Object.assign(TRK,{a19:"a19.mp3",a20:"a20.mp3",a21:"a21.mp3",a22:"a22.mp3",a23:"a23.mp3",a24:"a24.mp3",a25:"a25.mp3"});
/* ===== UNIT 3 · /e/ pen ===== */
/* Ảnh: điền data-URI hoặc URL vào U3_IMG theo từ khoá, ví dụ U3_IMG.pin="data:image/png;base64,..." */
var U3_IMG={pin:"pin.jpg",pen:"pen.jpg",bin:"bin.jpg",Ben:"Ben.jpg",tin:"tin.jpg",ten:"ten.jpg",pig:"pig.jpg",peg:"peg.jpg",bill:"bill.jpg",bell:"bell.jpg",chick:"chick.jpg",cheque:"cheque.jpg",milk:"milk.jpg",mouth:"mouth.png",lips:""};
function u3Slides(){
  function trk(k,l){return '<div class="dt-aud"><b>\ud83d\udd0a '+l+'</b><button type="button" class="btn-o" data-trk="'+k+'">\u25b6 Nghe</button></div>'}
  function sp(w){return '<button type="button" class="va-say" data-ia-say="'+w.replace(/<[^>]+>/g,"")+'" aria-label="Listen">\u25b6</button>'}
  function im(k,l){return U3_IMG[k]?'<img class="va-im" src="'+U3_IMG[k]+'" alt="'+k+'">':'<div class="va-ph">'+l+'</div>'}
  function H(t,s){t=t.replace(/\/[^\s\/<>]{1,8}\//g,'<span class="ipa-n">$&</span>');return '<h3 class="va-h">'+t+'</h3>'+(s?'<p class="va-sub">'+s+'</p>':'')}
  function bar(a,b){return '<div class="va-bar"><button type="button" class="btn-o" data-sd="'+a+'">Kiểm tra</button><button type="button" class="btn-o" data-sd="'+b+'">Hiện đáp án</button><span class="va-sc"></span></div>'}
  function sel(a,o){return '<select class="fz-s" data-a="'+a+'" aria-label="gap"><option value="">?</option>'+o.map(function(x){return '<option>'+x+'</option>'}).join("")+'</select><span class="fz-k"></span>'}
  function rv(){return '<button type="button" class="btn-o" data-sd="rev">Answer</button>'}
  var S=[];function add(i,h,c,t){S.push([h,c||"",t,i])}
  var P=[
   ["pin","pen","I need a pin.","I need a pen.","I need a <u>pin</u>.","I need a <u>pen</u>."],
   ["bin","Ben","That’s my bin.","That’s my Ben.","That’s my <u>bin</u>.","That’s my <u>Ben</u>."],
   ["tin","ten","It’s a big tin.","It’s a big ten.","It’s a big <u>tin</u>.","It’s a big <u>ten</u>."],
   ["pig","peg","Where’s the pig?","Where’s the peg?","Where’s the <u>pig</u>?","Where’s the <u>peg</u>?"],
   ["bill","bell","There’s the bill.","There’s the bell.","There’s the <u>bill</u>.","There’s the <u>bell</u>."],
   ["chick","cheque","She wants a chick.","She wants a cheque.","She wants a <u>chick</u>.","She wants a <u>cheque</u>."]];
  function pcol(i,k,body){return '<div class="u-pcol"><span class="u-snd">'+(k?'Sound 2 · /e/':'Sound 1 · /ɪ/')+'</span><div class="u-bigpic">'+im(P[i][k],'Ảnh: '+P[i][k])+'</div>'+body+'</div>'}

  add(-1,'<div class="va-ttl"><span class="va-chip">Phần A · Bài 3 / 50</span><h3 class="va-h va-big">/e/</h3><p class="va-sub2">pen</p></div>',"va-t0","Unit 3");
  add(0,'<div class="u-two u-dlg"><div>'+H("Unit 3 · /e/ pen")+'<div class="u-dia"><p>– Is this milk fr<b>e</b>sh? '+sp("Is this milk fresh?")+'</p><p>– Y<b>e</b>s. <b>E</b>verything in this fridge is fr<b>e</b>sh. '+sp("Yes. Everything in this fridge is fresh.")+'</p></div></div><div class="u-pic">'+im("milk","Ảnh: sữa")+'</div></div>',"u-s","Example");
  add(0,'<div class="u-two"><div>'+H("1 · Target sound /e/")+'<ul class="u-cmd"><li>First practise the sound /ɪ/ (see page 7). Listen and repeat: /ɪ/ '+sp("ih")+'</li><li>Open your mouth a little more to make the short target sound /e/. Listen and repeat: /e/ '+sp("eh")+'</li><li>Listen and repeat both sounds together: /ɪ/ /e/ '+sp("ih, eh")+'</li></ul>'+trk("a19","A19 · Target sound /e/")+'</div><div class="u-pic">'+im("mouth","Ảnh: miệng/lưỡi/môi")+'</div></div>',"u-s","Target sound");

  function psrc(i,k){return U3_IMG[P[i][k]]||""}
  function wtile(i,k){var w=P[i][k],u=psrc(i,k);return '<div class="u6c">'+(u?'<img class="u6i" src="'+u+'" alt="'+w+'">':'<div class="va-ph">Ảnh: '+w+'</div>')+'<div class="u6t"><span class="u6w">'+w+'</span>'+ipaTag(w)+sp(w)+'</div></div>'}
  function scard(i,k){var w=P[i][k],u=psrc(i,k),im=u?'<img class="sbsi" src="'+u+'" alt="'+w+'">':'',tx='<div class="sbsx"><b class="sbsw">'+w+'</b><span class="u-st">'+P[i][4+k]+'</span></div>';return '<div class="sbsc'+(k?' r':'')+'">'+(k?sp(P[i][2+k])+tx+im:im+tx+sp(P[i][2+k]))+'</div>'}
  var SIX=[0,1,2,3,4,5];
  add(1,H("2a · Minimal pairs · words","Listen and repeat the words.")+[0,1].map(function(k){return '<span class="u-snd u2lbl">'+(k?"Sound 2 · /e/":"Sound 1 · /ɪ/")+'</span><div class="u6g u2g">'+SIX.map(function(i){return wtile(i,k)}).join("")+'</div>'}).join("")+trk("a20","A20 · Listen and repeat the words"),"u-s","2a · Words");
  add(1,H("2c · Minimal pairs · sentences","Listen to the sentences. Underlined = louder and slower.")+'<div class="u-snds"><span class="u-snd">Sound 1 · /ɪ/</span><span class="u-snd">Sound 2 · /e/</span></div><div class="sbsg six">'+SIX.map(function(i){return scard(i,0)+scard(i,1)}).join("")+'</div>'+trk("a21","A21 · Listen and repeat the sentences"),"u-s","2c · Sentences");

  var SN=["/ɪ/","/e/"];
  var K2=[[2,2,1,1,2],[1,2,2,1,2],[2,1,1,2,2],[1,1,1,2,2],[2,1,1,2,1],[1,1,2,2,1]];
  function row2b(i){var p=P[i],k=K2[i];return '<div class="u-sr u-b2"><b class="u-sw">Pair '+(i+1)+'</b>'+k.map(function(v,j){return '<span class="u-bn"><i>'+(j+1)+'</i>'+sp(p[v-1])+'</span>'}).join("")+(i?rv()+'<span class="rv" hidden>'+k.map(function(v){return SN[v-1]}).join(", ")+'</span>':'<span class="u-ex2">Example: '+k.map(function(v){return SN[v-1]}).join(", ")+'</span>')+'</div>'}
  add(1,H("2b · Listen and write","Five words from each pair. Write the sound you hear: /ɪ/ or /e/. (Pairs 1–3)")+[0,1,2].map(row2b).join("")+trk("a20","A20 · Listen and write"),"u-s","2b · Pairs 1–3");
  add(1,H("2b · Listen and write","Write the sound you hear: /ɪ/ or /e/. (Pairs 4–6)")+[3,4,5].map(row2b).join("")+trk("a20","A20 · Listen and write"),"u-s","2b · Pairs 4–6");


  /* Lưu ý: đáp án 2d lấy từ key của sách; câu nghe trong audio chưa có nên chọn câu khớp đáp án */
  var D3=[["I need a pin.",1],["That’s my bin.",1],["It’s a big ten.",2],["Where’s the peg?",2],["There’s the bell.",2],["She wants a chick.",1]];
  function row2d(i){var d=D3[i];return '<div class="u-sr"><b class="u-sw">'+(i+1)+'</b>'+sp(d[0])+'<span class="u-st"></span>'+sel(SN[d[1]-1],SN)+'</div>'}
  add(1,'<div class="va-x">'+H("2d · Listen and write","Nghe câu, chọn âm bạn nghe được: /ɪ/ hoặc /e/. (Câu 1–3)")+[0,1,2].map(row2d).join("")+bar("fchk","fshow")+'</div>'+trk("a21","A21 · Listen and write"),"u-s","2d · 1–3");
  add(1,'<div class="va-x">'+H("2d · Listen and write","Nghe câu, chọn âm bạn nghe được: /ɪ/ hoặc /e/. (Câu 4–6)")+[3,4,5].map(row2d).join("")+bar("fchk","fshow")+'</div>'+trk("a21","A21 · Listen and write"),"u-s","2d · 4–6");

  var SYL3=[[["I","o"],["need","o"],["a","o"],["PIN","O",0,"."]],[["I","o"],["need","o"],["a","o"],["PEN","O",0,"."]]];
  var EX3=["I need a pin.","I need a pen."];
  add(1,H("2e · Sentence stress","The most important words are strongly stressed: LOUDER and slower. If the sentences had only one strong stress, which word would it be? Guess, then listen again.")+EX3.map(function(x,i){return '<div class="u-sr"><span class="u-st u-sylrow">'+SYL3[i].map(function(g){var b=g[1]==="O";return '<span class="u-sy'+(g[2]?' j':'')+'"><span class="u-sy-t">'+(b?'<u>'+g[0]+'</u>':g[0])+(g[3]||'')+'</span><i class="u-c '+(b?'u-cb':'u-cs')+'"></i></span>'}).join("")+'</span>'+sp(x)+'</div>'}).join("")+trk("a21","A21 · Sentence stress"),"u-s","2e · Stress");
  function row2e(i){var p=P[i];return '<div class="u-sr u-wrap"><b class="u-sw">'+(i+1)+'</b><span class="u-st">'+p[2]+'</span>'+sp(p[2])+'<span class="u-st">'+p[3]+'</span>'+sp(p[3])+rv()+'<div class="rv u-rvl" hidden><span class="u-st">'+p[4]+'</span><span class="u-st">'+p[5]+'</span></div></div>'}
  add(1,H("2e · Underline the stressed words","Listen again. Underline the strongly stressed words. (1–6)")+[0,1,2,3,4,5].map(row2e).join("")+trk("a21","A21 · Sentence stress"),"u-s","2e · Underline 1–6");

  var T3=[["pin","pen","a","Give me another pin, please."],["pig","peg","b","There’s a peg over there."],["tins","tens","a","I buy them in tins."],["sit","set","a","I’ll just sit the alarm clock on this shelf."],["disk","desk","b","He needs a new desk."],["pick at","peck at","b","She’ll just peck at her food."]];
  function row2f(i){var t=T3[i];return '<div class="u-tk" data-a="'+t[2]+'"><b class="u-sw">'+(i+1)+'</b>'+sp(t[3])+'<label><input type="radio" name="u3tk'+i+'" value="a"> a) '+t[0]+'</label><label><input type="radio" name="u3tk'+i+'" value="b"> b) '+t[1]+'</label><span class="u-tkm"></span></div>'}
  function tbar(){return '<div class="va-bar"><button type="button" class="btn-o" data-sd="tchk">Kiểm tra</button><button type="button" class="btn-o" data-sd="tshow">Hiện đáp án</button><span class="va-sc"></span></div>'}
  add(1,'<div class="va-x">'+H("2f · Tick the words you hear","Nghe câu, chọn từ a) hoặc b). (1–3)")+[0,1,2].map(row2f).join("")+tbar()+'</div>'+trk("a22","A22 · Tick the words you hear"),"u-s","2f · Tick 1–3");
  add(1,'<div class="va-x">'+H("2f · Tick the words you hear","Nghe câu, chọn từ a) hoặc b). (4–6)")+[3,4,5].map(row2f).join("")+tbar()+'</div>'+trk("a22","A22 · Tick the words you hear"),"u-s","2f · Tick 4–6");

  function wl(a){return a.map(function(w){return '<div class="va-t"><span class="va-w">'+w+'</span>'+ipaTag(w)+sp(w)+'</div>'}).join("")}
  add(2,H("3a · Practise /e/","Read the words aloud. Write the number of syllables in each word before you practise.")+'<div class="u-ex"><span>Examples</span> friend (1) · terribly (3) · Emma (2) · expensive (3)</div><div class="va-tiles u-w5">'+wl(["friend","terribly","Emma","expensive"])+'</div>',"u-s","3a · Examples");
  add(2,H("3a · Practise /e/","Read the words aloud.")+'<div class="va-tiles u-w5">'+wl(["jealous","help","everybody","any","bench","Kevin","America"])+'</div>',"u-s","3a · Words 1");
  add(2,H("3a · Practise /e/","Read the words aloud.")+'<div class="va-tiles u-w5">'+wl(["Mexican","Emily","Ben","very","bread","Eddie"])+'</div>',"u-s","3a · Words 2");
  add(2,H("3a · Number of syllables","Điền số âm tiết cho từng từ, rồi bấm Answer.")+'<div class="u-sr">'+rv()+'<span class="rv" hidden>jealous (2) · help (1) · everybody (4) · any (2) · bench (1) · Kevin (2) · America (4) · Mexican (3) · Emily (3) · Ben (1) · very (2) · bread (1) · Eddie (2)</span></div><p class="va-sub">Many English words have the strong stress on the first syllable, but some have it on the last syllable:</p><div class="va-tiles u-w5">'+wl(["hello","Adele","again","except","yourself","lemonade"])+'</div>',"u-s","3a · Syllables");

  var OPT3=["Are you listening to the Red Hot Chili Peppers?","Is that better?","Are you a friend of Emma’s?","Can I get you a drink, Adele?","Have you met my friend Adele yet, Kevin?","How did you spend your holiday, Adele?","Was it expensive?"];
  var DL3=[["ADELE",["Hi, Emma! Hi, Ben! Hello, Emily! Hello, Eddie! Hi, everybody!"]],["EVERYBODY EXCEPT KEVIN",["Hi, Adele!"]],["EMILY",["Nice to see you again, Adele. Kevin, this is Adele. Adele, this is Kevin."]],["ADELE",["Hi, Kevin. ",[1,OPT3[0]]," It’s terribly loud."]],["KEVIN",["Yes … (turns the music down) ",[2,OPT3[1]]," (Adele nods her head) ",[3,OPT3[2]]]],["ADELE",["Yes."]],["KEVIN",["Emma said she had a friend called Adele."]],["EDDIE",["Help yourself to Mexican food, Adele. It’s on the kitchen bench."]],["EMILY",["And there’s French bread on the shelf."]],["BEN",[[4,OPT3[3]]]],["ADELE",["Yes, thanks, Ben. Some lemonade with a bit of ice in it."]],["EMMA",[[5,OPT3[4]]]],["KEVIN",["Yes. I’ve just met her. She’s very friendly."]],["BEN",[[6,OPT3[5]]]],["ADELE",["I went to South America with my best friend Kerrie."]],["EVERYBODY",["Well!"]],["EMMA",["We’re all jealous."]],["EDDIE",[[7,OPT3[6]]]],["ADELE",["Not very. But I spent everything. I haven’t any money left."]]];
  function dl(a,b,full){return '<div class="u-dl">'+DL3.slice(a,b).map(function(l){return '<p class="u-d"><b>'+l[0]+':</b> '+l[1].map(function(p){return typeof p==="string"?p:(full?'<span class="u-ans">'+p[1]+'</span>':'<sup>'+p[0]+'</sup>'+sel(p[1],OPT3))}).join("")+'</p>'}).join("")+'</div>'}
  var bank='<div class="bank dnd u-bank u-bank-s">'+OPT3.map(function(w){return '<span class="chip">'+w+'</span>'}).join("")+'</div>';
  add(2,'<div class="va-x">'+H("3b · Fill the gaps (1–3)","Listen to the dialogue. Chọn câu hỏi đúng cho từng chỗ trống.")+bank+dl(0,9)+bar("fchk","fshow")+'</div>'+trk("a23","A23 · Listen to the dialogue"),"u-s u-sm","3b · Gaps 1–3");
  add(2,'<div class="va-x">'+H("3b · Fill the gaps (4–7)","Listen to the dialogue. Chọn câu hỏi đúng cho từng chỗ trống.")+bank+dl(9,19)+bar("fchk","fshow")+'</div>'+trk("a23","A23 · Listen to the dialogue"),"u-s u-sm","3b · Gaps 4–7");
  add(2,H("3c · Listen again to check","Read the dialogue aloud. Record your voice and compare the target sound /e/. (1/2)")+dl(0,9,1)+trk("a23","A23 · Listen again to check"),"u-s u-sm","3c · Check 1");
  add(2,H("3c · Listen again to check","Read the dialogue aloud. Record your voice. (2/2)")+dl(9,19,1)+trk("a23","A23 · Listen again to check"),"u-s u-sm","3c · Check 2");

  add(3,H("4a · Intonation","Intonation is the voice going up or down on the strongest syllable of the most important word in a phrase or sentence.")+'<ul class="u-cmd"><li>Statements usually go <b>down</b> at the end.</li><li>WH questions (Who? What? Why? When? Where? How?) usually go <b>down</b> at the end.</li><li>Yes/No questions usually go <b>up</b> at the end.</li></ul>'+trk("a24","A24 · Listen and repeat"),"u-s","4a · Intonation");
  add(3,H("4a · Listen and repeat")+'<div class="u-ex"><span>WH question</span> How did you spend your holiday? '+sp("How did you spend your holiday?")+'</div><div class="u-ex"><span>Statement</span> I went to America. '+sp("I went to America.")+'</div><div class="u-ex"><span>Yes/No question</span> Was it expensive? '+sp("Was it expensive?")+'</div><div class="u-ex"><span>Statement</span> Yes. Very. / No. Not very. '+sp("Yes. Very. No. Not very.")+'</div>'+trk("a24","A24 · Listen and repeat"),"u-s","4a · Repeat");
  add(3,H("4b · Word stress","Practise the word stress in these place names.")+'<h4 class="u-h4">Strong stress on the 1st syllable</h4><div class="va-tiles u-w5">'+wl(["Denmark","Venice","Edinburgh","Mexico","Mecca","Melbourne","Lebanon"])+'</div><h4 class="u-h4">Strong stress on the last syllable</h4><div class="va-tiles u-w5">'+wl(["Japan","Mumbai","Madrid","Beirut","New York"])+'</div>'+trk("a25","A25 · Word stress"),"u-s","4b · Place names 1");
  add(3,H("4b · Word stress","In longer place names the strong stress is sometimes in the middle of the word.")+'<div class="va-tiles u-w5">'+wl(["the Riviera","the Mediterranean","Australia","America","Helsinki","Philadelphia"])+'</div>'+trk("a25","A25 · Word stress"),"u-s","4b · Place names 2");
  add(3,H("4c · Conversation","Practise using the place names in 4b.")+'<div class="u-ex">A: How did you spend your holiday? '+sp("How did you spend your holiday?")+'</div><div class="u-ex">B: I went to … </div><div class="u-ex">A: Was it expensive? '+sp("Was it expensive?")+'</div><div class="u-ex">B: Yes. Very. / Not very. '+sp("Yes. Very. Not very.")+'</div>',"u-s","4c · Conversation");
  add(3,H("4d · Dictionary work: word stress","A good dictionary shows the main stress with the symbol ˈ in front of the stressed syllable, e.g. electric /ɪˈlektrɪk/. Longer words also show secondary stress with ˌ, e.g. electricity /ɪˌlekˈtrɪsəti/.")+'<p class="va-sub">Look up these words and mark the main stressed syllable.</p><div class="va-tiles u-w5">'+wl(["except","exercise","expect","expedition","expel","experiment","expenditure","expert","expression","extend","extra","extrovert"])+'</div>',"u-s","4d · Dictionary");
  add(3,'<div class="u-rr2">'+H("5 · Spelling","Look back at this unit. How do we write /e/?")+rv()+'<div class="rv" hidden><div class="va-tiles u-sp"><div class="va-t"><span class="va-ipa">e</span><span class="va-w">pen, hotel</span></div><div class="va-t"><span class="va-ipa">ea</span><span class="va-w">heavy, ready</span></div><div class="va-t"><span class="va-ipa">a</span><span class="va-w">any, many</span></div><div class="va-t"><span class="va-ipa">ie</span><span class="va-w">friend</span></div><div class="va-t"><span class="va-ipa">ai</span><span class="va-w">again</span></div></div></div></div>',"u-s","5 · Spelling");
  return S;
}
(function(){
  var L=u3Slides();UC[3]=[0,1,2,3].map(function(k){return L.filter(function(x){return x[3]===k}).map(function(x){return '<div class="u-card">'+x[0]+'</div>'}).join("")});
  CONTENT["ie-u3"]=uFrame(UN[2]);CONTENT["ie-all-u3"]=CONTENT["ie-u3"];
})();


