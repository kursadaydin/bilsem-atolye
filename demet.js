/* ===== Demet Öğretmen: 3 kitabın tüm soruları, kitap sırasıyla (veri: demet/data.js) ===== */
(function(){
const B=()=>window.__dm,books=()=>window.DEMET||[];
const DSTK=[['👩‍🏫','Demet Öğretmen'],['🍎','Öğretmen elması'],['📐','Gönye'],['🧠','Akıllı beyin'],['💡','Parlak fikir'],['🔍','Büyüteç'],['🏅','Altın madalya'],['🎓','Mezuniyet şapkası'],['📖','Açık kitap'],['🌟','Parlayan yıldız'],['🦉','Bilge baykuş'],['🧮','Abaküs'],['🔭','Teleskop'],['🧪','Deney tüpü'],['🧲','Mıknatıs'],['🪐','Gezegen'],['🧭','Pusula'],['🗺️','Harita'],['🏆','Kupa'],['🎖️','Nişan'],['👑','Bilgi tacı'],['🪄','Sihirli kalem'],['🌈','Bilgi gökkuşağı'],['🚀','Roket'],['🦄','Tek boynuzlu at'],['🐬','Zeki yunus'],['🐙','Ahtapot'],['🦊','Kurnaz tilki'],['🐝','Çalışkan arı'],['🐢','Sabırlı kaplumbağa'],['🧩','Yapboz parçası'],['♟️','Satranç piyonu'],['🎯','Tam isabet'],['🎨','Renk paleti'],['🎻','Keman'],['🎹','Piyano'],['🌻','Ayçiçeği'],['🍀','Şans yoncası'],['💎','Elmas'],['🔑','Altın anahtar'],['🏰','Bilgi şatosu'],['⭐','Demet yıldızı']];
const dname=e=>(DSTK.find(x=>x[0]===e)||[0,'Özel çıkartma'])[1];
const st=()=>{const S=B().S;S.dm=S.dm||{};S.dpos=S.dpos||{};S.dlp=S.dlp||{};S.dstk=S.dstk||[];return S};
const esc=s=>B().esc(String(s));
const sayQ=s=>(s.match(/^.*?(?:dir|dır|dur|dür|mi|mı|ir|ır|ur|ür|niz|nız)\s*\?/)||[s])[0];
function giveSticker(){const S=st();const left=DSTK.filter(([e])=>!S.dstk.includes(e));if(!left.length)return null;const e=left[0][0];S.dstk.push(e);B().save();return e}
function solvedIn(b){const S=st();return b.play.filter(x=>S.dm[x.img]).length}

function pickBook(kind){const D=B();const S=st();
  D.app.innerHTML=`<div class="dmhead"><span class="dmav">👩‍🏫</span><div><h1>Demet Öğretmen ${kind==='play'?'· Oyna':'· Öğren'}</h1><p class="muted" style="margin:0">${kind==='play'?'Kitaptaki bütün sorular, kitaptaki sırasıyla. Her doğru cevap ⭐, her biten test ya da sayfa özel çıkartma!':'Kitapların konu anlatımlarını Demet Öğretmen sesli anlatır.'}</p></div><button class="spk" data-say="${kind==='play'?'Demet Öğretmen ile oyna. Bir kitap seç. Sorular kitaptaki sırayla gelir.':'Demet Öğretmen ile öğren. Bir kitap seç, ben anlatayım.'}">🔊</button></div>
  <div class="grid">${books().map(b=>{const n=kind==='play'?b.play.length:b.learn.length,d=kind==='play'?solvedIn(b):Math.min(S.dlp[b.id]||0,n);
    return `<div class="card dmbook" data-b="${b.id}"><div class="ic" style="background:#fde7ef">${b.i}</div><b>${esc(b.t)}</b><div class="small">${kind==='play'?`${n} ${b.id==='sb'?'soru':'sayfa'}`:`${n} anlatım sayfası`}</div><div class="prog"><i style="width:${n?d/n*100:0}%"></i></div><div class="small">${d} / ${n}</div><button class="btn">${kind==='play'?(d?'Devam et':'Başla'):'Aç'}</button></div>`}).join('')}</div>
  <section class="albpage"><h2>👩‍🏫 Demet Öğretmen koleksiyonu <small>${S.dstk.length}/${DSTK.length}</small></h2><p class="small muted" style="margin:0 0 8px">Bu çıkartmalar yalnızca Demet Öğretmen sorularını bitirince gelir.</p><div class="slots">${DSTK.map(([e,nm])=>S.dstk.includes(e)?`<span class="slot has dms" data-say="${esc(nm)}">${e}</span>`:`<span class="slot" data-say="Demet Öğretmen sorularını çözdükçe bu çıkartma açılacak">?</span>`).join('')}</div></section>`;
  D.app.querySelectorAll('.dmbook').forEach(c=>c.onclick=()=>{const b=books().find(x=>x.id===c.dataset.b);kind==='play'?player(b,S.dpos[b.id]||0):reader(b,S.dlp[b.id]||0)});
  D.say(kind==='play'?'Demet Öğretmen ile oyna. Bir kitap seç.':'Demet Öğretmen ile öğren. Bir kitap seç.')}

function reader(b,i){const D=B(),S=st();i=Math.max(0,Math.min(i,b.learn.length-1));S.dlp[b.id]=Math.max(S.dlp[b.id]||0,i+1);D.save();const pg=b.learn[i];
  D.app.innerHTML=`<div class="dmbar"><button class="btn alt" id="bk">◀ Kitaplar</button><b>${b.i} ${esc(b.t)} · ${i+1}/${b.learn.length}</b><button class="btn" id="rd">🔊 Anlat</button></div>
  <div class="dmpage"><img src="${pg.img}" alt="Kitap sayfası ${pg.p}"></div>
  <div class="dmnav"><button class="btn alt" id="pv" ${i?'':'disabled'}>◀ Önceki</button><button class="btn" id="nx">${i<b.learn.length-1?'Sonraki ▶':'Bitti ✓'}</button></div>`;
  const read=()=>D.say(pg.say||'Bu sayfayı birlikte inceleyelim.');read();
  D.app.querySelector('#rd').onclick=read;D.app.querySelector('#bk').onclick=()=>pickBook('learn');
  D.app.querySelector('#pv').onclick=()=>reader(b,i-1);D.app.querySelector('#nx').onclick=()=>i<b.learn.length-1?reader(b,i+1):pickBook('learn')}

function player(b,i){const _q=b.play[Math.max(0,Math.min(i,b.play.length-1))];if(i<b.play.length&&_q&&_q.qs&&_q.qs.some(x=>x))return checker(b,Math.max(0,i));const D=B(),S=st();if(i>=b.play.length)return finish(b);i=Math.max(0,i);S.dpos[b.id]=i;D.save();const q=b.play[i],quiz=!!q.k;
  D.app.innerHTML=`<div class="${quiz?'q ':''}dm"><div class="dmbar"><button class="btn alt" id="bk">◀</button><b>${b.i} ${esc(q.lbl)} <small>(${i+1}/${b.play.length})</small></b>${S.dm[q.img]?'<span class="chip">✓ çözüldü</span>':''}<button class="spk" id="rd">🔊</button></div>
  <div class="prog"><i style="width:${i/b.play.length*100}%"></i></div>
  <div class="dmq ${quiz?'quiz':'page'}"><div class="dmimg"><img src="${q.img}" alt="Soru">${quiz?Object.entries(q.o).map(([L,r])=>`<button class="dmo" data-l="${L}" aria-label="${L} seçeneği" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%"></button>`).join(''):''}</div></div>
  <div id="fb" class="dmfb"></div>
  <div class="dmnav"><button class="btn alt" id="pv" ${i?'':'disabled'}>◀ Önceki</button>${quiz?'':'<button class="btn alt" id="cl">🧽 Temizle</button><button class="btn" id="dn">✓ Bitirdim</button>'}<button class="btn ${quiz?'':'alt'}" id="nx">Sonraki ▶</button></div></div>`;
  const $=s=>D.app.querySelector(s),fb=$('#fb');
  const read=()=>D.say(quiz?sayQ(q.say)+' Doğru resme dokun.':q.say+' Cevaplarını resmin üstüne dokunarak işaretle. Bitince Bitirdim düğmesine bas.');read();
  $('#rd').onclick=read;$('#bk').onclick=()=>pickBook('play');$('#pv').onclick=()=>player(b,i-1);$('#nx').onclick=()=>player(b,i+1);
  if(quiz){let wrong=0,done=false;
    D.app.querySelectorAll('.dmo').forEach(o=>o.onclick=()=>{if(done)return;const L=o.dataset.l;
      if(L===q.k){done=true;o.classList.add('ok');D.chime(true);const first=!wrong&&!S.dm[q.img];S.dm[q.img]=1;if(first)S.coins=(S.coins||0)+1;D.save();
        let stk=null;const tn=q.lbl.match(/Test (\d+)/);const same=b.play.filter(x=>x.lbl.startsWith(tn[0]+' '));if(same.every(x=>S.dm[x.img])&&!S.dmt?.[tn[0]]){S.dmt=S.dmt||{};S.dmt[tn[0]]=1;stk=giveSticker()}
        fb.innerHTML=`<div class="dmok"><b>Aferin! ${first?'⭐ +1':''}</b><p>${esc(q.sol)}</p>${stk?`<div class="newstk"><b>🎁 Demet Öğretmen çıkartması!</b><div><span class="stk">${stk}</span></div></div>`:''}</div>`;
        D.say('Aferin! '+(q.sol||''));if(stk){D.confetti(80);D.fanfare();D.say('Testi bitirdin! Yeni özel çıkartma: '+dname(stk),true)}
        $('#nx').classList.add('pulse')}
      else{wrong++;o.classList.add('no');D.chime(false);
        if(wrong>=2){done=true;D.app.querySelector(`.dmo[data-l="${q.k}"]`).classList.add('ok');fb.innerHTML=`<div class="dmno"><b>Doğru cevap burada.</b><p>${esc(q.sol)}</p></div>`;D.say('Doğru cevabı gösteriyorum. '+(q.sol||''))}
        else D.say('Tekrar dene. Dikkatlice bak.')}})}
  else{const box=$('.dmimg');
    box.onclick=e=>{const r=box.getBoundingClientRect(),z=parseFloat(D.app.style.zoom)||1;const m=document.createElement('span');m.className='dmmark';m.style.left=((e.clientX/z-r.left)/r.width*100)+'%';m.style.top=((e.clientY/z-r.top)/r.height*100)+'%';box.appendChild(m)};
    $('#cl').onclick=()=>box.querySelectorAll('.dmmark').forEach(m=>m.remove());
    $('#dn').onclick=()=>{const first=!S.dm[q.img];S.dm[q.img]=1;let stk=null;if(first){S.coins=(S.coins||0)+1;const n=b.play.filter(x=>S.dm[x.img]).length;if(b.id==='mk'||n%3===0)stk=giveSticker()}D.save();D.chime(true);
      fb.innerHTML=`<div class="dmok"><b>Aferin! ${first?'⭐ +1':''}</b>${stk?`<div class="newstk"><b>🎁 Demet Öğretmen çıkartması!</b><div><span class="stk">${stk}</span></div></div>`:''}</div>`;
      D.say('Aferin, bu sayfayı bitirdin!');if(stk){D.confetti(80);D.fanfare();D.say('Yeni özel çıkartma: '+dname(stk),true)}
      setTimeout(()=>player(b,i+1),stk?2600:1200)}}}


/* sayfa içinde birden çok kontrol edilen soru: o=şık kutuları, z=dokunma alanı, n=sayı, l=harf, m=eşleştirme */
function checker(b,i){const D=B(),S=st();S.dpos[b.id]=i;D.save();const q=b.play[i],qs=q.qs;
  const pct=r=>`left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%`;
  const live=qs.map((x,j)=>x?j:-1).filter(j=>j>=0);let ov='',pan='';
  live.forEach(j=>{const x=qs[j];
    if(x.t==='o')ov+=Object.entries(x.o).map(([L,r])=>`<button class="dmo" data-j="${j}" data-v="${L}" aria-label="${x.n}. soru ${L}" style="${pct(r)}"></button>`).join('');
    else if(x.t==='z'){ov+=`<button class="dmo dmz" data-j="${j}" style="${pct(x.z)}"></button>`;if(x.c)pan+=`<div class="dmrow"><b>${live.filter(z=>qs[z].c).indexOf(j)+1}. sıra:</b><button class="btn alt dmc" data-j="${j}" data-v="ny">✓ Hata yok</button></div>`}
    else if(x.t==='s'){ov+=x.b.map((r,k)=>`<button class="dmo dms2" data-j="${j}" data-v="${k+1}" style="${pct(r)}"></button>`).join('');pan+=`<div class="dmrow"><b>${live.filter(z=>qs[z].t==='s').indexOf(j)+1}. şekil:</b><button class="btn dmchk" data-j="${j}">✓ Seçtim, kontrol et</button></div>`}
    else if(x.t==='m')ov+=`<button class="dmo dmm" data-j="${j}" data-s="l" style="${pct(x.l)}"></button><button class="dmo dmm" data-j="${j}" data-s="r" style="${pct(x.r)}"></button>`;
    else{const k=x.t==='n'?x.k:null;let ch=x.t==='l'?['A','B','C','D']:x.t==='c'?(x.ch.length>4?x.ch.slice():x.ch.slice().sort(()=>Math.random()-.5)):[...new Set([k,k+1,Math.max(0,k-1),k+2,k>=10?k+10:k+3])].slice(0,4).sort((p,r)=>p-r);
      pan+=`<div class="dmrow"><b>${x.t==='c'&&x.u?(live.indexOf(j)+1)+'. sıra':x.t==='l'?x.n+'. soru':'Cevap'+(live.filter(z=>qs[z].t==='n').length>1?' '+(live.filter(z=>qs[z].t==='n').indexOf(j)+1):'')}${x.u?' ('+esc(x.u)+')':''}:</b>${ch.map(v=>`<button class="btn alt dmc" data-j="${j}" data-v="${v}">${v}</button>`).join('')}</div>`}});
  D.app.innerHTML=`<div class="dm"><div class="dmbar"><button class="btn alt" id="bk">◀</button><b>${b.i} ${esc(q.lbl)} <small>(${i+1}/${b.play.length})</small></b>${S.dm[q.img]?'<span class="chip">✓ çözüldü</span>':''}<button class="spk" id="rd">🔊</button></div>
  <div class="prog"><i style="width:${i/b.play.length*100}%"></i></div>
  <div class="dmq page"><div class="dmimg"><img src="${q.img}" alt="Soru">${ov}</div></div>
  ${pan?`<div class="dmpan">${pan}</div>`:''}<div id="fb" class="dmfb"></div>
  <div class="dmnav"><button class="btn alt" id="pv" ${i?'':'disabled'}>◀ Önceki</button><span class="chip" id="cnt"></span><button class="btn alt" id="nx">Sonraki ▶</button></div></div>`;
  const $=s=>D.app.querySelector(s),fb=$('#fb'),wrong={},ok={};let gained=0,pick=null;
  const cnt=()=>$('#cnt').textContent=`${Object.keys(ok).length} / ${live.length} doğru`;cnt();
  const how=live.some(j=>qs[j].t==='m')?' Soldaki resme, sonra sağdaki eşine dokun.':live.some(j=>qs[j].t==='n')?' Doğru sayıyı aşağıdaki düğmelerden seç.':live.some(j=>qs[j].t==='s')?' Şekli oluşturan parçaların hepsine dokun, sonra Kontrol et düğmesine bas.':live.some(j=>qs[j].t==='c'&&qs[j].u)?' Küp her adımda aynı yöne döner. '+live.map((j,n)=>`${n+1}. sırada ${qs[j].u.replace('boş küpün','boş küpün')} hangi sayı olur?`).join(' ')+' Cevabı aşağıdaki düğmelerden seç.':live.some(j=>qs[j].t==='c')?' Doğru cevabı aşağıdaki düğmelerden seç.':live.some(j=>qs[j].c)?' Hatalı boncuğa dokun. Hata yoksa Hata yok düğmesine bas.':live.some(j=>qs[j].t==='l')?' Her soru için aşağıdan doğru harfi seç.':' Doğru cevabın üstüne dokun.';
  const read=()=>D.say(q.say+how);read();
  $('#rd').onclick=read;$('#bk').onclick=()=>pickBook('play');$('#pv').onclick=()=>player(b,i-1);$('#nx').onclick=()=>player(b,i+1);
  const mark=(j,good)=>{if(ok[j])return;const x=qs[j];
    if(good){ok[j]=1;if(!wrong[j]&&!S.dm[q.img]){S.coins=(S.coins||0)+1;gained++}D.chime(true);D.save();cnt();
      D.app.querySelectorAll(`[data-j="${j}"]`).forEach(o=>{o.disabled=true});
      if(Object.keys(ok).length===live.length)return done();D.say('Aferin! Doğru.');}
    else{wrong[j]=(wrong[j]||0)+1;D.chime(false);
      if(wrong[j]>=2){reveal(j);ok[j]=1;cnt();D.say('Doğru cevabı gösteriyorum.');if(Object.keys(ok).length===live.length)return done()}
      else D.say('Tekrar dene. Dikkatlice bak.')}};
  const showBox=(r,cls)=>{const m=document.createElement('span');m.className='dmhit '+cls;m.style.cssText=pct(r);$('.dmimg').appendChild(m)};
  const reveal=j=>{const x=qs[j];D.app.querySelectorAll(`[data-j="${j}"]`).forEach(o=>o.disabled=true);
    if(x.t==='o')D.app.querySelector(`.dmo[data-j="${j}"][data-v="${x.k}"]`).classList.add('ok');
    else if(x.t==='z'){x.a.forEach(r=>showBox(r,'ok'));if(x.ny)D.app.querySelector(`.dmc[data-j="${j}"]`).classList.add('ok')}
    else if(x.t==='s')x.b.forEach((r,k)=>{if(x.k.includes(k+1))showBox(r,'ok')});
    else if(x.t==='m')D.app.querySelectorAll(`.dmm[data-j="${j}"]`).forEach(o=>o.classList.add('ok'));
    else D.app.querySelector(`.dmc[data-j="${j}"][data-v="${x.k}"]`).classList.add('ok')};
  function done(){const first=!S.dm[q.img];S.dm[q.img]=1;let stk=null;if(first){const n=b.play.filter(x=>S.dm[x.img]).length;if(b.id==='mk'||n%3===0)stk=giveSticker()}D.save();
    fb.innerHTML=`<div class="dmok"><b>Sayfa bitti, aferin! ${gained?'⭐ +'+gained:''}</b>${stk?`<div class="newstk"><b>🎁 Demet Öğretmen çıkartması!</b><div><span class="stk">${stk}</span></div></div>`:''}</div>`;
    D.say('Aferin! Bu sayfayı bitirdin.');if(stk){D.confetti(80);D.fanfare();D.say('Yeni özel çıkartma: '+dname(stk),true)}
    $('#nx').classList.remove('alt');$('#nx').classList.add('pulse')}
  D.app.querySelectorAll('.dmo').forEach(o=>o.onclick=e=>{const j=+o.dataset.j,x=qs[j];if(ok[j])return;
    if(x.t==='s'){o.classList.toggle('sel');return}
    if(x.t==='o'){const g=o.dataset.v===x.k;o.classList.add(g?'ok':'no');if(!g)setTimeout(()=>o.classList.remove('no'),600);mark(j,g)}
    else if(x.t==='z'){const r=$('.dmimg').getBoundingClientRect(),z=parseFloat(D.app.style.zoom)||1;const px=(e.clientX/z-r.left)/r.width*100,py=(e.clientY/z-r.top)/r.height*100;
      const g=x.a.some(a=>px>=a[0]&&px<=a[0]+a[2]&&py>=a[1]&&py<=a[1]+a[3]);
      if(g){x.a.forEach(a=>{if(px>=a[0]&&px<=a[0]+a[2]&&py>=a[1]&&py<=a[1]+a[3])showBox(a,'ok')})}else{const m=document.createElement('span');m.className='dmmark';m.style.left=px+'%';m.style.top=py+'%';m.style.borderColor='#e5484d';$('.dmimg').appendChild(m);setTimeout(()=>m.remove(),700)}
      mark(j,g)}
    else{if(o.dataset.s==='l'){D.app.querySelectorAll('.dmm.sel').forEach(p=>p.classList.remove('sel'));o.classList.add('sel');pick=j;D.say('Şimdi sağdaki eşine dokun.')}
      else{if(pick===null){D.say('Önce soldaki resme dokun.');return}const g=pick===j;const pj=pick;pick=null;D.app.querySelectorAll('.dmm.sel').forEach(p=>p.classList.remove('sel'));
        if(g)D.app.querySelectorAll(`.dmm[data-j="${j}"]`).forEach(p=>p.classList.add('ok'));else{o.classList.add('no');setTimeout(()=>o.classList.remove('no'),600)}
        mark(g?j:pj,g)}}});
  D.app.querySelectorAll('.dmchk').forEach(o=>o.onclick=()=>{const j=+o.dataset.j,x=qs[j];if(ok[j])return;const got=[...D.app.querySelectorAll(`.dms2.sel[data-j="${j}"]`)].map(b=>+b.dataset.v).sort().join(),g=got===x.k.slice().sort().join();
    if(!got){D.say('Önce parçalara dokunarak seç.');return}if(g)D.app.querySelectorAll(`.dms2.sel[data-j="${j}"]`).forEach(b=>b.classList.add('ok'));else D.app.querySelectorAll(`.dms2.sel[data-j="${j}"]`).forEach(b=>b.classList.remove('sel'));mark(j,g)});
  D.app.querySelectorAll('.dmc').forEach(o=>o.onclick=()=>{const j=+o.dataset.j,x=qs[j];if(ok[j])return;const g=x.t==='z'?!!x.ny:String(x.k)===o.dataset.v;o.classList.add(g?'ok':'no');if(!g)setTimeout(()=>o.classList.remove('no'),600);mark(j,g)})}

function finish(b){const D=B(),S=st();S.dpos[b.id]=0;D.save();const n=solvedIn(b);
  D.app.innerHTML=`<div class="res"><span class="dmav" style="font-size:80px">👩‍🏫</span><h1>Kitabın sonuna geldin!</h1><p class="big">${b.play.length} sorudan ${n} tanesi çözüldü.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" id="ag">Baştan başla</button><button class="btn alt" id="bk">Kitaplar</button></div></div>`;
  D.confetti(120);D.fanfare();D.say('Tebrikler! Kitabın sonuna geldin.');
  D.app.querySelector('#ag').onclick=()=>player(b,0);D.app.querySelector('#bk').onclick=()=>pickBook('play')}

window.demet={play:()=>pickBook('play'),learn:()=>pickBook('learn'),
  albumHtml:()=>{const S=st();return `<section class="albpage"><h2>👩‍🏫 Demet Öğretmen koleksiyonu <small>${S.dstk.length}/${DSTK.length}</small></h2><div class="slots">${DSTK.map(([e,nm])=>S.dstk.includes(e)?`<span class="slot has dms" data-say="${esc(nm)}">${e}</span>`:`<span class="slot" data-say="Bu özel çıkartma Demet Öğretmen sorularıyla açılır">?</span>`).join('')}</div></section>`}};
})();
