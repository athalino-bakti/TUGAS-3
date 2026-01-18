// Sample data untuk demonstrasi
let mahasiswaData = [
  {
    id: '1',
    nama: 'Ahmad Rizki',
    nim: '1234567890',
    email: 'ahmad.rizki@email.com',
    jurusan: 'Teknik Informatika',
    semester: 5,
    mataKuliahIds: ['1', '2']
  },
  {
    id: '2',
    nama: 'Siti Nurhaliza',
    nim: '0987654321',
    email: 'siti.nurhaliza@email.com',
    jurusan: 'Sistem Informasi',
    semester: 3,
    mataKuliahIds: ['1', '3']
  },
  {
    id: '3',
    nama: 'Budi Santoso',
    nim: '1122334455',
    email: 'budi.santoso@email.com',
    jurusan: 'Teknik Informatika',
    semester: 5,
    mataKuliahIds: ['2']
  }
];

let mataKuliahData = [
  {
    id: '1',
    nama: 'Interaksi Antar Eksosistem',
    kode: 'IAE',
    sks: 3,
    dosen: 'Dr. Muhammad Ali',
    mahasiswaIds: ['1', '2']
  },
  {
    id: '2',
    nama: 'Pemrograman Web',
    kode: 'PW',
    sks: 4,
    dosen: 'Prof. Sarah Wijaya',
    mahasiswaIds: ['1', '3']
  },
  {
    id: '3',
    nama: 'Basis Data',
    kode: 'BD',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
    mahasiswaIds: ['2']
  }
];

module.exports = { mahasiswaData, mataKuliahData };

