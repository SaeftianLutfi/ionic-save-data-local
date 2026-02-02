import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonButton,
  IonFab,
  IonFabButton,
  IonIcon,
  AlertController
} from '@ionic/angular/standalone';

// Icon
import { addIcons } from 'ionicons';
import { add, trashOutline, createOutline } from 'ionicons/icons';

// Service
import { DataMahasiswaService } from '../services/data-mahasiswa.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonButtons,
    IonButton,
    IonFab,
    IonFabButton,
    IonIcon
  ],
})
export class HomePage {

  // ================= DATA =================
  dataMahasiswa: any[] = [];

  constructor(
    private dataService: DataMahasiswaService,
    private cdr: ChangeDetectorRef,
    private router: Router,
    private alertCtrl: AlertController
  ) {
    addIcons({
      add,
      trashOutline,
      createOutline
    });
  }

  // ================= LIFECYCLE =================
  async ionViewWillEnter() {
    await this.loadData();
  }

  async loadData() {
    this.dataMahasiswa = await this.dataService.getData();
    this.cdr.detectChanges();
  }

  // ================= NAVIGASI =================
  DetailPage(id: number) {
    this.router.navigate(['/detail', id]);
  }

  // ================= EDIT (ALERT INPUT) =================
  async openEditModal(mhs: any) {
    const alert = await this.alertCtrl.create({
      header: 'Edit Mahasiswa',
      inputs: [
        {
          name: 'nama',
          type: 'text',
          value: mhs.nama,
          placeholder: 'Nama Mahasiswa'
        },
        {
          name: 'jurusan',
          type: 'text',
          value: mhs.jurusan,
          placeholder: 'Jurusan'
        }
      ],
      buttons: [
        {
          text: 'Batal',
          role: 'cancel'
        },
        {
          text: 'Simpan',
          handler: async (data) => {
            const dataBaru = {
              id: mhs.id,
              nama: data.nama,
              jurusan: data.jurusan
            };

            await this.dataService.updateData(dataBaru);
            await this.loadData();
          }
        }
      ]
    });

    await alert.present();
  }

  // ================= HAPUS (ALERT KONFIRMASI) =================
  async openHapusModal(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Konfirmasi',
      message: 'Apakah Anda yakin ingin menghapus data ini?',
      buttons: [
        {
          text: 'Tidak',
          role: 'cancel'
        },
        {
          text: 'Ya',
          handler: async () => {
            await this.dataService.hapusData(id);
            await this.loadData();
          }
        }
      ]
    });

    await alert.present();
  }
}
