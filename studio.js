// Halaman Studio di atas mesin DocGen (docgen.js).
const muatSkrip=(u,g)=>window[g]?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(Error('Pustaka gagal dimuat.'))};document.head.append(s)});
window.SW={lib:async()=>{await muatSkrip('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','jspdf');return window.jspdf},
qrDataUrl:async v=>{await muatSkrip('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js','qrcode');const q=qrcode(0,'M');q.addData(v);q.make();return q.createDataURL(8,2)}};
let sd={jenis:'SERTIFIKAT',acara:'',data:'',dari:1,sampai:50,pilih:0,tpl:null,png:''},seret=null,gambarSibuk=false;
const latar={},salinan=x=>JSON.parse(JSON.stringify(x));
const konfStudio=()=>{try{return JSON.parse(S.atur.studio)}catch(e){return{}}};
const kunciProgres=()=>`sprint-studio-${sd.jenis}-${sd.acara}`,progres=()=>Number(localStorage.getItem(kunciProgres()))||0;
async function siapStudio(){const j=sd.jenis,c=konfStudio()[j]||{};if(c.file&&!latar[c.file])latar[c.file]=await api('studioLatar',{jenis:j});
sd.tpl={Jenis:j,LebarMM:DocGen.UK[j][0],TinggiMM:DocGen.UK[j][1],bgUrl:latar[c.file]||'',fields:salinan(c.fields||DocGen.BAWAAN[j])};sd.pilih=0;sd.png=''}
const barisData=()=>sd.data.split('\n').filter(x=>x.trim()).map((l,i)=>{const[nama='',jabatan='',no='']=l.split(';').map(x=>x.trim()),nomor=no||String(i+1);return{nama,jabatan,nomor,sub:jabatan,kode:nomor,qr:`${nama} | ${nomor} | ${sd.acara}`,acara:sd.acara,institusi:'Balai Pemasyarakatan Kelas I Manado',singkat:'BAPAS MANADO',hari_tanggal:tgl(iso())}});
const pratinjau=async()=>{const c=$('#kanvas');if(c&&sd.tpl)await DocGen.gambar(sd.tpl,barisData()[0]||{nama:'Nama Contoh',jabatan:'Jabatan',nomor:'1',qr:'contoh',acara:sd.acara},{canvas:c,pxPerMm:4})};
const opsi=(a,v)=>a.map(([k,l])=>`<option value="${E(k)}" ${k===v?'selected':''}>${E(l)}</option>`).join('');
function halStudio(){const f=sd.tpl.fields[sd.pilih]||{};
return `<div class="g"><div class="k"><label>Jenis<select id="sj">${opsi(['SERTIFIKAT','IDCARD','LABEL','UNDANGAN'].map(j=>[j,j]),sd.jenis)}</select></label><label>Nama acara<input data-s="acara" value="${E(sd.acara)}"></label><label>Data, satu orang per baris (nama;jabatan;nomor)<textarea rows="6" data-s="data">${E(sd.data)}</textarea></label><button data-c="ambil">Ambil pegawai dari surat</button>
<label>Dari no.<input type="number" min="1" data-s="dari" value="${sd.dari}"></label><label>Sampai no.<input type="number" min="1" data-s="sampai" value="${sd.sampai}"></label><p>${barisData().length} data. Terakhir dibuat sampai no. ${progres()}.</p><button class="p" data-c="buat">Generate PDF</button> <button data-c="lanjut">Lanjutkan 50 berikutnya</button>
${admin()?`<hr><label>Desain PNG/JPG dari Canva atau Corel<input type="file" id="png" accept="image/png,image/jpeg"></label><label>Kolom terpilih<select id="kol">${opsi(sd.tpl.fields.map((x,i)=>[i,x.key==='static'?x.text:x.key]),sd.pilih)}</select></label>${['x','y','w','h','size'].map(k=>`<label>${k} (%)<input type="number" step="0.5" data-p="${k}" value="${Number(f[k])||0}"></label>`).join('')}${f.key==='static'?`<label>Teks<input data-p="text" value="${E(f.text)}"></label>`:''}<label>Warna<input type="color" data-p="color" value="${E(f.color||'#1F1F1F')}"></label><label>Tambah kolom<select id="tambahKolom">${opsi([['','Pilih...'],['static','Teks bebas'],...DocGen.KUNCI[sd.jenis]],'')}</select></label><button class="x" data-c="hapusKolom">Hapus kolom</button> <button data-c="bawaan">Tata letak bawaan</button> <button class="p" data-c="simpanDesain">Simpan desain</button>`:''}</div><div class="k"><canvas id="kanvas" style="max-width:100%;max-height:80vh;touch-action:none"></canvas></div></div>`}
const renderFitur=render;
render=function(){renderFitur();if(!S)return;const nav=$('nav'),b=document.createElement('button');b.dataset.a='nav';b.dataset.i='studio';b.textContent='Studio';if(hal==='studio')b.className='on';nav.insertBefore(b,nav.querySelector('[data-i="keluar"]'));
if(hal!=='studio')return;const m=$('main');if(!sd.tpl){m.innerHTML='<div class="k">Memuat desain...</div>';siapStudio().then(()=>render()).catch(x=>m.textContent=x.message);return}m.innerHTML=halStudio();pratinjau()};
addEventListener('click',async e=>{const b=e.target.closest('[data-c]');if(!b)return;const a=b.dataset.c;b.disabled=true;
try{
if(a==='ambil')sd.data=[...new Map(S.surat.flatMap(x=>x.pegawai).map(p=>[p.nip||p.nama,p])).values()].map(p=>`${p.nama};${p.jabatan}`).join('\n');
if(a==='buat'||a==='lanjut'){const semua=barisData(),dari=a==='lanjut'?progres()+1:Math.max(1,sd.dari),sampai=Math.min(semua.length,a==='lanjut'?dari+49:sd.sampai),isi=semua.slice(dari-1,sampai);
if(!isi.length)throw Error('Tidak ada data pada rentang itu.');
const h=await DocGen.pdf(sd.tpl,isi,{garisPotong:true},(n,t)=>b.textContent=`${n}/${t}`);(h.save?h:h.doc).save(`${sd.jenis}-${dari}-${sampai}.pdf`);
localStorage.setItem(kunciProgres(),sampai);sd.dari=sampai+1;sd.sampai=sampai+50}
if(a==='hapusKolom'){sd.tpl.fields.splice(sd.pilih,1);sd.pilih=0}
if(a==='bawaan')sd.tpl.fields=salinan(DocGen.BAWAAN[sd.jenis]);
if(a==='simpanDesain'){S.atur=await api('studioSimpan',{jenis:sd.jenis,fields:sd.tpl.fields,png:sd.png});simpanSesi();const c=konfStudio()[sd.jenis];if(sd.png&&c)latar[c.file]=sd.png;sd.png='';alert('Desain tersimpan.')}
}catch(x){alert(x.message)}render()});
addEventListener('input',e=>{const{s,p}=e.target.dataset,v=e.target.value;
if(s){sd[s]=s==='dari'||s==='sampai'?Number(v):v;if(s==='data'||s==='acara')pratinjau()}
if(p&&sd.tpl.fields[sd.pilih]){sd.tpl.fields[sd.pilih][p]=p==='color'||p==='text'?v:Number(v);pratinjau()}});
addEventListener('change',e=>{const t=e.target;
if(t.id==='sj'){sd.jenis=t.value;sd.tpl=null;sd.dari=1;sd.sampai=50;render()}
if(t.id==='kol'){sd.pilih=Number(t.value);render()}
if(t.id==='tambahKolom'&&t.value){const k=t.value,sh=k==='qr'?'qr':k==='foto'?'photo':'';sd.pilih=sd.tpl.fields.push({key:k,x:20,y:40,w:sh?20:60,h:sh?20:8,size:4,color:'#1F1F1F',align:'center',font:'sans',...(sh&&{shape:sh}),...(k==='static'&&{text:'Teks baru'})})-1;render()}
if(t.id==='png'&&t.files[0]){if(t.files[0].size>3e6)return alert('Maksimal 3 MB.');const r=new FileReader();r.onload=()=>{sd.png=sd.tpl.bgUrl=r.result;pratinjau()};r.readAsDataURL(t.files[0])}});
const titik=e=>{const r=$('#kanvas').getBoundingClientRect();return[(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100]};
addEventListener('pointerdown',e=>{if(e.target.id!=='kanvas'||!admin())return;const[x,y]=titik(e);sd.tpl.fields.forEach((f,i)=>{if(x>=f.x&&x<=f.x+f.w&&y>=f.y&&y<=f.y+f.h)seret={i,dx:x-f.x,dy:y-f.y}});if(seret)sd.pilih=seret.i});
addEventListener('pointermove',e=>{if(!seret||gambarSibuk)return;const[x,y]=titik(e),f=sd.tpl.fields[seret.i];f.x=Math.round((x-seret.dx)*2)/2;f.y=Math.round((y-seret.dy)*2)/2;gambarSibuk=true;pratinjau().finally(()=>gambarSibuk=false)});
addEventListener('pointerup',()=>{if(seret){seret=null;render()}});
