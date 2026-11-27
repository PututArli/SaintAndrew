# Panduan Migrasi ke Firebase (Gratis Selamanya / Tanpa Auto-Pause)

Website Paroki Santo Andreas Rasul kini menggunakan **Firebase Firestore (Database)** + **Firebase Authentication (Login Admin)** pada paket **Spark Plan (Gratis Selamanya)** yang **tidak pernah di-pause** walau website sepi pengunjung.

## Langkah 1: Buat Project Firebase Gratis
1. Buka [console.firebase.google.com](https://console.firebase.google.com) dan masuk dengan akun Google paroki/admin.
2. Klik **Create a project** (misalnya beri nama `paroki-margo-agung`). Matikan Google Analytics jika tidak perlu, lalu klik **Create project**.

## Langkah 2: Aktifkan Firestore Database
1. Di menu kiri, buka **Build > Firestore Database**, lalu klik **Create database**.
2. Pilih lokasi terdekat: **`asia-southeast2` (Jakarta)** atau **`asia-southeast1` (Singapore)**.
3. Pilih **Start in production mode**, lalu buka tab **Rules** dan tempel aturan berikut agar pengunjung bisa membaca jadwal/pengumuman/galeri & mengirim pesan, sementara hanya admin yang login yang bisa mengedit konten:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /jadwal_misa/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /renungan/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /pengumuman/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /galeri/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /stasi/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /website_content/{docId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /pesan/{docId} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```
4. Klik **Publish**.

## Langkah 3: Aktifkan Login Admin (Authentication)
1. Di menu kiri, buka **Build > Authentication**, klik **Get started**.
2. Pilih **Email/Password**, aktifkan (**Enable**), lalu klik **Save**.
3. Buka tab **Users**, klik **Add user**, masukkan email & password admin paroki.

## Langkah 4: Konfigurasi Firebase (`saintandrew-942a4`) — Sudah Terpasang
1. `firebaseConfig` untuk project **`saintandrew-942a4`** sudah dipasang langsung ke `window.FIREBASE_CONFIG` di `js/supabase-config.js` beserta Google Analytics (`G-1D6DD95LZJ`).
2. Pastikan Anda sudah menyelesaikan **Langkah 2 (Firestore Database + Rules)** dan **Langkah 3 (Authentication Email/Password + Tambah User Admin)** di Firebase Console untuk project `saintandrew-942a4`.
3. Setelah login di Dashboard Admin, Anda bisa menekan tombol **Firebase > Isi Data Awal** di pojok kanan atas untuk langsung mengisi koleksi awal (`jadwal_misa`, `galeri`, `pengumuman`, `stasi`) ke Firestore.
4. *(Upload foto ke Cloudinary)* `cloudName: "yqnz7amu"` dan `uploadPreset: "saintandrew_upload"` sudah terpasang di `js/supabase-config.js`. Jika nama preset di Cloudinary berbeda, ubah nilai `uploadPreset` di `js/supabase-config.js` atau lewat tombol **Firebase** di Dashboard Admin.
