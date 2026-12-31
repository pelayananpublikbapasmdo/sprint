// Modul tambahan: kalender, template surat, tampilan, OCR, CS, penyedia AI.
const admin=()=>S&&S.peran==='admin';
const tp=()=>{try{return JSON.parse(S.atur.tampil)}catch(e){return{atas:14,kanan:20,bawah:15,kiri:24,huruf:'Arial',ukuran:11,warna:'#2F6BFF'}}};
const CONTOH=[{nama:'Surat Pengantar',judul:'SURAT PENGANTAR',isi:'Kepada Yth. {{tujuan}}\n\nBersama ini kami kirimkan {{uraian}} sebanyak {{jumlah}}, untuk {{keperluan}}.\n\nDemikian disampaikan, atas perhatiannya diucapkan terima kasih.'},
{nama:'Surat Pemberitahuan',judul:'SURAT PEMBERITAHUAN',isi:'Kepada Yth. {{tujuan}}\n\nDengan hormat, kami beritahukan bahwa {{pemberitahuan}}, pada {{hari_tanggal}} di {{tempat}}.\n\nDemikian pemberitahuan ini, atas perhatiannya diucapkan terima kasih.'},
{nama:'Surat Keputusan',judul:'KEPUTUSAN KEPALA BALAI PEMASYARAKATAN KELAS I MANADO',isi:'TENTANG {{tentang}}\n\nMenimbang : {{menimbang}}\nMengingat : {{mengingat}}\n\nMEMUTUSKAN\nMenetapkan : {{menetapkan}}\n\nKeputusan ini mulai berlaku pada tanggal ditetapkan.'}];
const daftarTpl=()=>{try{const a=JSON.parse(S.atur.templat);if(a.length)return a}catch(e){}return CONTOH};
const kunciTpl=t=>[...new Set([...t.isi.matchAll(/\{\{(\w+)\}\}/g)].map(x=>x[1]))];
let bln=iso().slice(0,7),pilih=0,isian={},obrolan=[];
const tombolOcr='<label>📷 Isi otomatis dari KTP/KK/PDF/JPG<input type="file" id="ocr" accept=".pdf,image/jpeg,image/png"></label>';
function gaya(){const el=$('#gaya')||document.head.appendChild(Object.assign(document.createElement('style'),{id:'gaya'}));if(!S)return;const t=tp();
el.textContent=`.hal{padding:${t.atas}mm ${t.kanan}mm ${t.bawah}mm ${t.kiri}mm!important;font-family:'${t.huruf}'!important;font-size:${t.ukuran}pt!important}.p{background:${t.warna}}nav .on{color:${t.warna}}.kal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.kal div{min-height:60px;border:1px solid #E2E8F0;border-radius:8px;padding:4px}.kal button{display:block;width:100%;padding:2px;font-size:11px;overflow:hidden}@media(max-width:700px){nav{overflow-x:auto}nav button{white-space:nowrap}}`}
function kalender(){const[y,m]=bln.split('-').map(Number),awal=(new Date(y,m-1,1).getDay()+6)%7;
return `<div class="k"><button data-b="bln" data-i="-1">‹</button> <b>Kalender Kerja ${new Date(y,m-1).toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</b> <button data-b="bln" data-i="1">›</button><div class="kal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(h=>`<b>${h}</b>`).join('')}${'<span></span>'.repeat(awal)}${Array.from({length:new Date(y,m,0).getDate()},(_,i)=>{const d=`${bln}-${String(i+1).padStart(2,'0')}`;return `<div>${i+1}${S.surat.filter(x=>x.tglTugas===d).map(x=>`<button data-a="edit" data-i="${x.id}">${E(x.pegawai.map(p=>p.nama).join(', '))}</button>`).join('')}</div>`}).join('')}</div></div>`}
function kertasTpl(t){F||=baru();const d=document.createElement('div');d.innerHTML=surat();const v=k=>E(isian[k]||'....');
return `<div class="hal">${d.querySelector('.hal').firstElementChild.outerHTML}<p class="c">${E(t.judul)}<br>Nomor : ${v('nomor')}</p><div style="white-space:pre-wrap;text-align:justify">${E(t.isi).replace(/\{\{(\w+)\}\}/g,(_,k)=>v(k))}</div><table style="margin-top:8mm"><tr><td style="width:55%;padding-top:22mm">\${ttd_pengirim}</td><td>Manado, ${tgl(iso())}<br>${v('jabatan_pejabat')},<br><br><br><br>${v('nama_pejabat')}</td></tr></table></div>`}
function halTpl(){const a=daftarTpl(),t=a[pilih]||a[0];return `<div class="g"><div class="k no"><select id="pilih">${a.map((x,i)=>`<option value="${i}" ${i===pilih?'selected':''}>${E(x.nama)}</option>`).join('')}</select>${tombolOcr}${['nomor',...kunciTpl(t),'jabatan_pejabat','nama_pejabat'].map(k=>`<label>${k.replace(/_/g,' ')}<textarea rows="1" data-t="${k}">${E(isian[k]||'')}</textarea></label>`).join('')}<button class="p" data-a="cetak">Cetak / PDF</button>
${admin()?`<hr><label>Unggah contoh surat untuk dijadikan template<input type="file" id="contoh" accept=".pdf,image/jpeg,image/png"></label><label>Nama<input id="tn" value="${E(t.nama)}"></label><label>Judul<input id="tj" value="${E(t.judul)}"></label><label>Isi (bagian berubah ditulis {{isian}})<textarea id="ti" rows="8">${E(t.isi)}</textarea></label><button data-b="tplSimpan">Simpan</button> <button data-b="tplBaru">Simpan sebagai baru</button> <button class="x" data-b="tplHapus">Hapus</button>`:''}</div><div id="kertas">${kertasTpl(t)}</div></div>`}
const halCs=()=>`<div class="k"><h3>CS SPRINT</h3>${obrolan.map(m=>`<p style="white-space:pre-wrap"><b>${m.p?'Anda':'CS'}:</b> ${E(m.t)}</p>`).join('')}<input id="tanya" maxlength="500" placeholder="Tanyakan cara memakai aplikasi"><button class="p" data-b="tanya">Kirim</button>${admin()?`<hr><label>Pengetahuan tambahan<textarea id="tahu" rows="6">${E(S.atur.tahu||'')}</textarea></label><button data-b="tahu">Simpan Pengetahuan</button>`:''}</div>`;
function halTampil(){const t=tp();F||=baru();return `<div class="g"><div class="k">${[['atas','Margin atas (mm)'],['kanan','Margin kanan (mm)'],['bawah','Margin bawah (mm)'],['kiri','Margin kiri (mm)'],['ukuran','Ukuran huruf (pt)']].map(([k,l])=>`<label>${l}<input type="number" data-m="${k}" value="${t[k]}"></label>`).join('')}<label>Huruf surat<select data-m="huruf">${['Arial','Times New Roman','Bookman Old Style'].map(h=>`<option ${h===t.huruf?'selected':''}>${h}</option>`).join('')}</select></label><label>Warna utama<input type="color" data-m="warna" value="${t.warna}"></label><button class="p" data-b="tampil">Simpan Tampilan</button></div><div id="kertas">${surat()}</div></div>`}
const renderDasar=render;
render=function(){renderDasar();gaya();if(!S)return;
const nav=$('nav'),keluar=nav.querySelector('[data-i="keluar"]'),m=$('main');
[['tpl','Template Surat'],['cs','CS'],...(admin()?[['tampil','Tampilan'],['ai','Penyedia AI']]:[])].forEach(([k,l])=>{const b=document.createElement('button');b.dataset.a='nav';b.dataset.i=k;b.textContent=l;if(hal===k)b.className='on';nav.insertBefore(b,keluar)});
if(hal==='dash')m.insertAdjacentHTML('beforeend',kalender());
if(hal==='edit')$('.g>.k').insertAdjacentHTML('afterbegin',tombolOcr);
if(hal==='tpl')m.innerHTML=halTpl();
if(hal==='cs')m.innerHTML=halCs();
if(hal==='tampil'&&admin())m.innerHTML=halTampil();
if(hal==='ai'&&admin()){m.innerHTML='<div class="k" id="panelAi"></div>';AiSetup.pasang($('#panelAi'),{api:(a,d)=>api(a,d).catch(x=>({success:false,message:x.message}))})}};
const simpanFitur=async(kunci,nilai)=>{S.atur=await api('simpanFitur',{kunci,nilai});simpanSesi();alert('Tersimpan.')};
addEventListener('click',async e=>{const b=e.target.closest('[data-b]');if(!b)return;const a=b.dataset.b;b.disabled=true;
try{
if(a==='bln'){const[y,m]=bln.split('-').map(Number);bln=new Date(y,m-1+Number(b.dataset.i),1).toLocaleDateString('sv').slice(0,7)}
if(a==='tanya'){const q=$('#tanya').value.trim();if(q){obrolan.push({p:1,t:q});render();obrolan.push({t:await api('cs',{obrolan:obrolan.slice(-6)})})}}
if(a==='tahu')await simpanFitur('tahu',$('#tahu').value);
if(a==='tampil')await simpanFitur('tampil',JSON.stringify(tp()));
if(a.startsWith('tpl')){const d=[...daftarTpl()],t={nama:$('#tn').value,judul:$('#tj').value,isi:$('#ti').value};
if(a==='tplHapus'){if(!confirm('Hapus template ini?'))return render();d.splice(pilih,1);pilih=0}else if(a==='tplBaru'){d.push(t);pilih=d.length-1}else d[pilih]=t;
await simpanFitur('templat',JSON.stringify(d))}
}catch(x){alert(x.message)}render()});
addEventListener('input',e=>{const{t:k,m}=e.target.dataset;
if(k){isian[k]=e.target.value;$('#kertas').innerHTML=kertasTpl(daftarTpl()[pilih])}
if(m){S.atur.tampil=JSON.stringify({...tp(),[m]:e.target.value});gaya()}});
addEventListener('change',async e=>{const t=e.target;
if(t.id==='pilih'){pilih=+t.value;isian={};return render()}
if((t.id!=='ocr'&&t.id!=='contoh')||!t.files[0])return;
const f=t.files[0];
if(f.size>4e6||!confirm('Berkas berisi data pribadi akan dikirim ke penyedia AI pihak ketiga. Lanjutkan?')){if(f.size>4e6)alert('Maksimal 4 MB.');t.value='';return}
t.disabled=true;
try{const d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok({b64:r.result.split(',')[1],mime:f.type});r.onerror=no;r.readAsDataURL(f)});
if(t.id==='contoh'){const r=await api('draf',d);$('#tn').value=r.nama||'';$('#tj').value=r.judul||'';$('#ti').value=r.isi||'';alert('Periksa draf, lalu Simpan sebagai baru.')}
else{const tpl=hal==='tpl',r=await api('ocr',{...d,kunci:tpl?kunciTpl(daftarTpl()[pilih]):['nama','nip','pangkat','jabatan','dasar','perihal','tempat']});
if(tpl)Object.assign(isian,r);else{if(r.nama){let p=F.pegawai.find(x=>!x.nama);if(!p)F.pegawai.push(p=orang());['nama','nip','pangkat','jabatan'].forEach(k=>p[k]=String(r[k]||''))}
['perihal','tempat'].forEach(k=>{if(r[k])F[k]=String(r[k])});if(r.dasar)F.dasar+='\n'+r.dasar}
render();alert('Periksa kembali hasil bacaan AI.')}
}catch(x){alert(x.message)}t.disabled=false;t.value=''});
render();
