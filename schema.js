const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type Mahasiswa {
    id: ID!
    nama: String!
    nim: String!
    email: String!
    jurusan: String!
    semester: Int!
    mataKuliah: [MataKuliah]
  }

  type MataKuliah {
    id: ID!
    nama: String!
    kode: String!
    sks: Int!
    dosen: String!
    mahasiswa: [Mahasiswa]
  }

  type Query {
    # Query untuk Mahasiswa
    mahasiswa(id: ID!): Mahasiswa
    semuaMahasiswa: [Mahasiswa]
    mahasiswaByJurusan(jurusan: String!): [Mahasiswa]
    
    # Query untuk Mata Kuliah
    mataKuliah(id: ID!): MataKuliah
    semuaMataKuliah: [MataKuliah]
    mataKuliahByKode(kode: String!): MataKuliah
  }

  type Mutation {
    # Mutation untuk Mahasiswa
    tambahMahasiswa(
      nama: String!
      nim: String!
      email: String!
      jurusan: String!
      semester: Int!
    ): Mahasiswa
    
    updateMahasiswa(
      id: ID!
      nama: String
      email: String
      jurusan: String
      semester: Int
    ): Mahasiswa
    
    hapusMahasiswa(id: ID!): Boolean
    
    # Mutation untuk Mata Kuliah
    tambahMataKuliah(
      nama: String!
      kode: String!
      sks: Int!
      dosen: String!
    ): MataKuliah
    
    updateMataKuliah(
      id: ID!
      nama: String
      sks: Int
      dosen: String
    ): MataKuliah
    
    hapusMataKuliah(id: ID!): Boolean
    
    # Mutation untuk relasi
    daftarMataKuliah(mahasiswaId: ID!, mataKuliahId: ID!): Mahasiswa
    batalkanMataKuliah(mahasiswaId: ID!, mataKuliahId: ID!): Mahasiswa
  }
`;

module.exports = typeDefs;

