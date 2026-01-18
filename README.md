# GraphQL API - Tugas 3 IAE

API GraphQL untuk mengelola data Mahasiswa dan Mata Kuliah.

## Deskripsi

API ini dibuat menggunakan Apollo Server dengan Express. API menyediakan endpoint GraphQL untuk melakukan operasi CRUD (Create, Read, Update, Delete) pada data Mahasiswa dan Mata Kuliah, serta mengelola relasi antara keduanya.

## Fitur

- ✅ Query untuk membaca data Mahasiswa dan Mata Kuliah
- ✅ Mutation untuk membuat, mengupdate, dan menghapus data
- ✅ Relasi antara Mahasiswa dan Mata Kuliah
- ✅ GraphQL Playground untuk testing dan dokumentasi

## Instalasi

1. Install dependencies:
```bash
npm install
```

## Menjalankan Server

### Mode Production
```bash
npm start
```

### Mode Development (dengan auto-reload)
```bash
npm run dev
```

Server akan berjalan di `http://localhost:4000/graphql`

## Struktur File

- `server.js` - Entry point untuk server Express dan Apollo Server
- `schema.js` - Definisi GraphQL schema (types, queries, mutations)
- `resolvers.js` - Implementasi resolvers untuk semua queries dan mutations
- `data.js` - Sample data untuk demonstrasi
- `package.json` - Dependencies dan scripts

## Penggunaan

### Mengakses GraphQL Playground

Setelah server berjalan, buka browser dan akses:
```
http://localhost:4000/graphql
```

### Contoh Query

#### 1. Mendapatkan semua mahasiswa
```graphql
query {
  semuaMahasiswa {
    id
    nama
    nim
    email
    jurusan
    semester
    mataKuliah {
      id
      nama
      kode
      sks
    }
  }
}
```

#### 2. Mendapatkan mahasiswa berdasarkan ID
```graphql
query {
  mahasiswa(id: "1") {
    id
    nama
    nim
    email
    jurusan
    semester
    mataKuliah {
      nama
      kode
      sks
      dosen
    }
  }
}
```

#### 3. Mendapatkan mahasiswa berdasarkan jurusan
```graphql
query {
  mahasiswaByJurusan(jurusan: "Teknik Informatika") {
    id
    nama
    nim
    email
    semester
  }
}
```

#### 4. Mendapatkan semua mata kuliah
```graphql
query {
  semuaMataKuliah {
    id
    nama
    kode
    sks
    dosen
    mahasiswa {
      id
      nama
      nim
    }
  }
}
```

### Contoh Mutation

#### 1. Menambah mahasiswa baru
```graphql
mutation {
  tambahMahasiswa(
    nama: "John Doe"
    nim: "9876543210"
    email: "john.doe@email.com"
    jurusan: "Teknik Informatika"
    semester: 5
  ) {
    id
    nama
    nim
    email
    jurusan
    semester
  }
}
```

#### 2. Update data mahasiswa
```graphql
mutation {
  updateMahasiswa(
    id: "1"
    nama: "Ahmad Rizki Update"
    semester: 6
  ) {
    id
    nama
    semester
  }
}
```

#### 3. Menambah mata kuliah baru
```graphql
mutation {
  tambahMataKuliah(
    nama: "Machine Learning"
    kode: "ML"
    sks: 4
    dosen: "Dr. Siti Aminah"
  ) {
    id
    nama
    kode
    sks
    dosen
  }
}
```

#### 4. Mendaftarkan mahasiswa ke mata kuliah
```graphql
mutation {
  daftarMataKuliah(
    mahasiswaId: "1"
    mataKuliahId: "3"
  ) {
    id
    nama
    mataKuliah {
      id
      nama
      kode
    }
  }
}
```

#### 5. Menghapus mahasiswa
```graphql
mutation {
  hapusMahasiswa(id: "3")
}
```

## Type Definitions

### Mahasiswa
- `id` (ID!): Unique identifier
- `nama` (String!): Nama mahasiswa
- `nim` (String!): Nomor Induk Mahasiswa
- `email` (String!): Email mahasiswa
- `jurusan` (String!): Jurusan mahasiswa
- `semester` (Int!): Semester saat ini
- `mataKuliah` ([MataKuliah]): List mata kuliah yang diambil

### MataKuliah
- `id` (ID!): Unique identifier
- `nama` (String!): Nama mata kuliah
- `kode` (String!): Kode mata kuliah
- `sks` (Int!): Jumlah SKS
- `dosen` (String!): Nama dosen pengajar
- `mahasiswa` ([Mahasiswa]): List mahasiswa yang mengambil

## Catatan

- Data saat ini disimpan di memory (akan hilang saat server restart)
- Untuk production, disarankan menggunakan database (MongoDB, PostgreSQL, dll)
- GraphQL Playground hanya aktif untuk development/testing


