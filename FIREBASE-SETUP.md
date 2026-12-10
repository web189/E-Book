# Sinkron Riwayat BA ke Firebase

Riwayat BA normalnya hanya tersimpan di browser tiap perangkat. Dengan sinkron Firebase, riwayat sama di semua HP dan PC.
Project bawaan: `e-book-86052` (API key dan Project ID sudah tertanam, jadi tiap perangkat hanya mengisi email dan sandi akun sinkron). Tidak perlu mengubah kode untuk pindah akun, cukup ganti API key dan Project ID di jendela itu. Semua diatur dari tombol **Sinkron ke cloud** di menu BA, jadi pindah akun Firebase cukup mengisi ulang data.

## Membuat Firebase (gratis, sekali saja)
1. Buka https://console.firebase.google.com, masuk dengan akun Google yang dipilih, klik **Create project**.
2. **Build > Authentication > Get started**, aktifkan **Email/Password**, lalu **Add user**. Buat email dan sandi khusus sinkron (bukan akun pribadi).
3. **Build > Firestore Database > Create database**, mode production, lokasi `asia-southeast2` (Jakarta).
4. Tab **Rules**, ganti isinya dengan yang di bawah, lalu **Publish**.
5. **Project settings > General > Your apps > Web (</>)**, daftarkan aplikasi, salin `firebaseConfig`.
6. Di website: menu BA > **Sinkron ke cloud**, tempel `firebaseConfig`, isi email dan sandi dari langkah 2, klik **Simpan & uji koneksi**.
7. Ulangi langkah 6 di setiap HP/PC yang ingin disinkronkan.

## Rules Firestore
```
rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /ba_history/{id} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Pindah akun Firebase
Buat project baru di akun lain (langkah di atas), lalu di tiap perangkat buka **Sinkron ke cloud**, isi data baru, **Simpan & uji koneksi**.
Riwayat di perangkat otomatis diunggah ke project yang baru. Riwayat di project lama tidak ikut terhapus.

## Catatan
- Email dan sandi sinkron tersimpan di browser perangkat itu saja (localStorage).
- Satu BA berukuran sampai sekitar 1 MB (batas Firestore); foto lampiran sudah dikecilkan otomatis.
- Penghapusan BA ikut tersinkron ke perangkat lain.
