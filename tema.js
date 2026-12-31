// Tema dashboard, geser kop/stempel, dan menu keamanan. Membungkus render(), pondasi tetap.
document.head.insertAdjacentHTML('beforeend',`<style>body{font-family:Inter,'Segoe UI',system-ui}.k{border:1px solid #EEF1F7;border-radius:14px}#login{padding:28px;text-align:center;box-shadow:0 12px 40px #2F6BFF22}
nav svg{width:19px;height:19px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7}nav button{display:flex;gap:12px;align-items:center;border-radius:10px}
@media screen and (min-width:701px){nav{width:220px;padding:20px 14px;overflow-y:auto}main{margin-left:220px}nav b{display:flex;gap:10px;align-items:center;font-size:18px;padding:0 8px 14px}nav b:before{content:'S';width:30px;height:30px;border-radius:8px;background:#2F6BFF;color:#fff;display:grid;place-items:center}}
@media(max-width:700px){nav button{flex-direction:column;gap:2px;font-size:10px}}
.top{display:flex;gap:12px;align-items:center;margin-bottom:16px}.top input{max-width:380px;margin:0}.av{margin-left:auto;display:flex;gap:10px;align-items:center}.av i{width:38px;height:38px;border-radius:50%;background:#2F6BFF;color:#fff;display:grid;place-items:center;font-style:normal}
.stat,.d3{display:grid;gap:12px;grid-template-columns:repeat(4,1fr)}.d3{grid-template-columns:repeat(3,1fr)}.stat .k{display:flex;gap:14px;align-items:center}.stat i{width:50px;height:50px;border-radius:50%;flex:none}.stat b{display:block;font-size:26px}
.donat{width:140px;height:140px;border-radius:50%;margin:10px auto;display:grid;place-items:center}.donat span{width:100px;height:100px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:26px;font-weight:700}
.bar{display:flex;align-items:flex-end;gap:8px;height:150px}.bar div{flex:1;text-align:center;font-size:11px}.bar i{display:block;background:#2F6BFF;border-radius:6px 6px 0 0}
@media(max-width:1000px){.stat{grid-template-columns:1fr 1fr}.d3{grid-template-columns:1fr}}
.h2t{width:164.5mm!important;margin:0 auto;table-layout:fixed;border-collapse:collapse}.h2t th,.h2t td{border:1px solid #000;padding:0 1.5mm;text-align:center!important;vertical-align:middle!important}.h2t th{background:#BDD7EE;-webkit-print-color-adjust:exact;print-color-adjust:exact}.h2t td{height:38mm}.h2t td:last-child{text-align:left!important;vertical-align:bottom!important}</style>`);
const IKON={dash:'M3 11l9-8 9 8v9H3z',edit:'M6 3h9l4 4v14H6zM14 3v5h5',list:'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18',tpl:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',studio:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',cs:'M4 5h16v11H9l-5 4z',tampil:'M4 7h16M4 17h16M9 4v6M15 14v6',ai:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z',atur:'M12 8a4 4 0 100 8 4 4 0 000-8M12 2v3M12 19v3M2 12h3M19 12h3',aman:'M6 11h12v10H6zM9 11V7a3 3 0 016 0v4',keluar:'M10 4H5v16h5M14 8l4 4-4 4M9 12h9'};
let aman=null,tarik=null;
const suratDasar=surat;
surat=function(){const d=document.createElement('div');d.innerHTML=suratDasar();const t=tp(),teks=d.querySelector('.kop>div');
if(teks){if(t.kopTeks)teks.innerText=t.kopTeks;if(t.teksS)teks.style.fontSize=t.teksS+'%'}
const pasang=(el,g)=>{if(!el)return;el.dataset.geser=g;el.style.transform=`translate(${Number(t[g+'X'])||0}mm,${Number(t[g+'Y'])||0}mm)`;if(Number(t[g+'W']))el.style.width=Number(t[g+'W'])+'mm'};
pasang(d.querySelector('.kop>img'),'logo');pasang(teks||d.querySelector('.hal>img'),'teks');pasang([...d.querySelectorAll('img')].find(i=>S.atur.stempel&&i.getAttribute('src')===S.atur.stempel),'cap');return d.innerHTML};
function dasbor(){const s=S.surat,kini=iso(),datang=s.filter(x=>x.tglTugas>kini),hariIni=s.filter(x=>x.tglTugas===kini),lalu=s.filter(x=>x.tglTugas<kini),a=datang.length/(s.length||1)*100,b=a+hariIni.length/(s.length||1)*100;
const tujuh=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const k=d.toLocaleDateString('sv');return[d.toLocaleDateString('id-ID',{weekday:'short'}),s.filter(x=>x.tglTugas===k).length]}),maks=Math.max(1,...tujuh.map(x=>x[1]));
return `<h2>Selamat datang, ${admin()?'Admin':'Operator'}! 👋</h2><div class="stat">${[['Surat bulan ini',s.filter(x=>x.tgl.startsWith(kini.slice(0,7))).length,'#2F6BFF'],['Total surat',s.length,'#22C55E'],['Akan dilaksanakan',datang.length,'#F59E0B'],['Pegawai ditugaskan',new Set(s.flatMap(x=>x.pegawai.map(p=>p.nip))).size,'#8B5CF6']].map(([l,v,w])=>`<div class="k"><i style="background:${w}"></i><div>${l}<b>${v}</b></div></div>`).join('')}</div>
<div class="d3"><div class="k"><b>Status Tugas</b><div class="donat" style="background:${s.length?`conic-gradient(#F59E0B 0 ${a}%,#2F6BFF 0 ${b}%,#22C55E 0)`:'#E2E8F0'}"><span>${s.length}</span></div>🟠 Akan datang ${datang.length} · 🔵 Hari ini ${hariIni.length} · 🟢 Selesai ${lalu.length}</div>
<div class="k"><b>Pelaksanaan 7 Hari Terakhir</b><div class="bar">${tujuh.map(([h,n])=>`<div>${n}<i style="height:${n/maks*100}px"></i>${h}</div>`).join('')}</div></div>
<div class="k"><b>Jadwal Terdekat</b>${[...hariIni,...datang].sort((x,y)=>x.tglTugas.localeCompare(y.tglTugas)).slice(0,4).map(x=>`<p><button data-a="edit" data-i="${x.id}">${E(x.pegawai.map(p=>p.nama).join(', '))}</button><br><small>${tgl(x.tglTugas)}</small></p>`).join('')||'<p>Tidak ada jadwal.</p>'}</div></div>${kalender()}`}
const halAman=()=>`<div class="k"><h3>Ganti Kata Sandi</h3>${admin()?'<label>Akun<select id="sTarget"><option value="admin">Admin</option><option value="operator">Operator</option></select></label>':''}<label>Sandi Anda saat ini<input type="password" id="sLama" autocomplete="current-password"></label><label>Sandi baru (minimal 10, huruf dan angka)<input type="password" id="sBaru" autocomplete="new-password"></label><button class="p" data-z="sandi">Ganti Sandi</button></div>${admin()&&aman?`<div class="k"><h3>Keamanan Login</h3>${[['jam','Lama sesi (jam)'],['maks','Maksimal salah sandi'],['menit','Lama terkunci (menit)']].map(([k,l])=>`<label>${l}<input type="number" id="a_${k}" value="${Number(aman[k])}"></label>`).join('')}<button class="p" data-z="simpan">Simpan</button> <button class="x" data-z="putus">Keluarkan semua sesi</button></div>`:''}`;
const keluarAkun=()=>{S=null;aman=null;hal='dash';sessionStorage.clear();render()};
const renderStudio=render;
render=function(){renderStudio();if(!S)return;const nav=$('nav'),m=$('main'),b=document.createElement('button');b.dataset.a='nav';b.dataset.i='aman';b.textContent='Keamanan';if(hal==='aman')b.className='on';nav.insertBefore(b,nav.querySelector('[data-i="keluar"]'));
nav.querySelectorAll('button').forEach(x=>x.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 24 24"><path d="${IKON[x.dataset.i]||IKON.edit}"/></svg>`));
if(hal==='dash')m.innerHTML=dasbor();
if(hal==='aman'){m.innerHTML=halAman();if(admin()&&!aman)api('amanBaca').then(r=>{aman=r;if(hal==='aman')render()}).catch(x=>alert(x.message))}
if(hal==='tampil'&&admin()){const t=tp();m.querySelector('[data-b="tampil"]').insertAdjacentHTML('beforebegin',`<label>Teks kop (kosongkan untuk bawaan)<textarea rows="6" data-m="kopTeks">${E(t.kopTeks||'')}</textarea></label>${[['logoW','Lebar logo (mm)',27],['teksS','Skala teks/gambar kop (%)',100],['capW','Lebar stempel (mm)',28]].map(([k,l,v])=>`<label>${l}<input type="number" data-m="${k}" value="${Number(t[k])||v}"></label>`).join('')}<p>Seret logo, teks kop, atau stempel pada pratinjau. Unggah stempel di menu Pengaturan.</p><button data-z="posisi">Kembalikan posisi awal</button>`)}
m.insertAdjacentHTML('afterbegin',`<div class="top no"><input id="cariTop" placeholder="Cari surat, nama, perihal... lalu Enter"><div class="av"><i>${admin()?'A':'O'}</i><div><b>${admin()?'Admin':'Operator'}</b><br><small>Bapas Manado</small></div></div></div>`)};
addEventListener('keydown',e=>{if(e.target.id==='cariTop'&&e.key==='Enter'){cari=e.target.value.toLowerCase();hal='list';render()}});
addEventListener('input',e=>{if(e.target.dataset.m)$('#kertas').innerHTML=surat()});
addEventListener('pointerdown',e=>{const el=e.target.closest('[data-geser]');if(!el||hal!=='tampil'||!admin())return;e.preventDefault();const g=el.dataset.geser,t=tp();el.setPointerCapture(e.pointerId);el.style.touchAction='none';
tarik={el,g,x:e.clientX,y:e.clientY,ax:Number(t[g+'X'])||0,ay:Number(t[g+'Y'])||0,skala:el.closest('.hal').getBoundingClientRect().width/215}});
addEventListener('pointermove',e=>{if(!tarik)return;const{el,g,x,y,ax,ay,skala}=tarik,nx=Math.round(ax+(e.clientX-x)/skala),ny=Math.round(ay+(e.clientY-y)/skala);el.style.transform=`translate(${nx}mm,${ny}mm)`;S.atur.tampil=JSON.stringify({...tp(),[g+'X']:nx,[g+'Y']:ny})});
addEventListener('pointerup',()=>tarik=null);
addEventListener('click',async e=>{const b=e.target.closest('[data-z]');if(!b)return;const a=b.dataset.z;
if(a==='posisi'){const t=tp();['logo','teks','cap'].forEach(g=>{delete t[g+'X'];delete t[g+'Y']});S.atur.tampil=JSON.stringify(t);return render()}
b.disabled=true;try{
if(a==='sandi'){await api('gantiSandi',{target:$('#sTarget')?.value,lama:$('#sLama').value,baru:$('#sBaru').value});alert('Sandi diganti. Silakan masuk lagi.');return keluarAkun()}
if(a==='simpan'){aman=await api('amanSimpan',{jam:$('#a_jam').value,maks:$('#a_maks').value,menit:$('#a_menit').value});alert('Tersimpan.')}
if(a==='putus'&&confirm('Keluarkan semua pengguna, termasuk Anda?')){await api('keluarSemua');return keluarAkun()}
}catch(x){alert(x.message)}b.disabled=false});
render();
