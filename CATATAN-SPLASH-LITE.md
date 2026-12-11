# Splash "Boot Sequence Lite" (PC lama / Windows 7)
- Lapisan bergerak dikurangi dari 6 menjadi 2 (cincin berputar gabungan + denyut cincin logo).
- Bayangan blur besar diganti gradien statis; transisi keluar hanya opacity (tanpa scale layar penuh).
- Pembaruan bar/persen 40ms -> 66ms; bar tanpa box-shadow glow.
- Otomatis: bila frame awal lambat (>38ms), splash.js menambah kelas `.sp-lite` -> semua gerakan berhenti.
- Tambahan visual statis (gratis): 4 sudut HUD, baris status "› memuat ...".
- Berkas berubah: splash.css, splash.js, index.html (blok #spl).
- Kembali ke lama: kembalikan 3 berkas tersebut dari zip sebelumnya.
