# GudangKu - Aplikasi Manajemen Pergudangan

GudangKu adalah aplikasi berbasis web sederhana yang digunakan untuk membantu pengelolaan data barang dalam gudang. Aplikasi ini menyediakan fitur autentikasi pengguna serta pengelolaan data barang melalui operasi CRUD (Create, Read, Update, Delete).

## Teknologi yang Digunakan

### Backend
- NestJS
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Bcrypt
- Helmet

### Frontend
- React.js
- Vite
- Axios
- React Router DOM
- CSS

## Fitur Aplikasi

1. **Register** — Membuat akun pengguna baru.
2. **Login** — Masuk ke aplikasi menggunakan email dan password.
3. **Dashboard** — Menampilkan ringkasan data barang, total stok, dan nilai persediaan.
4. **Data Barang** — Menampilkan seluruh data barang.
5. **Tambah Barang** — Menambahkan barang baru ke database.
6. **Edit Barang** — Mengubah informasi barang.
7. **Hapus Barang** — Menghapus data barang.
8. **Autentikasi JWT** — Melindungi endpoint barang agar hanya dapat diakses pengguna yang memiliki token valid.

## Struktur Project

```text
gudangku/
├── src/                  # Source code backend NestJS
├── prisma/               # Schema dan migration database
├── test/                 # File pengujian backend
├── frontend/
│   ├── public/
│   └── src/               # Source code React
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── styles/
├── package.json           # Konfigurasi backend
├── .env                   # Konfigurasi backend (lokal)
├── .gitignore
└── README.md
```

## Persyaratan Instalasi

Pastikan perangkat sudah memiliki:
- Node.js
- npm
- PostgreSQL

## Cara Menjalankan Backend

1. Clone repository:

```bash
git clone https://github.com/AppunAlim/gudangku.git
```

2. Masuk ke folder project:

```bash
cd gudangku
```

3. Instal dependency:

```bash
npm install
```

4. Buat file `.env` di root project dan sesuaikan konfigurasi database:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/gudangku_db?schema=public"
JWT_SECRET="GANTI_DENGAN_SECRET_MILIK_SENDIRI"
```

5. Jalankan migration database:

```bash
npx prisma migrate deploy
```

6. Jalankan backend:

```bash
npm run start:dev
```

Backend berjalan pada:

`http://localhost:3000`

## Cara Menjalankan Frontend

Buka terminal baru.

1. Masuk ke folder frontend:

```bash
cd gudangku/frontend
```

2. Instal dependency:

```bash
npm install
```

3. Jalankan aplikasi:

```bash
npm run dev
```

Frontend berjalan pada alamat yang ditampilkan oleh Vite, biasanya:

`http://localhost:5173`

Pastikan backend sudah berjalan sebelum menggunakan fitur aplikasi.

## Endpoint API

| Method | Endpoint | Keterangan |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |
| GET | `/barang` | Melihat seluruh barang |
| GET | `/barang/:id` | Melihat detail barang |
| POST | `/barang` | Menambahkan barang |
| PATCH | `/barang/:id` | Mengubah barang |
| DELETE | `/barang/:id` | Menghapus barang |

**Catatan:** Seluruh endpoint `/barang` membutuhkan JWT Access Token melalui header `Authorization: Bearer <token>`.

## Keamanan Aplikasi

Beberapa mekanisme keamanan yang diterapkan:

- **Bcrypt:** Password pengguna di-hash sebelum disimpan ke database.
- **JWT:** Digunakan untuk autentikasi dan melindungi endpoint privat.
- **Helmet:** Menambahkan HTTP security headers.
- **Prisma ORM:** Membantu mencegah SQL Injection melalui penggunaan query terparameterisasi.

## Repository

GitHub: https://github.com/AppunAlim/gudangku

---

**GudangKu** — Aplikasi Manajemen Pergudangan.
