{
  const $=i=>document.getElementById(i);
  document.title=SITUS.nama;$('tahun').textContent=new Date().getFullYear();
  document.querySelectorAll('[data-name]').forEach(e=>e.textContent=SITUS.nama);
  $('nomor').textContent=SITUS.wa?'WhatsApp: +'+SITUS.wa:'';$('nomor').hidden=!SITUS.wa;
  const teks=()=>['Halo '+SITUS.nama+($('nama').value.trim()?', saya '+$('nama').value.trim():'')+'.','Layanan: '+$('layananPilih').value,$('deadline').value.trim()&&'Deadline: '+$('deadline').value.trim(),$('pesan').value.trim()&&'Kebutuhan: '+$('pesan').value.trim()].filter(Boolean).join('\n');
  const isi=()=>{$('wa').href='https://wa.me/'+SITUS.wa+'?text='+encodeURIComponent(teks())};
  $('f').addEventListener('input',isi);$('f').addEventListener('change',isi);$('f').addEventListener('submit',e=>e.preventDefault());isi();
  document.querySelectorAll('[data-s]').forEach(a=>a.addEventListener('click',()=>{$('layananPilih').value=a.dataset.s;$('layananPilih').dispatchEvent(new Event('input',{bubbles:true}))}));
  $('salin').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(teks());$('info').textContent='Pesan tersalin.'}catch{$('info').textContent='Browser menolak menyalin. Gunakan tombol WhatsApp.'}});
}

/* Portofolio, isinya dari js/portofolio.js */
{
  const buat=(tag,kelas,teks)=>{const e=document.createElement(tag);if(kelas)e.className=kelas;if(teks)e.textContent=teks;return e};
  document.getElementById('karya').append(...KARYA.map(k=>{
    const a=buat('article',k.lebar?'lebar':''),sampul=buat('div','sampul'),ket=buat('div','ket');
    const nama=()=>sampul.replaceChildren(buat('span','',k.nama));
    sampul.setAttribute('aria-hidden','true');
    if(k.gambar){const g=buat('img');g.alt='';g.width=1280;g.height=800;g.loading='lazy';g.onerror=nama;g.src='img/portofolio/'+k.gambar;sampul.append(g)}else nama();
    ket.append(buat('h3','',k.nama),buat('span','jenis',k.jenis),buat('p','',k.isi));
    if(k.alat){const t=buat('p','alat');t.append(buat('b','','Teknologi: '),k.alat);ket.append(t)}
    if(k.alur){const d=buat('details'),o=buat('ol');o.append(...k.alur.map(x=>buat('li','',x)));d.append(buat('summary','','Cara kerjanya'),o);ket.append(d)}
    if(k.link){const l=buat('a','',k.tombol||'Buka');l.href=k.link;l.target='_blank';l.rel='noopener';ket.append(l)}
    a.append(sampul,ket);return a}));
  const wadah=document.getElementById('akademik');
  wadah.append(...AKADEMIK.map(t=>{
    const a=buat('article'),g=buat('img'),kampus=buat('p','',t.fakultas);
    g.alt='Halaman judul '+t.jenis.toLowerCase()+' '+t.prodi+', nama dan NIM disamarkan';g.loading='lazy';g.src='img/portofolio/skripsi/'+t.gambar;
    kampus.append(buat('br'),t.kampus);
    a.append(g,buat('h4','',t.prodi),buat('span','jenis',t.jenis),kampus);return a}));
  {
    const l=buat('a','','Tanya soal skripsi');l.href='#kontak';
    l.addEventListener('click',()=>{const p=document.getElementById('layananPilih');p.value='Pendampingan skripsi dan tugas';p.dispatchEvent(new Event('input',{bubbles:true}))});
    const ajak=buat('div','ajak');ajak.append(buat('h4','','Jurusanmu belum ada di sini?'),buat('p','','Ceritakan topik dan tenggatnya, lalu kita bahas apa yang bisa dibantu.'),l);wadah.append(ajak);
  }
}
