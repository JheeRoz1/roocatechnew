/* Animasi pembuka: diputar setiap halaman dibuka atau direfresh.
   Gerakannya ada di css/style.css, bagian "Animasi pembuka". */
{
  const intro=document.getElementById('intro'),diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const GAMBAR=diam?0:2000,TOTAL=diam?0:2700,BATAS=6000; // milidetik
  const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
  const muat=src=>new Promise(r=>{const s=document.createElement('script');s.src=src;s.onload=s.onerror=r;document.body.append(s)});
  const tutup=()=>{intro.classList.add('selesai');setTimeout(()=>intro.remove(),500)};
  // Objek 3D berat, jadi baru disiapkan setelah logo selesai digambar agar gerakannya tidak tersendat.
  const adegan=tunggu(GAMBAR).then(()=>muat('js/three.min.js')).then(()=>muat('js/scene.js'));
  if(diam)intro.remove();
  else{
    Promise.all([tunggu(TOTAL),Promise.race([adegan,tunggu(BATAS)])]).then(tutup);
    intro.addEventListener('click',tutup); // klik untuk melewati
  }
}
