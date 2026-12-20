/* ================= GENEL ZEKA OYUNLARI =================
   BİLSEM sınavında çıkmayan ama düşünmeyi geliştiren mantık bulmacaları.
   Her bulmaca her seferinde yeniden üretilir; tek çözümlü olanlar çözücüyle denetlenir. */
(()=>{
const B=window.__zk,{app,esc,SPK,save,pick,shuffle}=B;
const css=`.zgrid{display:grid;gap:4px;margin:auto;touch-action:manipulation}
.zc{aspect-ratio:1;border-radius:10px;border:2px solid var(--line);background:var(--card);font-weight:900;font-size:clamp(18px,5vw,30px);color:var(--ink);display:grid;place-items:center;padding:0;min-width:0}
.zc.cl{background:light-dark(#d9f0c9,#2c4a2a);border-color:transparent;cursor:default}
.zc.e{background:transparent;border-color:transparent}
.zc.f{background:var(--main);border-color:var(--main);color:#fff}
.zc.x{color:var(--bad)}
.zc.k{background:#222;border-color:#222}
.zc.bad{outline:3px solid var(--bad)}
.zbadf{outline:4px solid var(--bad);outline-offset:4px;border-radius:12px;animation:zsh .4s}
@keyframes zsh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.zpyr{display:grid;gap:6px;justify-items:center;margin:auto}
.zpyr div{display:flex;gap:6px}
.zpyr button{width:min(58px,11vw,7vh);aspect-ratio:1;border-radius:50%;border:3px solid var(--line);background:var(--card);font-weight:900;font-size:clamp(18px,5vw,26px);color:var(--ink)}
.zpyr button.on{background:var(--coral);border-color:var(--coral);color:#fff}
.zclue{font-weight:900;color:var(--soft);font-size:clamp(14px,3.6vw,20px);line-height:1.1;display:flex;align-items:flex-end;justify-content:center;gap:4px}
.zclue.v{flex-direction:column;justify-content:flex-end;align-items:center}
.zclue.h{justify-content:flex-end;align-items:center;padding-inline-end:6px}
.ztray{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.ztray button{padding:6px;border-radius:14px;border:3px solid var(--line);background:var(--card)}
.ztray button.on{border-color:var(--coral);box-shadow:0 0 0 3px var(--sun)}
.ztray button.used{opacity:.25}
.zmini{display:grid;gap:2px}.zmini i{width:14px;height:14px;border-radius:3px}
.zpal{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.zpal button{width:48px;height:48px;border-radius:50%;border:4px solid var(--card);box-shadow:0 0 0 2px var(--line)}
.zpal button.on{box-shadow:0 0 0 4px var(--coral)}.zpal button.used{opacity:.3}
.zdot{width:70%;aspect-ratio:1;border-radius:50%;display:block}
.zcl{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.zcl>div{display:flex;align-items:center;gap:6px}
.zcl .g{display:grid;grid-template-columns:repeat(3,18px);gap:2px}
.zcl .g i{width:18px;height:18px;border:1px solid var(--soft);border-radius:3px;display:grid;place-items:center;font-size:13px;font-weight:900;color:var(--bad);font-style:normal}
.zcl .g i b{width:12px;height:12px;border-radius:50%;display:block}
.zcl .s{width:20px;height:20px;border-radius:50%}
.zsvg{width:100%;max-width:min(520px,92vw);touch-action:none;user-select:none;display:block;margin:auto}
.zctl{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.zwrap{display:grid;gap:10px;justify-items:center;width:100%}
.zq{gap:8px;padding:10px}.zq .stage{min-height:0;padding:8px;aspect-ratio:auto;max-height:none;touch-action:auto;border:0;overflow:visible}.zq .cap{min-height:0;font-size:17px}
.zq .zctl,.zq .lctl{gap:6px}.zq .zctl .btn,.zq .lctl .btn{min-height:42px;padding:8px 14px;font-size:16px}`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

const ri=n=>Math.floor(Math.random()*n),rng=n=>[...Array(n).keys()];
const CC=['#e5484d','#f28c28','#f2c230','#2fa35d','#3b7dd8','#8e5cc9','#ff8fab','#222222','#8b5a2b'];
const CN=['kırmızı','turuncu','sarı','yeşil','mavi','mor','pembe','siyah','kahverengi'];
const PAST=['#ffd6d6','#ffe7c2','#fff3b0','#d4f5d4','#d6e8ff','#e8dcff','#ffdcef','#d9f3f3'];
const LET='ABCDE';

/* ---------- 1) SİHİRLİ PİRAMİT ---------- */
const pyr={n:'Sihirli piramit',i:'🔺',d:'Tepeden tabana komşu dairelerle in, rakamları tekrar etme.',
 r:['Piramidin en üstündeki daireden başla.','Her sırada sadece bir daire seç. Seçtiğin daire, bir üstteki daireye değmeli.','Seçtiğin rakamların hepsi farklı olmalı. Aynı rakamı iki kez seçemezsin.'],
 gen(h){const n=h?6:4;for(let t=0;t<400;t++){const path=[0];for(let r=1;r<n;r++)path.push(path[r-1]+ri(2));const dig=shuffle(rng(n).map(x=>x+1));
   const rows=rng(n).map(r=>rng(r+1).map(i=>i===path[r]?dig[r]:1+ri(n)));
   let cnt=0;const dfs=(r,i,used)=>{if(cnt>1)return;const v=rows[r][i];if(used.has(v))return;if(r===n-1){cnt++;return}used.add(v);dfs(r+1,i,used);dfs(r+1,i+1,used);used.delete(v)};dfs(0,0,new Set());
   if(cnt===1)return{n,rows,sol:path}}},
 init:P=>({sel:P.rows.map(()=>-1)}),solved:P=>({sel:P.sol.slice()}),
 view(P,st,ro){return `<div class="zpyr">${P.rows.map((row,r)=>`<div>${row.map((v,i)=>`<button data-r="${r}" data-i="${i}" class="${st.sel[r]===i?'on':''}" ${ro?'disabled':''} aria-label="${v}">${v}</button>`).join('')}</div>`).join('')}</div>`},
 tap(P,st,b){const r=+b.dataset.r,i=+b.dataset.i;if(r===undefined||isNaN(r))return;st.sel[r]=st.sel[r]===i?-1:i;return 1},
 full:(P,st)=>st.sel.every(x=>x>=0),
 check(P,st){const s=st.sel;for(let r=1;r<P.n;r++){const d=s[r]-s[r-1];if(d<0||d>1)return 'Seçtiğin daireler birbirine değmiyor. Her daire bir üstteki daireye komşu olmalı.'}
   const v=s.map((i,r)=>P.rows[r][i]);if(new Set(v).size<v.length)return 'Aynı rakamı iki kez seçtin. Rakamlar farklı olmalı.';return ''}};

/* ---------- 2) APARTMANLAR ---------- */
const vis=a=>{let m=0,c=0;for(const x of a)if(x>m){m=x;c++}return c};
const LATIN={};
function latins(n){if(LATIN[n])return LATIN[n];const out=[],g=rng(n).map(()=>Array(n).fill(0));
  const go=(k)=>{if(k===n*n){out.push(g.map(r=>r.slice()));return}const r=Math.floor(k/n),c=k%n;for(let v=1;v<=n;v++){if(g[r].includes(v))continue;let ok=1;for(let i=0;i<r;i++)if(g[i][c]===v){ok=0;break}if(!ok)continue;g[r][c]=v;go(k+1);g[r][c]=0}};go(0);return LATIN[n]=out}
function skyClues(g,n){const col=c=>g.map(r=>r[c]);return{t:rng(n).map(c=>vis(col(c))),b:rng(n).map(c=>vis(col(c).reverse())),l:g.map(r=>vis(r)),r:g.map(r=>vis(r.slice().reverse()))}}
const sky={n:'Apartmanlar',i:'🏢',d:'Kenardaki sayı, o yönden kaç apartman görüldüğünü söyler.',
 r:['Her kutuya bir apartman koy. Rakam, apartmanın kaç katlı olduğunu gösterir.','Her satırda ve her sütunda bir rakam yalnızca bir kez kullanılır.','Kenardaki yeşil sayı, o taraftan bakınca kaç apartman görüldüğünü söyler. Uzun apartman arkasındaki kısa apartmanı saklar.','Kutuya dokundukça rakam değişir.'],
 gen(h){const n=h?4:3,all=latins(n);for(let t=0;t<200;t++){const sol=pick(all),cl=skyClues(sol,n);
   const keys=[];['t','b','l','r'].forEach(s=>rng(n).forEach(i=>keys.push([s,i])));const show={};keys.forEach(([s,i])=>show[s+i]=1);
   const uniq=()=>all.filter(g=>{const c=skyClues(g,n);return keys.every(([s,i])=>!show[s+i]||c[s][i]===cl[s][i])}).length===1;
   for(const [s,i] of shuffle(keys)){show[s+i]=0;if(!uniq())show[s+i]=1}
   const hid=shuffle(keys.filter(([s,i])=>!show[s+i]));hid.slice(0,h?1:3).forEach(([s,i])=>show[s+i]=1);
   return{n,sol,cl,show}}},
 init:P=>({g:P.sol.map(r=>r.map(()=>0))}),solved:P=>({g:P.sol.map(r=>r.slice())}),
 view(P,st,ro){const n=P.n,c=(s,i)=>P.show[s+i]?`<div class="zc cl">${P.cl[s][i]}</div>`:'<div class="zc e"></div>';let h='<div class="zc e"></div>';
   for(let i=0;i<n;i++)h+=c('t',i);h+='<div class="zc e"></div>';
   for(let r=0;r<n;r++){h+=c('l',r);for(let k=0;k<n;k++){const v=st.g[r][k];h+=`<button class="zc" data-r="${r}" data-k="${k}" ${ro?'disabled':''} aria-label="${v||'boş'}">${v?'<span>'+v+'</span>':''}</button>`}h+=c('r',r)}
   h+='<div class="zc e"></div>';for(let i=0;i<n;i++)h+=c('b',i);h+='<div class="zc e"></div>';
   return `<div class="zgrid" style="grid-template-columns:repeat(${n+2},1fr);width:min(${(n+2)*72}px,92vw)">${h}</div>`},
 tap(P,st,b){if(b.dataset.r===undefined)return;const r=+b.dataset.r,k=+b.dataset.k;st.g[r][k]=(st.g[r][k]+1)%(P.n+1);return 1},
 full:(P,st)=>st.g.every(r=>r.every(v=>v)),
 check(P,st){const n=P.n,g=st.g;for(let i=0;i<n;i++){if(new Set(g[i]).size<n)return 'Bir satırda aynı rakam iki kez var.';if(new Set(g.map(r=>r[i])).size<n)return 'Bir sütunda aynı rakam iki kez var.'}
   const c=skyClues(g,n);for(const s of ['t','b','l','r'])for(let i=0;i<n;i++)if(P.show[s+i]&&c[s][i]!==P.cl[s][i])return 'Kenardaki yeşil sayılardan biri tutmuyor. O taraftan bakınca kaç apartman görünüyor, say bakalım.';return ''}};

/* ---------- 3) KARE KARALAMACA ---------- */
const runs=a=>{const o=[];let c=0;for(const x of a){if(x)c++;else if(c){o.push(c);c=0}}if(c)o.push(c);return o};
const CAND={};
function cands(n,cl){const k=n+':'+cl.join(',');if(CAND[k])return CAND[k];const o=[];for(let m=0;m<1<<n;m++){const a=rng(n).map(i=>m>>i&1);if(runs(a).join(',')===cl.join(','))o.push(a)}return CAND[k]=o}
function lineSolve(n,rc,cc){const g=rng(n).map(()=>Array(n).fill(-1));let ch=1;
  const step=(get,set,cl)=>{const cur=get(),ok=cands(n,cl).filter(a=>a.every((v,i)=>cur[i]<0||cur[i]===v));if(!ok.length)return -1;let c=0;for(let i=0;i<n;i++)if(cur[i]<0&&ok.every(a=>a[i]===ok[0][i])){set(i,ok[0][i]);c=1}return c};
  while(ch){ch=0;for(let i=0;i<n;i++){const a=step(()=>g[i],(j,v)=>g[i][j]=v,rc[i]),b=step(()=>g.map(r=>r[i]),(j,v)=>g[j][i]=v,cc[i]);if(a<0||b<0)return 0;if(a||b)ch=1}}
  return g.every(r=>r.every(v=>v>=0))}
const nono={n:'Kare karalamaca',i:'✏️',d:'Kenardaki sayılar kaç kare boyanacağını söyler.',
 r:['Satırın solundaki ve sütunun üstündeki sayılar, orada kaç kare boyanacağını söyler.','İki sayı varsa, boyanan kareler arasında en az bir boş kare kalır.','Sayıların sırası önemlidir. Bir, üç yazıyorsa önce bir kare, boşluk, sonra üç kare boyanır.','Kareye bir dokunursan boyanır, iki dokunursan çarpı olur, üç dokunursan silinir.'],
 gen(h){const n=h?6:5;for(let t=0;t<500;t++){const sol=rng(n).map(()=>rng(n).map(()=>Math.random()<(h?.58:.62)?1:0));
   const rc=sol.map(runs),cc=rng(n).map(c=>runs(sol.map(r=>r[c])));if(rc.some(x=>!x.length)||cc.some(x=>!x.length))continue;
   if(lineSolve(n,rc,cc))return{n,sol,rc,cc}}},
 init:P=>({g:P.sol.map(r=>r.map(()=>0))}),solved:P=>({g:P.sol.map(r=>r.slice())}),
 view(P,st,ro){const n=P.n;let h='<div class="zc e"></div>';P.cc.forEach(c=>h+=`<div class="zclue v">${c.map(x=>`<span>${x}</span>`).join('')}</div>`);
   for(let r=0;r<n;r++){h+=`<div class="zclue h">${P.rc[r].join(' ')}</div>`;for(let k=0;k<n;k++){const v=st.g[r][k];h+=`<button class="zc ${v===1?'f':v===2?'x':''}" data-r="${r}" data-k="${k}" ${ro?'disabled':''}>${v===2?'✕':''}</button>`}}
   return `<div class="zgrid" style="grid-template-columns:1.4fr repeat(${n},1fr);grid-template-rows:auto;width:min(${(n+1.4)*64}px,94vw)">${h}</div>`},
 tap(P,st,b){if(b.dataset.r===undefined)return;const r=+b.dataset.r,k=+b.dataset.k;st.g[r][k]=(st.g[r][k]+1)%3;return 1},
 full(P,st){const n=P.n;return rng(n).every(r=>runs(st.g[r].map(v=>v===1)).join()===P.rc[r].join())&&rng(n).every(c=>runs(st.g.map(r=>r[c]===1)).join()===P.cc[c].join())},
 check:()=>''};

/* ---------- 4) YILDIZ SAVAŞLARI ---------- */
const perms=n=>{const o=[];const go=(a)=>{if(a.length===n){o.push(a.slice());return}for(let v=0;v<n;v++)if(!a.includes(v)&&(!a.length||Math.abs(a[a.length-1]-v)>1)){a.push(v);go(a);a.pop()}};go([]);return o};
const star={n:'Yıldız savaşları',i:'⭐',d:'Her satır, sütun ve renkli bölgeye bir yıldız koy.',
 r:['Tahta renkli bölgelere ayrılmıştır.','Her satırda, her sütunda ve her renkli bölgede tam bir yıldız olmalı.','Yıldızlar birbirine değemez. Yan yana, üst üste ve çapraz da değemez.','Kareye bir dokunursan yıldız, iki dokunursan çarpı koyarsın.'],
 gen(h){const n=h?6:5,ps=perms(n);for(let t=0;t<600;t++){const p=pick(ps),reg=Array(n*n).fill(-1);const fr=[];p.forEach((c,r)=>{reg[r*n+c]=r;fr.push(r*n+c)});
   let left=n*n-n;while(left){const i=ri(n*n);if(reg[i]>=0)continue;const r=Math.floor(i/n),c=i%n,nb=[[r-1,c],[r+1,c],[r,c-1],[r,c+1]].filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n&&reg[a*n+b]>=0);if(!nb.length)continue;const [a,b]=pick(nb);reg[i]=reg[a*n+b];left--}
   const ok=ps.filter(q=>new Set(q.map((c,r)=>reg[r*n+c])).size===n);if(ok.length===1)return{n,reg,sol:p}}},
 init:P=>({g:Array(P.n*P.n).fill(0)}),solved:P=>{const g=Array(P.n*P.n).fill(0);P.sol.forEach((c,r)=>g[r*P.n+c]=1);return{g}},
 view(P,st,ro){const n=P.n,R=P.reg;let h='';for(let i=0;i<n*n;i++){const r=Math.floor(i/n),c=i%n,bd=(x)=>x?'3px solid #2b2d8e':'1px solid #0002';
   const s=`background:${PAST[R[i]]};color:#1c1f4a;border-radius:0;border-top:${bd(r===0||R[i-n]!==R[i])};border-bottom:${bd(r===n-1||R[i+n]!==R[i])};border-left:${bd(c===0||R[i-1]!==R[i])};border-right:${bd(c===n-1||R[i+1]!==R[i])}`;
   h+=`<button class="zc" style="${s}" data-i="${i}" ${ro?'disabled':''}>${st.g[i]===1?'⭐':st.g[i]===2?'<span style="color:#e5484d">✕</span>':''}</button>`}
   return `<div class="zgrid" style="gap:0;grid-template-columns:repeat(${n},1fr);width:min(${n*70}px,92vw)">${h}</div>`},
 tap(P,st,b){if(b.dataset.i===undefined)return;const i=+b.dataset.i;st.g[i]=(st.g[i]+1)%3;return 1},
 full:(P,st)=>st.g.filter(v=>v===1).length===P.n,
 check(P,st){const n=P.n,s=[];st.g.forEach((v,i)=>v===1&&s.push([Math.floor(i/n),i%n]));
   if(new Set(s.map(x=>x[0])).size<n)return 'Bir satırda iki yıldız var.';if(new Set(s.map(x=>x[1])).size<n)return 'Bir sütunda iki yıldız var.';
   if(new Set(s.map(([r,c])=>P.reg[r*n+c])).size<n)return 'Bir renkli bölgede iki yıldız var.';
   for(const a of s)for(const b of s)if(a!==b&&Math.abs(a[0]-b[0])<=1&&Math.abs(a[1]-b[1])<=1)return 'İki yıldız birbirine değiyor. Çapraz da değmemeli.';return ''}};

/* ---------- 5) PENTOMİNO ---------- */
const PENT={F:[[0,1],[0,2],[1,0],[1,1],[2,1]],I:[[0,0],[1,0],[2,0],[3,0],[4,0]],L:[[0,0],[1,0],[2,0],[3,0],[3,1]],N:[[0,1],[1,1],[2,0],[2,1],[3,0]],P:[[0,0],[0,1],[1,0],[1,1],[2,0]],T:[[0,0],[0,1],[0,2],[1,1],[2,1]],
 U:[[0,0],[0,2],[1,0],[1,1],[1,2]],V:[[0,0],[1,0],[2,0],[2,1],[2,2]],W:[[0,0],[1,0],[1,1],[2,1],[2,2]],X:[[0,1],[1,0],[1,1],[1,2],[2,1]],Y:[[0,1],[1,0],[1,1],[2,1],[3,1]],Z:[[0,0],[0,1],[1,1],[2,1],[2,2]]};
const norm=c=>{const mr=Math.min(...c.map(x=>x[0])),mc=Math.min(...c.map(x=>x[1]));return c.map(([r,k])=>[r-mr,k-mc]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const rot=c=>norm(c.map(([r,k])=>[k,-r])),flip=c=>norm(c.map(([r,k])=>[r,-k]));
const orients=c=>{const o=[],seen=new Set();let x=norm(c);for(let f=0;f<2;f++){for(let k=0;k<4;k++){const s=JSON.stringify(x);if(!seen.has(s)){seen.add(s);o.push(x)}x=rot(x)}x=flip(x)}return o};
const PCOL=['#ff6b9a','#4b3fa0','#29a8e0','#4fbf5a','#f2c230','#f28c28'];
function tile(H,W,blk,keys){const g=Array(H*W).fill(-1);blk.forEach(i=>g[i]=-2);const used=[],pl=[];let steps=0;
  const go=()=>{if(++steps>20000)return false;const e=g.indexOf(-1);if(e<0)return true;const er=Math.floor(e/W),ec=e%W;
    for(const k of shuffle(keys)){if(used.includes(k))continue;for(const o of shuffle(orients(PENT[k]))){const [ar,ac]=o[0],cells=o.map(([r,c])=>[r-ar+er,c-ac+ec]);
      if(cells.every(([r,c])=>r>=0&&c>=0&&r<H&&c<W&&g[r*W+c]===-1)){const id=used.length;cells.forEach(([r,c])=>g[r*W+c]=id);used.push(k);pl.push(cells);if(go())return true;used.pop();pl.pop();cells.forEach(([r,c])=>g[r*W+c]=-1)}}}return false};
  return go()?{g,used,pl}:null}
const pent={n:'Pentomino',i:'🟪',d:'Parçaları boşluk kalmayacak şekilde yerleştir.',
 r:['Her parça beş kareden oluşur.','Parçaları beyaz bölgeye, hiç boşluk kalmayacak şekilde yerleştir. Siyah karelere parça konmaz.','Önce aşağıdan bir parça seç. Döndür ve çevir düğmeleriyle yönünü değiştirebilirsin. Sonra tahtada bir kareye dokun.','Yanlış yere koyduğun parçaya dokunursan geri alınır.'],
 gen(h){const k=h?4:3,H=h?5:4,W=h?5:4,b=H*W-5*k;for(let t=0;t<300;t++){const blk=new Set();while(blk.size<b)blk.add(ri(H*W));
   const res=tile(H,W,[...blk],Object.keys(PENT));if(res)return{H,W,blk:[...blk],pieces:shuffle(res.used),sol:res}}},
 init:P=>({place:{},sel:null,o:{}}),
 solved:P=>{const place={};P.sol.used.forEach((k,i)=>place[k]=P.sol.pl[i].map(([r,c])=>r*P.W+c));return{place,sel:null,o:{}}},
 cur(P,st,k){const os=orients(PENT[k]);return os[(st.o[k]||0)%os.length]},
 view(P,st,ro){const {H,W}=P,own={};Object.entries(st.place).forEach(([k,cs])=>cs.forEach(i=>own[i]=k));let h='';
   for(let i=0;i<H*W;i++){const k=own[i],blk=P.blk.includes(i);h+=`<button class="zc ${blk?'k':''}" data-i="${i}" ${ro||blk?'disabled':''} style="${k?`background:${PCOL[P.pieces.indexOf(k)]};border-color:${PCOL[P.pieces.indexOf(k)]}`:''}"></button>`}
   const mini=(k)=>{const c=this.cur(P,st,k),mr=Math.max(...c.map(x=>x[0]))+1,mc=Math.max(...c.map(x=>x[1]))+1;let s='';for(let r=0;r<mr;r++)for(let q=0;q<mc;q++)s+=`<i style="background:${c.some(x=>x[0]===r&&x[1]===q)?PCOL[P.pieces.indexOf(k)]:'transparent'}"></i>`;return `<div class="zmini" style="grid-template-columns:repeat(${mc},14px)">${s}</div>`};
   return `<div class="zgrid" style="grid-template-columns:repeat(${W},1fr);width:min(${W*68}px,90vw)">${h}</div>`+(ro?'':`<div class="ztray">${P.pieces.map(k=>`<button data-p="${k}" class="${st.sel===k?'on':''} ${st.place[k]?'used':''}" aria-label="Parça">${mini(k)}</button>`).join('')}</div>
     <div class="zctl"><button class="btn alt small" data-rot="1">↻ Döndür</button><button class="btn alt small" data-flip="1">⇋ Çevir</button></div>`)},
 tap(P,st,b){const {H,W}=P;
   if(b.dataset.p){const k=b.dataset.p;if(st.place[k]){delete st.place[k]}st.sel=st.sel===k?null:k;return 1}
   if(b.dataset.rot||b.dataset.flip){if(!st.sel)return say('Önce aşağıdan bir parça seç.'),0;const os=orients(PENT[st.sel]),cur=this.cur(P,st,st.sel),s=JSON.stringify(b.dataset.rot?rot(cur):flip(cur));st.o[st.sel]=os.findIndex(o=>JSON.stringify(o)===s);return 1}
   if(b.dataset.i===undefined)return;const i=+b.dataset.i,own=Object.keys(st.place).find(k=>st.place[k].includes(i));
   if(own){delete st.place[own];st.sel=own;return 1}
   if(!st.sel){say('Önce aşağıdan bir parça seç.');return}
   const occ=new Set(Object.values(st.place).flat()),tr=Math.floor(i/W),tc=i%W,c=this.cur(P,st,st.sel);
   for(const [ar,ac] of c){const cells=c.map(([r,q])=>[r-ar+tr,q-ac+tc]);if(cells.every(([r,q])=>r>=0&&q>=0&&r<H&&q<W&&!P.blk.includes(r*W+q)&&!occ.has(r*W+q))){st.place[st.sel]=cells.map(([r,q])=>r*W+q);
     st.sel=P.pieces.find(k=>!st.place[k])||null;chime(true);return 1}}
   say('Parça oraya sığmıyor. Döndürmeyi dene.');return},
 full:(P,st)=>Object.keys(st.place).length===P.pieces.length,check:()=>''};

/* ---------- 6) RENKLER ---------- */
function countAssign(allow,lim=2){let n=0;const used=Array(9).fill(0);const go=k=>{if(n>=lim)return;if(k===9){n++;return}for(const c of allow[k])if(!used[c]){used[c]=1;go(k+1);used[c]=0}};go(0);return n}
const col={n:'Renkler',i:'🎨',d:'İpuçlarına bakarak dokuz rengi doğru kutulara yerleştir.',
 r:['Küçük kutularda bir renk varsa, o renk büyük tahtada tam o yerdedir.','Rengin yanında çarpılar varsa, o renk çarpı olan yerlere gelemez.','Aşağıdan bir renk seç, sonra büyük tahtada bir kutuya dokun.'],
 gen(h){const neg=h?4:2;for(let t=0;t<200;t++){const sol=shuffle(rng(9));/* sol[cell]=color */const pos=Array(9);sol.forEach((c,i)=>pos[c]=i);
   const negs=shuffle(rng(9)).slice(0,neg),X={};negs.forEach(c=>X[c]=new Set());const free=negs.map(c=>pos[c]);
   const allow=()=>rng(9).map(c=>X[c]?rng(9).filter(i=>!X[c].has(i)):[pos[c]]);/* allow[color]=cells; countAssign iterates colors->cells */
   let guard=0;negs.forEach(c=>{const o=shuffle(free.filter(i=>i!==pos[c]));if(o.length)X[c].add(o[0]);const d=shuffle(rng(9).filter(i=>i!==pos[c]&&!free.includes(i)));if(d.length&&Math.random()<.6)X[c].add(d[0])});
   while(countAssign(allow())>1&&guard++<30){const c=pick(negs),o=free.filter(i=>i!==pos[c]&&!X[c].has(i));if(o.length)X[c].add(pick(o))}
   if(countAssign(allow())!==1)continue;
   const clues=shuffle(rng(9).map(c=>X[c]?{c,x:[...X[c]]}:{c,p:pos[c]}));return{sol,pos,clues}}},
 init:()=>({g:Array(9).fill(-1),sel:null}),solved:P=>({g:P.sol.slice(),sel:null}),
 view(P,st,ro){const cl=P.clues.map(q=>`<div>${q.x?`<span class="s" style="background:${CC[q.c]}"></span>`:''}<div class="g">${rng(9).map(i=>`<i>${q.p===i?`<b style="background:${CC[q.c]}"></b>`:q.x&&q.x.includes(i)?'✕':''}</i>`).join('')}</div></div>`).join('');
   const g=st.g.map((c,i)=>`<button class="zc" data-i="${i}" ${ro?'disabled':''}>${c>=0?`<span class="zdot" style="background:${CC[c]}"></span>`:''}</button>`).join('');
   return `<div class="zcl">${cl}</div><div class="zgrid" style="grid-template-columns:repeat(3,1fr);width:min(260px,70vw)">${g}</div>`+(ro?'':`<div class="zpal">${rng(9).map(c=>`<button data-c="${c}" class="${st.sel===c?'on':''} ${st.g.includes(c)?'used':''}" style="background:${CC[c]}" aria-label="${CN[c]}"></button>`).join('')}</div>`)},
 tap(P,st,b){if(b.dataset.c!==undefined){st.sel=+b.dataset.c;say(CN[st.sel]);return 1}
   if(b.dataset.i===undefined)return;const i=+b.dataset.i;if(st.sel===null){if(st.g[i]>=0){st.g[i]=-1;return 1}say('Önce aşağıdan bir renk seç.');return}
   const old=st.g.indexOf(st.sel);if(old>=0)st.g[old]=-1;st.g[i]=st.sel;st.sel=null;return 1},
 full:(P,st)=>st.g.every(c=>c>=0),
 check(P,st){for(const q of P.clues){const at=st.g.indexOf(q.c);if(q.p!==undefined&&at!==q.p)return `${CN[q.c]} renk yanlış yerde. Küçük kutuya tekrar bak.`;if(q.x&&q.x.includes(at))return `${CN[q.c]} renk çarpı olan bir yere konmuş.`}return ''}};

/* ---------- ortak: blok ağacından kapalı yol ---------- */
function blockLoop(bw,bh,holes){const W=bw*2,H=bh*2;let on;
  for(let t=0;t<200;t++){on=new Set(rng(bw*bh));const hs=shuffle(rng(bw*bh)).slice(0,holes);hs.forEach(h=>on.delete(h));
    const st=[...on][0],seen=new Set([st]),q=[st];while(q.length){const b=q.pop(),x=b%bw,y=Math.floor(b/bw);[[x+1,y],[x-1,y],[x,y+1],[x,y-1]].forEach(([a,c])=>{const k=c*bw+a;if(a>=0&&c>=0&&a<bw&&c<bh&&on.has(k)&&!seen.has(k)){seen.add(k);q.push(k)}})}
    if(seen.size===on.size)break}
  const E=new Set(),key=(a,b)=>a<b?a+'-'+b:b+'-'+a,cell=(x,y)=>y*W+x;
  on.forEach(b=>{const x=(b%bw)*2,y=Math.floor(b/bw)*2;E.add(key(cell(x,y),cell(x+1,y)));E.add(key(cell(x,y+1),cell(x+1,y+1)));E.add(key(cell(x,y),cell(x,y+1)));E.add(key(cell(x+1,y),cell(x+1,y+1)))});
  /* rastgele yayılan ağaç */
  const inT=new Set([pick([...on])]),fr=[];const addF=b=>{const x=b%bw,y=Math.floor(b/bw);[[x+1,y,0],[x-1,y,1],[x,y+1,2],[x,y-1,3]].forEach(([a,c])=>{const k=c*bw+a;if(a>=0&&c>=0&&a<bw&&c<bh&&on.has(k))fr.push([b,k])})};inT.forEach(addF);
  while(inT.size<on.size){const j=ri(fr.length),[a,b]=fr.splice(j,1)[0];if(inT.has(b))continue;inT.add(b);addF(b);
    const ax=(a%bw)*2,ay=Math.floor(a/bw)*2,bx=(b%bw)*2,by=Math.floor(b/bw)*2;
    if(ay===by){const [l,r]=ax<bx?[ax,bx]:[bx,ax];E.delete(key(cell(l+1,ay),cell(l+1,ay+1)));E.delete(key(cell(r,ay),cell(r,ay+1)));E.add(key(cell(l+1,ay),cell(r,ay)));E.add(key(cell(l+1,ay+1),cell(r,ay+1)))}
    else{const [u,d]=ay<by?[ay,by]:[by,ay];E.delete(key(cell(ax,u+1),cell(ax+1,u+1)));E.delete(key(cell(ax,d),cell(ax+1,d)));E.add(key(cell(ax,u+1),cell(ax,d)));E.add(key(cell(ax+1,u+1),cell(ax+1,d)))}}
  const blk=[];for(let i=0;i<W*H;i++){const x=Math.floor((i%W)/2),y=Math.floor(Math.floor(i/W)/2);if(!on.has(y*bw+x))blk.push(i)}
  /* sıralı çevrim */
  const adj={};E.forEach(k=>{const [a,b]=k.split('-').map(Number);(adj[a]=adj[a]||[]).push(b);(adj[b]=adj[b]||[]).push(a)});
  const s0=+Object.keys(adj)[0],cyc=[s0];let prev=-1,cur=s0;while(true){const nx=adj[cur].find(x=>x!==prev);if(nx===s0)break;cyc.push(nx);prev=cur;cur=nx}
  return{W,H,blk,E,cyc}}
const CS=60;
function svgPos(svg,e){const r=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;return[(e.clientX-r.left)/r.width*vb.width,(e.clientY-r.top)/r.height*vb.height]}
function dragOn(svg,W,H,start,move,end){let act=false,last=-1;const at=e=>{const [x,y]=svgPos(svg,e),c=Math.floor(x/CS),r=Math.floor(y/CS);return c>=0&&r>=0&&c<W&&r<H?r*W+c:-1};
  svg.onpointerdown=e=>{const i=at(e);if(i<0)return;act=start(i)!==false;last=i;try{svg.setPointerCapture(e.pointerId)}catch(_){}};
  svg.onpointermove=e=>{if(!act)return;const i=at(e);if(i<0||i===last)return;const lr=Math.floor(last/W),lc=last%W,r=Math.floor(i/W),c=i%W;if(Math.abs(lr-r)+Math.abs(lc-c)!==1)return;move(last,i);last=i};
  svg.onpointerup=svg.onpointercancel=()=>{if(act){act=false;end&&end()}}}
const ctr=i=>W=>[(i%W)*CS+CS/2,Math.floor(i/W)*CS+CS/2];

/* ---------- 7) PATİKA ---------- */
const loop={n:'Patika',i:'〰️',d:'Bütün boş karelerden geçen kapalı bir yol çiz.',drag:1,
 r:['Boş karelerden yatay ve dikey çizgilerle geçerek kapalı bir yol çiz.','Boş karelerin hepsinden geçmelisin. Siyah karelerden geçemezsin.','Çapraz çizgi çizemezsin, çizgiler birbirini kesemez.','Parmağını kareden kareye kaydırarak çiz. Aynı çizginin üstünden geri geçersen silinir.'],
 gen(h){const L=h?blockLoop(4,4,2+ri(2)):blockLoop(3,3,1);return{W:L.W,H:L.H,blk:L.blk,sol:L.E,cyc:L.cyc}},
 init:()=>({E:new Set()}),solved:P=>({E:new Set(P.sol)}),
 view(P,st){const {W,H}=P;let s='';for(let i=0;i<W*H;i++){const x=(i%W)*CS,y=Math.floor(i/W)*CS;s+=`<rect x="${x}" y="${y}" width="${CS}" height="${CS}" fill="${P.blk.includes(i)?'#222':'var(--card)'}" stroke="#8886" stroke-width="1.5"/>`}
   st.E.forEach(k=>{const [a,b]=k.split('-').map(Number),[x1,y1]=ctr(a)(W),[x2,y2]=ctr(b)(W);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3b7dd8" stroke-width="9" stroke-linecap="round"/>`});
   return `<svg class="zsvg" viewBox="0 0 ${W*CS} ${H*CS}">${s}</svg>`},
 bind(P,st,svg,redraw){const deg=i=>[...st.E].filter(k=>k.split('-').map(Number).includes(i)).length;
   dragOn(svg,P.W,P.H,i=>!P.blk.includes(i),(a,b)=>{if(P.blk.includes(b))return;const k=a<b?a+'-'+b:b+'-'+a;if(st.E.has(k))st.E.delete(k);else if(deg(a)<2&&deg(b)<2)st.E.add(k);redraw()})},
 full(P,st){const {W,H}=P,white=rng(W*H).filter(i=>!P.blk.includes(i)),adj={};st.E.forEach(k=>{const [a,b]=k.split('-').map(Number);(adj[a]=adj[a]||[]).push(b);(adj[b]=adj[b]||[]).push(a)});
   if(!white.every(i=>adj[i]&&adj[i].length===2))return false;let n=1,prev=-1,cur=white[0];while(true){const nx=adj[cur].find(x=>x!==prev);if(nx===white[0])break;n++;prev=cur;cur=nx;if(n>white.length)return false}return n===white.length},
 check:()=>''};

/* ---------- 8) ABC BAĞLAMA ---------- */
const abc={n:'ABC bağlama',i:'🔤',d:'Aynı harfleri çizgiyle birleştir. En kısa yolu bulmaya çalış.',drag:1,
 r:['Aynı harfleri yatay ve dikey çizgilerle birbirine bağla.','Bütün noktalardan geçmen gerekmez. En kısa yoldan bağlarsan daha güzel olur.','Çizgiler birbirini kesemez ve başka harfin üstünden geçemez.','Bir harfe dokun ve parmağını kaydırarak eşine kadar götür.'],
 gen(h){const k=h?5:3;for(let t=0;t<100;t++){const L=blockLoop(h?3:2,h?3:2,0),c=L.cyc,n=c.length,off=ri(n),cy=rng(n).map(i=>c[(i+off)%n]);
   const cut=[0];let ok=true;const lens=[];let rem=n;for(let j=0;j<k;j++){const left=k-j-1,mx=rem-left*3,ln=j===k-1?rem:3+ri(Math.max(1,mx-3+1));if(ln<3){ok=false;break}lens.push(ln);rem-=ln}if(!ok||rem!==0)continue;
   const segs=[];let p=0;lens.forEach(l=>{segs.push(cy.slice(p,p+l));p+=l});const ends={};segs.forEach((s,j)=>{ends[s[0]]=j;ends[s[s.length-1]]=j});
   return{W:L.W,H:L.H,ends,sol:segs,k}}},
 init:P=>({paths:rng(P.k).map(()=>[])}),solved:P=>({paths:P.sol.map(s=>s.slice())}),
 view(P,st){const {W,H}=P;let s='';for(let i=0;i<W*H;i++){const [x,y]=ctr(i)(W);s+=`<rect x="${x-CS/2}" y="${y-CS/2}" width="${CS}" height="${CS}" fill="var(--card)" stroke="#8883" stroke-width="1"/>`;if(P.ends[i]===undefined)s+=`<circle cx="${x}" cy="${y}" r="5" fill="#8889"/>`}
   st.paths.forEach((p,j)=>{if(p.length>1)s+=`<polyline points="${p.map(i=>ctr(i)(W).join(',')).join(' ')}" fill="none" stroke="${CC[[4,0,3,5,1][j]]}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`});
   Object.entries(P.ends).forEach(([i,j])=>{const [x,y]=ctr(+i)(W);s+=`<circle cx="${x}" cy="${y}" r="22" fill="${CC[[4,0,3,5,1][j]]}"/><text x="${x}" y="${y+9}" text-anchor="middle" font-size="26" font-weight="900" fill="#fff" font-family="inherit">${LET[j]}</text>`});
   return `<svg class="zsvg" viewBox="0 0 ${W*CS} ${H*CS}">${s}</svg>`},
 bind(P,st,svg,redraw){let cur=-1;const owner=i=>st.paths.findIndex(p=>p.includes(i));
   dragOn(svg,P.W,P.H,i=>{if(P.ends[i]!==undefined){cur=P.ends[i];st.paths[cur]=[i];redraw();return true}const o=owner(i);if(o>=0){const p=st.paths[o];cur=o;st.paths[o]=p.slice(0,p.indexOf(i)+1);redraw();return true}return false},
     (a,b)=>{if(cur<0)return;const p=st.paths[cur];if(p[p.length-1]!==a)return;const done=p.length>1&&P.ends[p[p.length-1]]===cur;
       if(p.length>1&&p[p.length-2]===b){p.pop();redraw();return}if(done)return;
       if(P.ends[b]!==undefined&&P.ends[b]!==cur)return;if(P.ends[b]===cur&&b===p[0])return;
       const o=owner(b);if(o===cur){st.paths[cur]=p.slice(0,p.indexOf(b)+1);redraw();return}if(o>=0){const q=st.paths[o];st.paths[o]=q.slice(0,q.indexOf(b))}
       p.push(b);redraw()})},
 full(P,st){const cov=new Set();for(let j=0;j<P.k;j++){const p=st.paths[j];if(p.length<2||P.ends[p[0]]!==j||P.ends[p[p.length-1]]!==j||p[0]===p[p.length-1])return false;p.forEach(i=>cov.add(i))}return true},
 check:()=>''};


/* ---------- ders gösterimleri: her kural tahtada adım adım oynatılır ---------- */
const thin=(a,m=12)=>{if(a.length<=m)return a;const o=[];for(let j=0;j<m;j++)o.push(a[Math.round(j*(a.length-1)/(m-1))]);return o};
const cyc3=(mk,n)=>rng(n+1).map(v=>mk(v));
const SEQ={
 pyr:P=>P.sol.map((_,r)=>({sel:P.sol.map((v,j)=>j<=r?v:-1)})),
 sky:P=>{const o=[],g=P.sol.map(r=>r.map(()=>0));P.sol.forEach((row,r)=>row.forEach((v,k)=>{g[r][k]=v;o.push({g:g.map(x=>x.slice())})}));return o},
 nono:P=>P.sol.map((_,r)=>({g:P.sol.map((row,j)=>j<=r?row.slice():row.map(()=>0))})),
 star:P=>P.sol.map((_,r)=>{const g=Array(P.n*P.n).fill(0);P.sol.forEach((c,j)=>{if(j<=r)g[j*P.n+c]=1});return{g}}),
 pent:P=>{const o=[],place={};P.sol.used.forEach((k,i)=>{place[k]=P.sol.pl[i].map(([r,c])=>r*P.W+c);o.push({place:{...place},sel:null,o:{}})});return o},
 col:P=>{const g=Array(9).fill(-1),o=[];[...P.clues.filter(q=>q.p!==undefined),...P.clues.filter(q=>q.x)].forEach(q=>{g[P.pos[q.c]]=q.c;o.push({g:g.slice(),sel:null})});return o},
 loop:P=>{const c=P.cyc,o=[],E=new Set();c.forEach((a,j)=>{const b=c[(j+1)%c.length];E.add(a<b?a+'-'+b:b+'-'+a);o.push({E:new Set(E)})});return o},
 abc:P=>{const o=[],paths=P.sol.map(()=>[]);P.sol.forEach((s,j)=>s.forEach(i=>{paths[j].push(i);if(paths[j].length>1)o.push({paths:paths.map(p=>p.slice())})}));return o}};
const DEMO={
 pyr:(P,k,d)=>k===0?[P.sol.map(()=>-1),P.sol.map((v,j)=>j?-1:v)].map(sel=>({st:{sel}})):d,
 sky:(P,k,d)=>k===0?d.slice(0,P.n):k===3?cyc3(v=>({st:{g:P.sol.map((r,i)=>r.map((_,j)=>!i&&!j?v:0))}}),P.n):d,
 nono:(P,k,d)=>k===3?cyc3(v=>({st:{g:P.sol.map((r,i)=>r.map((_,j)=>!i&&!j?v%3:0))}}),3):d,
 star:(P,k,d)=>{if(k===3)return cyc3(v=>({st:{g:Array(P.n*P.n).fill(0).map((_,i)=>i?0:v%3)}}),3);
   if(k===2){const c=P.sol[0],g=Array(P.n*P.n).fill(0);g[c]=1;const nb=c+P.n+(c>0?-1:1),b=g.slice();b[nb]=1;const x=g.slice();for(let r=0;r<2;r++)for(let q=c-1;q<=c+1;q++)if(q>=0&&q<P.n&&r*P.n+q!==c)x[r*P.n+q]=2;return[{st:{g}},{st:{g:b},bad:1},{st:{g:x}},...d.slice(1)]}return d},
 pent:(P,k,d)=>{if(k===0)return d.slice(0,1);if(k===2){const f=P.sol.used[0];return[0,1,2,3].map(r=>({st:{place:{},sel:f,o:{[f]:r}}})).concat(d.slice(0,1))}
   if(k===3)return[d[0],{st:{place:{},sel:P.sol.used[0],o:{}}}];return d},
 col:(P,k,d)=>k===0?d.filter((_,j)=>j<P.clues.filter(q=>q.p!==undefined).length):d,
 loop:(P,k,d)=>k===3?d.concat([d[d.length-2]]):d,
 abc:(P,k,d)=>k===0||k===3?d.slice(0,P.sol[0].length-1):d};
function demo(id,P,k){const seq=SEQ[id](P);let d=thin(seq).map(st=>({st}));const f=DEMO[id];d=f?f(P,k,d):d;
  return d.map(x=>x.st?x:{st:x}).map(x=>({...x,st:x.st.E?{E:new Set(x.st.E)}:JSON.parse(JSON.stringify(x.st))}))}
const ZG={pyr,sky,nono,star,pent,col,loop,abc};
window.ZG=ZG;
const zst=()=>(B.S.zk=B.S.zk||{});
const intro=g=>g.n+'. '+g.r.join(' ');

function zkList(){app.innerHTML=`<h1 style="font-size:clamp(30px,5vw,44px);margin-bottom:6px">Genel zeka oyunları</h1><p class="muted">BİLSEM sınavında çıkmayan ama düşünmeyi geliştiren mantık bulmacaları. Her seferinde yeni bulmaca gelir. Çözdükçe yıldız kazanırsın.</p>
  <div class="grid">${Object.entries(ZG).map(([id,g])=>`<div class="card"><div style="font-size:46px;line-height:1">${g.i}</div><div style="display:flex;gap:10px;align-items:center"><button class="spk" data-say="${esc(g.n+'. '+g.d)}" aria-label="${esc(g.n)} oyununu dinle">${SPK}</button><h3>${g.n}</h3></div><p class="small muted" style="margin:0">${g.d}</p>${zst()[id]?`<span class="small" style="color:var(--ok);font-weight:800">✓ ${zst()[id]} kez çözüldü</span>`:''}<div class="dif"><button class="btn small" data-z="${id}" data-h="0">🙂 Kolay</button><button class="btn sun small" data-z="${id}" data-h="1">🔥 Zor</button></div></div>`).join('')}</div>`;
  app.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>zkPlay(b.dataset.z,+b.dataset.h))}

function board(g,P,st,host,ro,onChange){const draw=()=>{host.innerHTML=g.view(P,st,ro);requestAnimationFrame(()=>fitBoard(host));[150,500].forEach(t=>setTimeout(()=>fitBoard(host),t));if(!ro&&g.bind){const svg=host.querySelector('svg');g.bind(P,st,svg,()=>{svg.innerHTML=g.view(P,st,ro).replace(/^<svg[^>]*>|<\/svg>$/g,'');onChange&&onChange()})}};
  if(!ro&&!g.bind)host.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(g.tap(P,st,b)){draw();onChange&&onChange()}};
  draw();return draw}
/* Tahtayı ekrana sığdır: tablette kaydırmadan bütün oyun görünsün */
function fitBoard(host){const q=host.closest('.q'),b=host.firstElementChild;if(!q||!b)return;b.style.maxWidth='';
  const sg=host.closest('.stage'),over=Math.max(q.getBoundingClientRect().bottom-innerHeight+6,sg?host.getBoundingClientRect().bottom-sg.getBoundingClientRect().bottom+8:0);if(over<=0)return;const h=b.getBoundingClientRect().height,w=b.getBoundingClientRect().width;
  if(h>over)b.style.maxWidth=Math.max(170,w*(h-over)/h)+'px'}
addEventListener('resize',()=>{const h=document.querySelector('.zq #zb');h&&fitBoard(h)});

function zkPlay(id,h){const g=ZG[id];let P=g.gen(h),st=g.init(P),won=false;setNav('zk');
  app.innerHTML=`<div class="q zq"><div class="qtop"><b>${g.i} ${esc(g.n)} · ${h?'Zor':'Kolay'}</b><div style="display:flex;gap:8px"><button class="spk" id="zs" aria-label="Kuralları dinle">${SPK}</button><button class="btn alt small" id="zx">Çık</button></div></div>
   <div class="stage"><div class="zwrap" id="zb"></div></div><p class="cap" id="zcap">${esc(g.d)}</p>
   <div class="zctl"><button class="btn alt" id="zr">🧹 Sil</button><button class="btn" id="zc" style="background:var(--ok)">✓ Kontrol et</button><button class="btn sun" id="zn">🔄 Yeni bulmaca</button><button class="btn alt" id="zh">💡 Çözüm</button></div></div>`;
  const host=app.querySelector('#zb'),cap=app.querySelector('#zcap');
  const win=()=>{if(won)return;won=true;chime(true);confetti(60);const z=zst();z[id]=(z[id]||0)+1;B.S.coins=(B.S.coins||0)+(h?3:2);save();const m=pick(['Harika, bulmacayı çözdün!','Süper! Çok güzel düşündün!','Aferin, doğru!']);cap.textContent=m+` ${h?3:2} yıldız kazandın.`;say(m+` ${h?3:2} yıldız kazandın.`)};
  const changed=()=>{if(g.full(P,st)&&!g.check(P,st))win()};
  const fresh=()=>{won=false;P=g.gen(h);st=g.init(P);board(g,P,st,host,false,changed);cap.textContent=g.d};
  board(g,P,st,host,false,changed);
  app.querySelector('#zs').onclick=()=>say(intro(g));app.querySelector('#zx').onclick=()=>go('zk');
  app.querySelector('#zr').onclick=()=>{st=g.init(P);won=false;board(g,P,st,host,false,changed)};
  app.querySelector('#zn').onclick=fresh;
  app.querySelector('#zh').onclick=()=>{won=true;st=g.solved(P);board(g,P,st,host,true);cap.textContent='İşte bir çözüm. Yeni bulmacayla tekrar dene.';say(cap.textContent)};
  app.querySelector('#zc').onclick=()=>{if(won)return;if(g.full(P,st)&&!g.check(P,st))return win();const m=g.full(P,st)?(g.check(P,st)||'Henüz olmadı. Kurallara tekrar bak.'):['nono','loop','abc'].includes(id)?'Henüz olmadı. Kurallara tekrar bak, devam et.':'Daha bitmedi. Boş yerleri tamamla.';
    chime(false);cap.textContent=m;say(m)};
  say(intro(g))}

function zlearn(){const L=B.S.zkl||{};app.innerHTML=`<h1 style="font-size:clamp(30px,5vw,44px);margin-bottom:6px">Zeka oyunlarını öğren</h1><p class="muted">Her oyunun kuralları sesli anlatılır, sonunda çözülmüş bir örnek gösterilir.</p>
  <div class="grid">${Object.entries(ZG).map(([id,g])=>`<div class="card lcard ${L[id]?'ldone':''}">${L[id]?'<span class="lok" aria-label="Ders bitti">✓</span>':''}<div style="font-size:46px;line-height:1">${g.i}</div><div style="display:flex;gap:10px;align-items:center"><button class="spk" data-say="${esc(g.n+'. '+g.d)}" aria-label="${esc(g.n)} dersini dinle">${SPK}</button><h3>${g.n}</h3></div><button class="btn ${L[id]?'alt':'sun'}" data-zl="${id}">${L[id]?'↻ Tekrar izle':'▶ Dersi izle'}</button></div>`).join('')}</div>`;
  app.querySelectorAll('[data-zl]').forEach(b=>b.onclick=()=>zLesson(b.dataset.zl))}

function zLesson(id){const tok=B.tok,g=ZG[id],P=g.gen(0);
  const steps=[...g.r.map((s,k)=>({s,ro:0,k})),{s:'İşte çözülmüş bir örnek. Kurallara uyduğuna dikkat et.',ro:1},{s:'Şimdi sıra sende! Denemek için yeşil düğmeye dokun.',end:1}];steps[0].s=g.n+'. '+steps[0].s;
  app.innerHTML=`<div class="q zq"><div class="qtop"><b>${g.i} ${esc(g.n)} · Ders</b><div class="dots ldot" id="ld">${steps.map(()=>'<i></i>').join('')}</div><button class="btn alt small" id="lx">Çık</button></div>
   <div class="stage"><div class="zwrap" id="zb"></div></div><p class="cap" id="cap"></p>
   <div class="lctl"><button class="btn alt" id="lp">⏮ Geri</button><button class="btn sun" id="lr">🔁 Tekrar</button><button class="btn" id="ln">İleri ⏭</button></div></div>`;
  const host=app.querySelector('#zb'),cap=app.querySelector('#cap'),dots=[...app.querySelectorAll('#ld i')];let i=0,seq=0;
  const show=k=>{if(tok!==B.tok)return;i=Math.max(0,Math.min(k,steps.length-1));const my=++seq,s=steps[i];
    if(s.end){host.innerHTML=`<div style="display:grid;gap:14px;justify-items:center"><div class="emo pop">🎉</div><button class="btn" id="try" style="background:var(--ok)">Şimdi sen dene</button><button class="btn alt" id="back">Başka oyun</button></div>`;host.querySelector('#try').onclick=()=>zkPlay(id,0);host.querySelector('#back').onclick=()=>go('zlearn');
      B.S.zkl={...(B.S.zkl||{}),[id]:new Date().toLocaleDateString('tr-TR')};save()}
    else if(s.k!==undefined){const fr=demo(id,P,s.k);let f=0;const tick=()=>{if(my!==seq||tok!==B.tok||!host.isConnected)return;const x=fr[f];board(g,P,x.st.E?{E:new Set(x.st.E)}:JSON.parse(JSON.stringify(x.st)),host,true);
        const b=host.firstElementChild;if(b&&x.bad)b.classList.add('zbadf');f=(f+1)%fr.length;setTimeout(tick,f===0?1600:x.bad?1400:850)};tick()}
    else board(g,P,g.solved(P),host,true);
    cap.textContent=s.s;dots.forEach((d,j)=>{d.classList.toggle('on',j===i);d.classList.toggle('done',j<i)});
    speakThen(s.s,()=>{if(my===seq&&tok===B.tok&&i<steps.length-1)setTimeout(()=>{if(my===seq&&tok===B.tok)show(i+1)},700)})};
  app.querySelector('#lp').onclick=()=>show(i-1);app.querySelector('#ln').onclick=()=>show(i+1);app.querySelector('#lr').onclick=()=>show(i);app.querySelector('#lx').onclick=()=>go('zlearn');show(0)}

window.zkList=zkList;window.zlearn=zlearn;window.zkPlay=zkPlay;
})();
