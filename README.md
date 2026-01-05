| Variable | Isi |
| -------- | --- |
| *Nama* | ARIQ IBTIHAL FIRDAUS  |
| *NIM* | 312310446 |
| *Kelas* | TI.23.A5 |
| *Mata Kuliah* | Pemrograman Visual Desktop (UAS)|
| *Dosen Pengampu* | Dr. Muhamad Fatchan, S.Kom., M.Kom|

# Klinik Sehat

## 🏥 Sistem Informasi Manajemen Klinik

Website **Klinik Sehat** adalah aplikasi **Sistem Informasi Manajemen** berbasis web yang dirancang untuk modernisasi operasional klinik. Aplikasi ini mencakup fitur pendaftaran pasien, manajemen stok obat, transaksi pembayaran, hingga pelaporan keuangan dengan output **PDF**.

Project ini dikembangkan sebagai **Ujian Akhir Semester (UAS)** pada mata kuliah **Pemrograman Visual Desktop**.

---

## 🌟 Fitur Utama

### 🖥️ Fitur Admin (Administrator)

* **Dashboard Eksekutif**: Ringkasan Booking, Stok Kritis, dan Pendapatan Harian real-time.
* **Manajemen Dokter**: Kelola data dokter dan jadwal praktik.
* **Inventory Obat**: Katalog harga, kategori, dan manajemen stok (Masuk/Keluar).
* **Kasir & Point of Sales (POS)**: Proses pembayaran, cetak invoice, dan potong stok otomatis.
* **Laporan Keuangan**: Generate laporan pemasukan & pengeluaran dalam format **PDF**.

### 📱 Fitur User (Pasien)

* **Registrasi & Login**: Akses mandiri untuk pasien.
* **Booking Online**: Pilih dokter dan jadwal kunjungan secara online.
* **Riwayat Medis**: Akses rekam medis dan diagnosa sebelumnya.
* **Tagihan Saya**: Cek status pembayaran dan riwayat tagihan.

### ⚙️ Fitur Teknis

* Database **SQL Server** dengan Entity Framework Core.
* **JWT Authentication** untuk keamanan akses (Admin & User).
* **Material UI & Tailwind CSS** untuk tampilan modern dan responsif.
* **PDF Report Generation** untuk laporan keuangan dan struk.

---

## 🏗️ Arsitektur Sistem

Aplikasi ini menggunakan arsitektur **Client-Server** yang terpisah:

*   **Backend**: ASP.NET Core Web API (.NET 9.0)
*   **Frontend**: React.js
*   **Database**: Microsoft SQL Server

---

## 🛍️ Alur Proses Utama

### 1. Pendaftaran & Booking (Pasien)
Pasien dapat mendaftar akun baru, login, dan langsung melakukan booking jadwal dokter yang tersedia di dashboard pasien.

### 2. Pemeriksaan & Resep (Dokter/Admin)
Admin dapat mengelola antrian booking, mengonfirmasi kehadiran, dan mencatat data pemeriksaan (walaupun saat ini fokus pada manajemen administratif).

### 3. Pembayaran & Kasir (Admin)
Admin Kasir memproses tagihan berdasarkan obat dan jasa dokter. Sistem otomatis menghitung total, menerima pembayaran, dan mencetak struk/invoice. Stok obat berkurang secara otomatis saat transaksi selesai.

---

## 🛠️ Teknologi yang Digunakan

### Backend (Server)

* **ASP.NET Core Web API (.NET 9.0)**
* **Entity Framework Core 9.0** (ORM)
* **SQL Server** (Database)
* **BCrypt.Net** (Password Hashing)

### Frontend (Client)

* **React.js 19**
* **Material UI (MUI)**
* **Tailwind CSS**
* **Axios** (Data fetching)
* **Recharts** (Grafik Dashboard)
* **jspdf** (PDF Generator)

---

## 🚀 Cara Menjalankan Aplikasi

### Database Setup
1. Pastikan **SQL Server** sudah terinstall dan berjalan.
2. Konfigurasi Connection String di `KlinikAPI/appsettings.json`.
3. Jalankan migrasi database (jika diperlukan):
   ```bash
   cd KlinikAPI
   dotnet ef database update
   ```

### Menjalankan Backend
1. Buka terminal, masuk ke folder `KlinikAPI`:
   ```bash
   cd KlinikAPI
   ```
2. Jalankan server:
   ```bash
   dotnet run
   ```
   *Server akan berjalan di `http://localhost:5055` (atau port sesuai konfigurasi).*

### Menjalankan Frontend
1. Buka terminal baru, masuk ke folder `klinik-frontend`:
   ```bash
   cd klinik-frontend
   ```
2. Install dependencies (pertama kali):
   ```bash
   npm install
   ```
3. Jalankan aplikasi:
   ```bash
   npm start
   ```
4. Buka browser dan akses:
   ```
   http://localhost:3000
   ```

---

## 📂 Struktur Project

```
KlinikWebsite/
├── KlinikAPI/               # Backend ASP.NET Core
│   ├── Controllers/         # API Endpoints
│   ├── Models/              # Database Models (Users, Medicines, etc.)
│   ├── Data/                # DbContext
│   ├── Migrations/          # EF Core Migrations
│   └── Program.cs
├── klinik-frontend/         # Frontend React.js
│   ├── src/
│   │   ├── components/      # Reusable Components
│   │   ├── pages/           # Admin & Patient Pages
│   │   └── context/         # Global State (Auth)
│   ├── public/
│   └── package.json
├── PROJECT_REPORT.md        # Laporan Proyek Lengkap
└── README.md                # Dokumentasi ini
```

---

## 🔒 Keamanan

* **Authentication**: Login menggunakan JWT (JSON Web Token).
* **Authorization**: Pemisahan hak akses antara Role **Admin** dan **Patient**.
* **Data Security**: Password di-hash menggunakan BCrypt sebelum disimpan ke database.

---

## 📄 Lisensi

© 2025 **Klinik Sehat**
Project ini dibuat untuk keperluan akademik (UAS Pemrograman Visual Desktop).
