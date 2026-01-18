const { mahasiswaData, mataKuliahData } = require('./data');

const resolvers = {
  Query: {
    // Query untuk mendapatkan mahasiswa berdasarkan ID
    mahasiswa: (parent, { id }) => {
      return mahasiswaData.find(m => m.id === id);
    },
    
    // Query untuk mendapatkan semua mahasiswa
    semuaMahasiswa: () => {
      return mahasiswaData;
    },
    
    // Query untuk mendapatkan mahasiswa berdasarkan jurusan
    mahasiswaByJurusan: (parent, { jurusan }) => {
      return mahasiswaData.filter(m => m.jurusan === jurusan);
    },
    
    // Query untuk mendapatkan mata kuliah berdasarkan ID
    mataKuliah: (parent, { id }) => {
      return mataKuliahData.find(mk => mk.id === id);
    },
    
    // Query untuk mendapatkan semua mata kuliah
    semuaMataKuliah: () => {
      return mataKuliahData;
    },
    
    // Query untuk mendapatkan mata kuliah berdasarkan kode
    mataKuliahByKode: (parent, { kode }) => {
      return mataKuliahData.find(mk => mk.kode === kode);
    }
  },

  Mutation: {
    // Mutation untuk menambah mahasiswa baru
    tambahMahasiswa: (parent, args) => {
      const newMahasiswa = {
        id: String(mahasiswaData.length + 1),
        nama: args.nama,
        nim: args.nim,
        email: args.email,
        jurusan: args.jurusan,
        semester: args.semester,
        mataKuliahIds: []
      };
      mahasiswaData.push(newMahasiswa);
      return newMahasiswa;
    },
    
    // Mutation untuk mengupdate data mahasiswa
    updateMahasiswa: (parent, { id, ...args }) => {
      const index = mahasiswaData.findIndex(m => m.id === id);
      if (index === -1) {
        throw new Error('Mahasiswa tidak ditemukan');
      }
      mahasiswaData[index] = {
        ...mahasiswaData[index],
        ...args
      };
      return mahasiswaData[index];
    },
    
    // Mutation untuk menghapus mahasiswa
    hapusMahasiswa: (parent, { id }) => {
      const index = mahasiswaData.findIndex(m => m.id === id);
      if (index === -1) {
        throw new Error('Mahasiswa tidak ditemukan');
      }
      mahasiswaData.splice(index, 1);
      
      // Hapus dari semua mata kuliah
      mataKuliahData.forEach(mk => {
        mk.mahasiswaIds = mk.mahasiswaIds.filter(mId => mId !== id);
      });
      
      return true;
    },
    
    // Mutation untuk menambah mata kuliah baru
    tambahMataKuliah: (parent, args) => {
      const newMataKuliah = {
        id: String(mataKuliahData.length + 1),
        nama: args.nama,
        kode: args.kode,
        sks: args.sks,
        dosen: args.dosen,
        mahasiswaIds: []
      };
      mataKuliahData.push(newMataKuliah);
      return newMataKuliah;
    },
    
    // Mutation untuk mengupdate data mata kuliah
    updateMataKuliah: (parent, { id, ...args }) => {
      const index = mataKuliahData.findIndex(mk => mk.id === id);
      if (index === -1) {
        throw new Error('Mata kuliah tidak ditemukan');
      }
      mataKuliahData[index] = {
        ...mataKuliahData[index],
        ...args
      };
      return mataKuliahData[index];
    },
    
    // Mutation untuk menghapus mata kuliah
    hapusMataKuliah: (parent, { id }) => {
      const index = mataKuliahData.findIndex(mk => mk.id === id);
      if (index === -1) {
        throw new Error('Mata kuliah tidak ditemukan');
      }
      mataKuliahData.splice(index, 1);
      
      // Hapus dari semua mahasiswa
      mahasiswaData.forEach(m => {
        m.mataKuliahIds = m.mataKuliahIds.filter(mkId => mkId !== id);
      });
      
      return true;
    },
    
    // Mutation untuk mendaftarkan mahasiswa ke mata kuliah
    daftarMataKuliah: (parent, { mahasiswaId, mataKuliahId }) => {
      const mahasiswa = mahasiswaData.find(m => m.id === mahasiswaId);
      const mataKuliah = mataKuliahData.find(mk => mk.id === mataKuliahId);
      
      if (!mahasiswa) {
        throw new Error('Mahasiswa tidak ditemukan');
      }
      if (!mataKuliah) {
        throw new Error('Mata kuliah tidak ditemukan');
      }
      
      if (!mahasiswa.mataKuliahIds.includes(mataKuliahId)) {
        mahasiswa.mataKuliahIds.push(mataKuliahId);
      }
      if (!mataKuliah.mahasiswaIds.includes(mahasiswaId)) {
        mataKuliah.mahasiswaIds.push(mahasiswaId);
      }
      
      return mahasiswa;
    },
    
    // Mutation untuk membatalkan pendaftaran mata kuliah
    batalkanMataKuliah: (parent, { mahasiswaId, mataKuliahId }) => {
      const mahasiswa = mahasiswaData.find(m => m.id === mahasiswaId);
      const mataKuliah = mataKuliahData.find(mk => mk.id === mataKuliahId);
      
      if (!mahasiswa) {
        throw new Error('Mahasiswa tidak ditemukan');
      }
      if (!mataKuliah) {
        throw new Error('Mata kuliah tidak ditemukan');
      }
      
      mahasiswa.mataKuliahIds = mahasiswa.mataKuliahIds.filter(
        id => id !== mataKuliahId
      );
      mataKuliah.mahasiswaIds = mataKuliah.mahasiswaIds.filter(
        id => id !== mahasiswaId
      );
      
      return mahasiswa;
    }
  },

  // Resolvers untuk field resolvers (nested queries)
  Mahasiswa: {
    mataKuliah: (parent) => {
      return parent.mataKuliahIds.map(id =>
        mataKuliahData.find(mk => mk.id === id)
      ).filter(Boolean);
    }
  },

  MataKuliah: {
    mahasiswa: (parent) => {
      return parent.mahasiswaIds.map(id =>
        mahasiswaData.find(m => m.id === id)
      ).filter(Boolean);
    }
  }
};

module.exports = resolvers;

