/* Bài 2 · /ɪ/ ship — nội dung + audio + ảnh riêng của Bài 2 */
Object.assign(TRK,{a14:"a14.mp3",a12:"a12.mp3",a13:"a13.mp3",a15:"a15.mp3",a16:"a16.mp3",a17:"a17.mp3",a18:"a18.mp3"});
var U2_SRC={w1:"w1-1e3ff6.jpg",w2:"w2-6976db.jpg",w3:"w3-8256cd.jpg",w4:"w4-01be73.jpg",w5:"w5-609df2.jpg",w6:"w6-a7190a.jpg"};
var U2_IMG={sheep:"",ship:"ship.jpg",leak:"",lick:"lick.jpg",cheeks:"",chicks:"chicks.jpg",peel:"",pill:"pill.jpg",bean:"",bin:"bin.jpg",leave:"",live:"live.jpg",fish:"fish.jpg",cheese:"",mouth:"mouth.jpg",lips:"lips.jpg"};
U2_IMG.sheep=U2_SRC.w1;U2_IMG.leak=U2_SRC.w4;U2_IMG.cheeks=U2_SRC.w2;U2_IMG.peel=U2_SRC.w5;U2_IMG.bean=U2_SRC.w3;U2_IMG.leave=U2_SRC.w6;
function u2Slides(){
  function trk(k,l){return '<div class="dt-aud"><b>\ud83d\udd0a '+l+'</b><button type="button" class="btn-o" data-trk="'+k+'">\u25b6 Nghe</button></div>'}
  function sp(w){return '<button type="button" class="va-say" data-ia-say="'+w.replace(/<[^>]+>/g,"")+'" aria-label="Listen">\u25b6</button>'}
  function im(k,l){return U2_IMG[k]?'<img class="va-im" src="'+U2_IMG[k]+'" alt="'+k+'">':'<div class="va-ph">'+l+'</div>'}
  function H(t,s){t=t.replace(/\/[^\s\/<>]{1,8}\//g,'<span class="ipa-n">$&</span>');return '<h3 class="va-h">'+t+'</h3>'+(s?'<p class="va-sub">'+s+'</p>':'')}
  function bar(a,b){return '<div class="va-bar"><button type="button" class="btn-o" data-sd="'+a+'">Kiểm tra</button><button type="button" class="btn-o" data-sd="'+b+'">Hiện đáp án</button><span class="va-sc"></span></div>'}
  function sel(a,o){return '<select class="fz-s" data-a="'+a+'" aria-label="gap"><option value="">?</option>'+o.map(function(x){return '<option>'+x+'</option>'}).join("")+'</select><span class="fz-k"></span>'}
  function rv(){return '<button type="button" class="btn-o" data-sd="rev">Answer</button>'}
  function nt(en,vi){return '<div class="u10n"><b>📝 Note</b><p>'+en+'</p>'+(vi?'<p class="u10v">'+vi+'</p>':'')+'</div>'}
  var S=[];function add(i,h,c,t){S.push([h,c||"",t,i])}
  var P=[
   ["sheep","ship","Look out for that sheep.","Look out for that ship.","Look <u>out</u> for that <u>sheep</u>.","Look <u>out</u> for that <u>ship</u>."],
   ["leak","lick","Stop it leaking!","Stop it licking!","<u>Stop</u> it <u>leak</u>ing!","<u>Stop</u> it <u>lick</u>ing!"],
   ["cheeks","chicks","What lovely cheeks!","What lovely chicks!","What <u>love</u>ly <u>cheeks</u>!","What <u>love</u>ly <u>chicks</u>!"],
   ["peel","pill","This peel’s got vitamin C in it.","This pill’s got vitamin C in it.","This <u>peel’s</u> got vitamin <u>C</u> in it.","This <u>pill’s</u> got vitamin <u>C</u> in it."],
   ["bean","bin","Throw out that bean.","Throw out that bin.","<u>Throw</u> out that <u>bean</u>.","<u>Throw</u> out that <u>bin</u>."],
   ["leave","live","He’s going to leave.","He’s going to live.","He’s <u>go</u>ing to <u>leave</u>.","He’s <u>go</u>ing to <u>live</u>."]];
  function pcol(i,k,body){return '<div class="u-pcol"><span class="u-snd">'+(k?'Sound 2 · /ɪ/':'Sound 1 · /iː/')+'</span><div class="u-bigpic">'+im(P[i][k],'Ảnh: '+P[i][k])+'</div>'+body+'</div>'}

  add(-1,'<div class="va-ttl"><span class="va-chip">Phần A · Bài 2 / 50</span><h3 class="va-h va-big">/ɪ/</h3><p class="va-sub2">ship</p></div>',"va-t0","Unit 2");
  add(0,'<div class="u-two u-dlg"><div>'+H("Unit 2 · /ɪ/ ship")+'<div class="u-dia"><p>– What about this f<b>i</b>sh? Can I eat <b>i</b>t? '+sp("What about this fish? Can I eat it?")+'</p><p>– Yes. Eat <b>i</b>t. '+sp("Yes. Eat it.")+'</p><p>– What about th<b>i</b>s cheese? Can I eat <b>i</b>t? '+sp("What about this cheese? Can I eat it?")+'</p><p>– No, don’t eat <b>i</b>t. <b>I</b>t’s s<b>i</b>x weeks out of date. '+sp("No, don’t eat it. It’s six weeks out of date.")+'</p></div></div><div class="u-pic u-pic2">'+im("fish","Ảnh: tủ lạnh")+'</div></div>',"u-s","Example");
  add(0,'<div class="u-two"><div>'+H("1 · Target sound /ɪ/")+'<ul class="u-cmd"><li>First practise the sound /iː/. Listen and repeat: /iː/ '+sp("ee")+'</li><li>Open your mouth a little more to make the target sound /ɪ/. Listen and repeat: /ɪ/ '+sp("ih")+'</li><li>Listen and repeat both sounds together: /iː/ /ɪ/ '+sp("ee, ih")+'</li><li>/iː/ is long. /ɪ/ is short.</li></ul>'+trk("a12","A12 · Target sound /ɪ/")+'</div><div class="u-pic">'+im("mouth","Ảnh: miệng/lưỡi")+im("lips","Ảnh: môi")+'</div></div>',"u-s","Target sound");

  var IW=["w1","w4","w2","w5","w3","w6"];
  function psrc(i,k){return U2_IMG[P[i][k]]||(k?"":U2_SRC[IW[i]])}
  function wtile(i,k){var w=P[i][k],u=psrc(i,k);return '<div class="u6c">'+(u?'<img class="u6i" src="'+u+'" alt="'+w+'">':'<div class="va-ph">Ảnh: '+w+'</div>')+'<div class="u6t"><span class="u6w">'+w+'</span>'+ipaTag(w)+sp(w)+'</div></div>'}
  function scard(i,k){var w=P[i][k],u=psrc(i,k),im=u?'<img class="sbsi" src="'+u+'" alt="'+w+'">':'',tx='<div class="sbsx"><b class="sbsw">'+w+'</b><span class="u-st">'+P[i][4+k]+'</span></div>';return '<div class="sbsc'+(k?' r':'')+'">'+(k?sp(P[i][2+k])+tx+im:im+tx+sp(P[i][2+k]))+'</div>'}
  var SIX=[0,1,2,3,4,5];
  add(1,H("2a · Minimal pairs · words","Listen and repeat the words.")+[0,1].map(function(k){return '<span class="u-snd u2lbl">'+(k?"Sound 2 · /ɪ/":"Sound 1 · /iː/")+'</span><div class="u6g u2g">'+SIX.map(function(i){return wtile(i,k)}).join("")+'</div>'}).join("")+trk("a13","A13 · Listen and repeat the words"),"u-s","2a · Words");
  add(1,H("2c · Minimal pairs · sentences","Listen to the sentences. Underlined = louder and slower.")+'<div class="u-snds"><span class="u-snd">Sound 1 · /iː/</span><span class="u-snd">Sound 2 · /ɪ/</span></div><div class="sbsg six">'+SIX.map(function(i){return scard(i,0)+scard(i,1)}).join("")+'</div>'+trk("a13","A13 · Listen and repeat the sentences"),"u-s","2c · Sentences");

  var SN=["/iː/","/ɪ/"];
  var K2=[[1,2,2,2,2],[2,2,1,2,2],[1,1,2,1,2],[1,2,2,1,1],[2,2,1,1,1],[2,2,1,2,1]];
  function row2b(i){var p=P[i],k=K2[i];return '<div class="u-sr u-b2"><b class="u-sw">Pair '+(i+1)+'</b>'+k.map(function(v,j){return '<span class="u-bn"><i>'+(j+1)+'</i>'+sp(p[v-1])+'</span>'}).join("")+(i?rv()+'<span class="rv" hidden>'+k.map(function(v){return SN[v-1]}).join(", ")+'</span>':'<span class="u-ex2">Example: '+k.map(function(v){return SN[v-1]}).join(", ")+'</span>')+'</div>'}
  add(1,H("2b · Listen and write","Five words from each pair. Write the sound you hear: /iː/ or /ɪ/. (Pairs 1–3)")+[0,1,2].map(row2b).join("")+trk("a13","A13 · Listen and write"),"u-s","2b · Pairs 1–3");
  add(1,H("2b · Listen and write","Write the sound you hear: /iː/ or /ɪ/. (Pairs 4–6)")+[3,4,5].map(row2b).join("")+trk("a13","A13 · Listen and write"),"u-s","2b · Pairs 4–6");


  var D2=[["Look out for that ship.",2],["Stop it leaking!",1],["What lovely chicks!",2],["This peel’s got vitamin C in it.",1],["Throw out that bin.",2],["He’s going to live.",2]];
  function row2d(i){var d=D2[i];return '<div class="u-sr"><b class="u-sw">'+(i+1)+'</b>'+sp(d[0])+'<span class="u-st"></span>'+sel(SN[d[1]-1],SN)+'</div>'}
  add(1,'<div class="va-x">'+H("2d · Listen and write","Nghe câu, chọn âm bạn nghe được: /iː/ hoặc /ɪ/. (Câu 1–3)")+[0,1,2].map(row2d).join("")+bar("fchk","fshow")+trk("a14","A14 · Listen and write")+'</div>',"u-s","2d · 1–3");
  add(1,'<div class="va-x">'+H("2d · Listen and write","Nghe câu, chọn âm bạn nghe được: /iː/ hoặc /ɪ/. (Câu 4–6)")+[3,4,5].map(row2d).join("")+bar("fchk","fshow")+trk("a14","A14 · Listen and write")+'</div>',"u-s","2d · 4–6");

  function pat(s){return s.split("").map(function(c){return '<i class="u-c '+(c==="O"?"u-cb":"u-cs")+'"></i>'}).join("")}
  var SYL=[[["Look","o"],["OUT","O"],["for","o"],["that","o"],["SHIP","O",0,"!"]],[["STOP","O"],["it","o"],["LEAK","O",1],["ing","o",0,"."]],[["What","o"],["LOVE","O",1],["ly","o"],["CHICKS","O",0,"!"]],[["This","o"],["PILL","O",0,"’s"],["got","o"],["vi","o",1],["ta","o",1],["min","o"],["C","O"],["in","o"],["it","o",0,"."]]];
  var EX=[["Look <u>OUT</u> for that <u>SHIP</u>!","Look out for that ship!","oOooO"],["<u>STOP</u> it <u>LEAK</u>ing.","Stop it leaking.","OoOo"],["What <u>LOVE</u>ly <u>CHICKS</u>!","What lovely chicks!","oOoO"],["This <u>PILL</u>’s got vitamin <u>C</u> in it.","This pill’s got vitamin C in it.","oOooooOoo"]];
  add(1,H("2e · Sentence stress")+nt("The most important words are strongly stressed: they are LOUDER and slower.","Những từ quan trọng nhất được nhấn mạnh: đọc to hơn và chậm hơn.")+EX.map(function(x,i){return '<div class="u-sr"><span class="u-st u-sylrow">'+SYL[i].map(function(g){var b=g[1]==="O";return '<span class="u-sy'+(g[2]?' j':'')+'"><span class="u-sy-t">'+(b?'<u>'+g[0]+'</u>':g[0])+(g[3]||'')+'</span><i class="u-c '+(b?'u-cb':'u-cs')+'"></i></span>'}).join("")+'</span>'+sp(x[1])+'</div>'}).join(""),"u-s","2e · Stress");
  function row2e(i){var p=P[i];return '<div class="u-sr"><b class="u-sw">'+(i+1)+'</b><span class="u-st u-pl">'+p[2]+'</span><span class="u-st rv" hidden>'+p[4]+'</span>'+sp(p[2])+rv()+'</div>'}
  add(1,H("2e · Underline the stressed words","Listen again. Underline the strongly stressed words. (1–6)")+[0,1,2,3,4,5].map(row2e).join("")+trk("a14","A14 · Underline the stressed words"),"u-s","2e · Underline 1–6");

  var T2=[["sheep","ship","a","He wants a sheep for his birthday."],["bean","bin","b","That’s a very small bin."],["cheeks","chicks","b","Look at these chicks."],["cheap","chip","a","That’s a cheap machine."],["heel","hill","a","What a high heel!"],["peel","pill","b","Don’t eat that pill."]];
  function row2f(i){var t=T2[i];return '<div class="u-tk" data-a="'+t[2]+'"><b class="u-sw">'+(i+1)+'</b>'+sp(t[3])+'<label><input type="radio" name="u2tk'+i+'" value="a"> a) '+t[0]+'</label><label><input type="radio" name="u2tk'+i+'" value="b"> b) '+t[1]+'</label><span class="u-tkm"></span></div>'}
  function tbar(){return '<div class="va-bar"><button type="button" class="btn-o" data-sd="tchk">Kiểm tra</button><button type="button" class="btn-o" data-sd="tshow">Hiện đáp án</button><span class="va-sc"></span></div>'}
  add(1,'<div class="va-x">'+H("2f · Tick the words you hear","Nghe câu, chọn từ a) hoặc b). (1–3)")+[0,1,2].map(row2f).join("")+tbar()+trk("a15","A15 · Tick the words you hear")+'</div>',"u-s","2f · Tick 1–3");
  add(1,'<div class="va-x">'+H("2f · Tick the words you hear","Nghe câu, chọn từ a) hoặc b). (4–6)")+[3,4,5].map(row2f).join("")+tbar()+trk("a15","A15 · Tick the words you hear")+'</div>',"u-s","2f · Tick 4–6");

  var IP2={film:"fɪlm",ill:"ɪl",miss:"mɪs",kids:"kɪdz",quick:"kwɪk",Kim:"kɪm",Bill:"bɪl",cricket:"ˈkrɪkɪt",tickets:"ˈtɪkɪts",children:"ˈtʃɪldrən",minutes:"ˈmɪnɪts",quickly:"ˈkwɪkli",listen:"ˈlɪsən",pity:"ˈpɪti",begins:"bɪˈɡɪnz",history:"ˈhɪstəri",festival:"ˈfestɪvəl",cinema:"ˈsɪnəmə",interesting:"ˈɪntrəstɪŋ","prize-winning":"ˈpraɪzˌwɪnɪŋ",Africa:"ˈæfrɪkə",gymnastics:"dʒɪmˈnæstɪks",olympic:"əˈlɪmpɪk",excited:"ɪkˈsaɪtɪd",beginning:"bɪˈɡɪnɪŋ",terrific:"təˈrɪfɪk",gorilla:"ɡəˈrɪlə",chimpanzee:"ˌtʃɪmpænˈziː"};
  var ICO2={film:"🎬",ill:"🤒",miss:"😞",kids:"🧒",quick:"⚡",Kim:"🧑",Bill:"👨",cricket:"🏏",tickets:"🎟️",children:"👧",minutes:"⏱️",quickly:"💨",listen:"👂",pity:"😔",begins:"▶️",history:"📜",festival:"🎪",cinema:"🎞️",interesting:"🤔","prize-winning":"🏆",Africa:"🌍",gymnastics:"🤸",olympic:"🏅",excited:"🤩",beginning:"🏁",terrific:"🌟",gorilla:"🦍",chimpanzee:"🐒"};
  function wl(a){return a.map(function(w){var ip=IP2[w]?'<span class="u-ipa">/'+IP2[w].replace(/[ˈˌ]/g,function(m){return '<b>'+m+'</b>'})+'/</span>':'';var ic=ICO2[w]?'<span class="va-ic" aria-hidden="true">'+ICO2[w]+'</span>':'';return '<div class="va-t">'+ic+'<span class="va-w">'+w+'</span>'+ip+sp(w)+'</div>'}).join("")}
  add(2,H("3a · Practise /ɪ/","Read the words aloud.")+'<h4 class="u-h4">One syllable</h4><div class="va-tiles u-w5">'+wl(["film","ill","miss","kids","quick","Kim","Bill"])+'</div>',"u-s","3a · Words 1");
  add(2,H("3a · Practise /ɪ/","Read the words aloud.")+'<h4 class="u-h4">Two syllables · stress on the 1st</h4><div class="va-tiles u-w5">'+wl(["cricket","tickets","children","minutes","quickly","listen","pity"])+'</div><h4 class="u-h4">Two syllables · stress on the 2nd</h4><div class="va-tiles u-w5">'+wl(["begins"])+'</div>',"u-s","3a · Words 2");
  add(2,H("3a · Practise /ɪ/","Read the words aloud.")+'<h4 class="u-h4">Three syllables · stress on the 1st</h4><div class="va-tiles u-w5">'+wl(["history","festival","cinema","interesting","prize-winning","Africa"])+'</div>',"u-s","3a · Words 3");
  add(2,H("3a · Practise /ɪ/","Read the words aloud.")+'<h4 class="u-h4">Three syllables · stress on the 2nd</h4><div class="va-tiles u-w5">'+wl(["gymnastics","olympic","excited","beginning","terrific","gorilla"])+'</div><h4 class="u-h4">Three syllables · stress on the 3rd</h4><div class="va-tiles u-w5">'+wl(["chimpanzee"])+'</div>',"u-s","3a · Words 4");

  var OPT2=["festival","History","cinema","interesting","prize-winning","Africa","gymnastics","olympic","excited","beginning","terrific","gorilla","chimpanzees"];
  var DL2=[["BILL",["Good evening, Mrs Lee."]],["GINA",["Is Kim in?"]],["BILL",["Is he coming to the cinema, Mrs Lee? It’s the Children’s Film ",[1,"festival"],"."]],["MRS LEE",["Kim’s ill."]],["BILL",["Here he is!"]],["GINA",["Hi, Kim!"]],["KIM",["Hi, Gina! Hi, Bill!"]],["BILL",["Kim, we’ve got these three free tickets to see three ",[2,"prize-winning"]," films for children!"]],["MRS LEE",["Listen, Kim …"]],["KIM",["Is it ",[3,"interesting"],"?"]],["GINA",["We think it is. First there’s a short film about gorillas and ",[4,"chimpanzees"]," in Africa, and …"]],["BILL",["… then the next film is about the six best Olympic ",[5,"gymnastics"]," competitions, and then …"]],["GINA",["… then it’s the big film – The ",[6,"History"]," of English Cricket."]],["KIM",["Cricket!"]],["BILL",["It’s a ",[7,"terrific"]," film."]],["MRS LEE",["If you’re ill, Kim …"]],["GINA",["It would be a pity to miss it."]],["MRS LEE",["Now listen, you kids …"]],["BILL",["And it begins in fifty minutes."]],["MRS LEE",["KIM!"]],["KIM",["Quick! Or we’ll miss the ",[8,"beginning"]," of the gorilla film!"]]];
  function dl(a,b,full){return '<div class="u-dl">'+DL2.slice(a,b).map(function(l){return '<p class="u-d"><b>'+l[0]+':</b> '+l[1].map(function(p){return typeof p==="string"?p:(full?'<span class="u-ans">'+p[1]+'</span>':'<sup>'+p[0]+'</sup>'+sel(p[1],OPT2))}).join("")+'</p>'}).join("")+'</div>'}
  var bank='<div class="bank dnd u-bank u-bank-s">'+OPT2.map(function(w){return '<span class="chip">'+w+'</span>'}).join("")+'</div>';
  add(2,'<div class="va-x">'+H("3b · Fill the gaps (1–4)","‘Interesting films’ · Kéo từ 3 âm tiết vào chỗ trống.")+bank+dl(0,11)+bar("fchk","fshow")+'</div>',"u-s u-sm","3b · Gaps 1–4");
  add(2,'<div class="va-x">'+H("3b · Fill the gaps (5–8)","‘Interesting films’ · Kéo từ 3 âm tiết vào chỗ trống.")+bank+dl(11,21)+bar("fchk","fshow")+'</div>',"u-s u-sm","3b · Gaps 5–8");
  add(2,H("3c · Listen again to check","Read the dialogue aloud. Record your voice. (1/2)")+dl(0,11,1)+trk("a16","A16 · Listen again to check"),"u-s u-sm","3c · Check 1");
  add(2,H("3c · Listen again to check","Read the dialogue aloud. Record your voice. (2/2)")+dl(11,21,1)+trk("a16","A16 · Listen again to check"),"u-s u-sm","3c · Check 2");
  add(2,H("3d · Perform the dialogue","Work in a group of four. If possible, record your voices.")+'<ul class="u-cmd"><li>Practise speaking with feeling.</li><li>Mrs Lee is getting more and more angry.</li><li>The others are getting more and more excited.</li><li>More angry → you speak more loudly.</li><li>More excited → you speak more quickly.</li></ul>'+trk("a16","A16 · Perform the dialogue"),"u-s","3d · Perform");

  var NR=[["<b>three</b>","three","thir<b>teen</b>","thirteen","<b>thir</b>ty","thirty",3,13,30],["<b>four</b>","four","four<b>teen</b>","fourteen","<b>for</b>ty","forty",4,14,40],["<b>five</b>","five","fif<b>teen</b>","fifteen","<b>fif</b>ty","fifty",5,15,50],["<b>six</b>","six","six<b>teen</b>","sixteen","<b>six</b>ty","sixty",6,16,60],["<b>sev</b>en","seven","seven<b>teen</b>","seventeen","<b>sev</b>enty","seventy",7,17,70],["<b>eight</b>","eight","eigh<b>teen</b>","eighteen","<b>eigh</b>ty","eighty",8,18,80],["<b>nine</b>","nine","nine<b>teen</b>","nineteen","<b>nine</b>ty","ninety",9,19,90]];
  add(3,H("4a · Word stress","Stressed syllables are in bold. Chạm vào từ để nghe.")+'<div class="u-ntw"><table class="u-nt"><tbody>'+NR.map(function(r){return '<tr><td><span class="u-nw" data-ia-say="'+r[1]+'">'+r[0]+'</span></td><td><span class="u-nw" data-ia-say="'+r[3]+'">'+r[2]+'</span></td><td><span class="u-nw" data-ia-say="'+r[5]+'">'+r[4]+'</span></td><td>'+r[6]+'</td><td>'+r[7]+'</td><td>'+r[8]+'</td></tr>'}).join("")+'</tbody></table></div>'+trk("a17","A17 · Word stress · numbers"),"u-s","4a · Numbers");
  add(3,H("4b · Moving stress")+nt("The stress in these -teen numbers is different when we are counting.","Trọng âm của các số -teen thay đổi khi đếm số.")+'<div class="u-ex"><span>Alone</span> thir<b>teen</b>, four<b>teen</b>, fif<b>teen</b> '+sp("thirteen, fourteen, fifteen")+'</div><div class="u-ex"><span>Counting</span> <b>thir</b>teen, <b>four</b>teen, <b>fif</b>teen, <b>six</b>teen, <b>sev</b>enteen, etc. '+sp("thirteen, fourteen, fifteen, sixteen, seventeen")+'</div>',"u-s","4b · Counting");
  add(3,H("4c · Other moving stress")+nt("The stress in these -teen numbers is also different when there is a strong stress in the next word.","Trọng âm của các số -teen cũng thay đổi khi từ đứng sau có trọng âm mạnh.")+'<div class="u-ex">Tim lives at number fif<b>teen</b>. '+sp("Tim lives at number fifteen.")+'</div><div class="u-ex">Tim lives at number <b>fif</b>teen <b>Green</b> Street. '+sp("Tim lives at number fifteen Green Street.")+'</div>',"u-s","4c · Moving stress");
  var R4=[["Forty","No, not forty – fourteen."],["Ninety","No, not ninety – nineteen."],["Sixty","No, not sixty – sixteen."],["Eighty","No, not eighty – eighteen."],["Thirty","No, not thirty – thirteen."]];
  add(3,H("4c · Practice","Give A’s reply, like the example.")+'<div class="u-ex"><span>Example</span> A: The dentist is at seventeen Mill Street.<br>B: Seventy?<br><b>A: No, not seventy – seventeen.</b> '+sp("No, not seventy – seventeen.")+'</div>'+R4.map(function(r,i){return '<div class="u-rr"><b>'+(i+1)+'</b><span>B: '+r[0]+'?</span>'+rv()+'<span class="rv" hidden>'+r[1]+' '+sp(r[1])+'</span></div>'}).join("")+trk("a18","A18 · Practise giving A’s reply"),"u-s","4c · Reply");
  var BG={A:[13,3,80,7,19,50,17,90,8],B:[60,4,16,40,30,13,70,5,90],C:[5,15,16,70,90,3,40,7,18],D:[60,6,15,8,14,17,9,90,80]};
  add(3,H("4d · Mini Bingo game","Chọn một bảng A, B, C hoặc D. Nghe số, chạm để che số. Che hết bảng thì hô BINGO!")+'<div class="u-bgw"><div class="u-bgs">'+Object.keys(BG).map(function(k){return '<div class="u-bgb"><b>'+k+'</b><div class="u-bgg">'+BG[k].map(function(n){return '<button type="button" class="u-bgc" data-bgc="1">'+n+'</button>'}).join("")+'</div></div>'}).join("")+'</div><div class="u-bgp"><div class="u-bgn" aria-live="polite">–</div><button type="button" class="btn-o" data-bg="call">Gọi số</button><button type="button" class="btn-o" data-bg="reset">Làm lại</button><span class="u-bgl"></span></div></div>',"u-s","4d · Bingo");
  add(3,'<div class="u-rr2">'+H("5 · Spelling","Look back at this unit. How do we write /ɪ/?")+rv()+'<div class="rv" hidden><div class="va-tiles u-sp"><div class="va-t"><span class="va-ipa">i</span><span class="va-w">finish, window</span></div><div class="va-t"><span class="va-ipa">y</span><span class="va-w">very, study</span></div><div class="va-t"><span class="va-ipa">e</span><span class="va-w">example, because</span></div><div class="va-t"><span class="va-ipa">u</span><span class="va-w">minute</span></div><div class="va-t"><span class="va-ipa">ee</span><span class="va-w">coffee</span></div><div class="va-t"><span class="va-ipa">ay</span><span class="va-w">Monday</span></div></div></div></div>',"u-s","5 · Spelling");
  return S;
}
(function(){
  var L=u2Slides();UC[2]=[0,1,2,3].map(function(k){return L.filter(function(x){return x[3]===k}).map(function(x){return '<div class="u-card">'+x[0]+'</div>'}).join("")});
  CONTENT["ie-u2"]=uFrame(UN[1]);CONTENT["ie-all-u2"]=CONTENT["ie-u2"];
  document.addEventListener("click",function(e){
    var t=e.target.closest&&e.target.closest("[data-sd=tchk],[data-sd=tshow]");
    if(t){var bx=t.closest(".va-x");if(!bx)return;var rows=[].slice.call(bx.querySelectorAll(".u-tk")),ok=0;
      if(t.dataset.sd==="tchk"){rows.forEach(function(r){var c=r.querySelector("input:checked"),a=r.dataset.a,g=!!c&&c.value===a;if(g)ok++;r.classList.toggle("ok",g);r.classList.toggle("no",!g);r.querySelector(".u-tkm").textContent=g?"\u2713":"\u2717 "+a+")"});bx.querySelector(".va-sc").textContent=ok+"/"+rows.length+" đúng"}
      else{rows.forEach(function(r){var a=r.dataset.a;[].forEach.call(r.querySelectorAll("input"),function(i){i.checked=i.value===a});r.classList.add("ok");r.classList.remove("no");r.querySelector(".u-tkm").textContent="\u2713"});bx.querySelector(".va-sc").textContent=""}
      return}
    var c=e.target.closest&&e.target.closest("[data-bgc]");
    if(c){c.classList.toggle("on");return}
    var b=e.target.closest&&e.target.closest("[data-bg]");if(!b)return;
    var p=b.closest(".u-bgp"),w=b.closest(".u-bgw");if(!p||!w)return;
    if(b.dataset.bg==="call"){
      var N=[3,4,5,6,7,8,9,13,14,15,16,17,18,19,30,40,50,60,70,80,90],h=p._h||(p._h=[]),r=N.filter(function(n){return h.indexOf(n)<0});
      if(!r.length){p.querySelector(".u-bgn").textContent="Hết";return}
      var n=r[Math.floor(Math.random()*r.length)];h.push(n);
      p.querySelector(".u-bgn").textContent=n;p.querySelector(".u-bgl").textContent=h.join(" · ");
      try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(String(n));u.lang="en-GB";u.rate=.8;speechSynthesis.speak(u)}catch(x){}
    }else{
      p._h=[];p.querySelector(".u-bgn").textContent="–";p.querySelector(".u-bgl").textContent="";
      [].forEach.call(w.querySelectorAll(".u-bgc.on"),function(x){x.classList.remove("on")});
    }
  });
})();


