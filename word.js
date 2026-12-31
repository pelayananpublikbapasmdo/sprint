// Ekspor .docx. Pustaka docx dimuat hanya saat tombol dipakai.
async function unduhWord(){
if(!window.docx)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js';s.onload=ok;s.onerror=()=>{s.remove();no(Error('Pustaka Word gagal dimuat.'))};document.head.append(s)});
const D=docx,mm=v=>Math.round(v*56.7),tengah=D.AlignmentType.CENTER,rata=D.AlignmentType.JUSTIFIED,nol={style:'nil'};
const P=(t,alignment,x)=>new D.Paragraph({alignment,children:String(t).split('\n').map((text,i)=>new D.TextRun({text,break:i?1:0})),...x});
const G=c=>new D.Paragraph({children:c});
const sel=(isi,w,o)=>new D.TableCell({width:{size:mm(w),type:'dxa'},...o,children:[].concat(isi).map(x=>typeof x==='string'?P(x):x)});
const tabel=(lebar,rows,garis)=>new D.Table({columnWidths:lebar.map(mm),...(garis?{}:{borders:{top:nol,bottom:nol,left:nol,right:nol,insideHorizontal:nol,insideVertical:nol}}),rows:rows.map(children=>new D.TableRow({children}))});
const img=async(src,w)=>{const b=await(await fetch(src)).blob(),m=await createImageBitmap(b);return new D.ImageRun({data:await b.arrayBuffer(),transformation:{width:w,height:Math.round(w*m.height/m.width)}})};
const KOP=[['KEMENTERIAN IMIGRASI DAN PEMASYARAKATAN REPUBLIK INDONESIA',21],['DIREKTORAT JENDERAL PEMASYARAKATAN',21],['KANTOR WILAYAH SULAWESI UTARA',21],['BALAI PEMASYARAKATAN KELAS I MANADO',24,true],['Jalan Pomorow Nomor 106 Kota Manado, Sulawesi Utara',18],['Laman : bapasmanado.kemenkumham.go.id, Pos-el : bps.manado@kemenkumham.go.id',18]];
const kop=S.atur.kop?[G([await img(S.atur.kop,645)])]:[tabel([30,141],[[sel(G([await img('logo.png',100)]),30),sel(new D.Paragraph({alignment:tengah,children:KOP.map(([text,size,bold],i)=>new D.TextRun({text,size,bold,break:i?1:0}))}),141)]]),P('',undefined,{border:{bottom:{style:'single',size:18,color:'000000',space:1}}})];
const w=[30,5,7,30,99];
const baris=(label,isi,no)=>[sel(label,30),sel(label?':':'',5),...(no?[sel(no,7),sel(P(isi,rata),129,{columnSpan:2})]:[sel(P(isi,rata),136,{columnSpan:3})])];
const atas=[baris('Menimbang',F.timbang),...F.dasar.split('\n').filter(x=>x.trim()).map((x,i)=>baris(i?'':'Dasar',x,i+1+'.'))];
const peg=F.pegawai.flatMap((p,i)=>[['Nama',p.nama],['NIP',p.nip],['Pangkat/Gol.',p.pangkat],['J a b a t a n',p.jabatan]].map(([a,b],j)=>[sel(i+j?'':'Kepada',30),sel(i+j?'':':',5),sel(F.pegawai.length>1&&!j?i+1+'.':'',7),sel(a,30),sel(': '+b,99)]));
const ttd=tabel([94,77],[[sel(P('\n\n\n\n\n${ttd_pengirim}',tengah),94),sel([P(`${F.kota}, ${tgl(F.tgl)}\n${F.ttdJab},`),G([...(S.atur.stempel?[await img(S.atur.stempel,90)]:[]),await img('tte.png',190)]),F.ttdNama],77)]]);
const W=[10,35,30,40,30,26],h=(t,i,o)=>sel(t,W[i],o);
const hadir=tabel(W,[[h('No.',0,{rowSpan:2}),h('Pelaksana SPD',1,{rowSpan:2}),h('Hari/Tanggal',2,{rowSpan:2}),sel('Pejabat/Petugas yang mengesahkan',96,{columnSpan:3})],[h('Nama',3),h('Jabatan',4),h('Tanda Tangan',5)],...F.pegawai.map((p,i)=>[h(i+1+'.',0),h(p.nama,1),h(`${hari(F.tglTugas)}/\n${tgl(F.tglTugas)}`,2),h(`Nama : ${F.ttdNama}\nNIP : ${F.ttdNip}\n\n`,3),h(F.ttdJab,4),h('',5)])],true);
<<<<<<< HEAD
const doc=new D.Document({styles:{default:{document:{run:{font:tp().huruf,size:tp().ukuran*2}}}},sections:[{properties:{page:{size:{width:mm(215),height:mm(330)},margin:{top:mm(tp().atas),right:mm(tp().kanan),bottom:mm(tp().bawah),left:mm(tp().kiri)}}},
=======
const doc=new D.Document({styles:{default:{document:{run:{font:'Arial',size:22}}}},sections:[{properties:{page:{size:{width:mm(215),height:mm(330)},margin:{top:mm(14),right:mm(20),bottom:mm(15),left:mm(24)}}},
>>>>>>> 02e209c9e62944cf8b58aa5afb71bdb4690379bb
children:[...kop,P('\nSURAT TUGAS\nNomor : '+F.nomor+'\n',tengah),P('KEPALA BALAI PEMASYARAKATAN KELAS I MANADO\n',tengah),tabel(w,atas),P('\nMENUGASKAN :\n',tengah),tabel(w,peg),P(''),tabel(w,untuk().map((x,i)=>baris(i?'':'Untuk',x,i+1+'.'))),P(''),ttd,P('Form Bukti Kehadiran Pelaksanaan Perjalanan Dinas Jabatan',tengah,{pageBreakBefore:true}),hadir,P('')]}]});
const a=document.createElement('a');a.href=URL.createObjectURL(await D.Packer.toBlob(doc));a.download='SuratTugas-'+F.nomor.replace(/[^\w.-]/g,'_')+'.docx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e4);
}
