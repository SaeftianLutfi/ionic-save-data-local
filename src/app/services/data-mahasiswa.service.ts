import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences'; // 1. Import Preferences

@Injectable({
  providedIn: 'root'
})
export class DataMahasiswaService {

  // Kunci penyimpanan (ibarat nama laci)
  private KEY_MAHASISWA = 'data_mahasiswa_app';

  constructor() { }

  // FUNGSI 1: Membaca Data
  async getData() {
    // Ambil data mentah dari penyimpanan
    const { value } = await Preferences.get({ key: this.KEY_MAHASISWA });

    // Jika ada datanya, kembalikan dalam bentuk Objek (JSON Parse)
    // Jika kosong, kembalikan array kosong []
    return value ? JSON.parse(value) : [];
  }

  // FUNGSI 2: Menambah Data Baru
  async tambahData(mahasiswaBaru: any) {
    // 1. Ambil data lama dulu
    const dataLama = await this.getData();

    // 2. Tambahkan data baru ke array data lama
    // (Beri ID otomatis berdasarkan timestamp agar unik)
    mahasiswaBaru.id = Date.now();
    dataLama.push(mahasiswaBaru);

    // 3. Simpan kembali ke Preferences dalam bentuk String (JSON Stringify)
    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }

  async hapusData(id: number) {
    // 1. Ambil data lama dulu
    const dataLama = await this.getData();

    // 2. Hapus data berdasarkan ID
    const index = dataLama.findIndex((mhs: any) => mhs.id === id);
    dataLama.splice(index, 1);

    // 3. Simpan kembali ke Preferences dalam bentuk String (JSON Stringify)
    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }
  
  async updateData(mahasiswaBaru: any) {
    // 1. Ambil data lama dulu
    const dataLama = await this.getData();

    // 2. Update data berdasarkan ID
    const index = dataLama.findIndex((mhs: any) => mhs.id === mahasiswaBaru.id);
    dataLama[index] = mahasiswaBaru;

    // 3. Simpan kembali ke Preferences dalam bentuk String (JSON Stringify)
    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }
}
