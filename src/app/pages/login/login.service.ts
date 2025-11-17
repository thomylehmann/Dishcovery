import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor(
    private http: HttpClient,
    private router: Router,
    private alertController: AlertController
  ) {}

  private async presentAlert(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }

  login(email: string, password: string) {
    this.http
      .post('http://localhost:3001/login', { email, password })
      .pipe(
        catchError(async (error) => {
          await this.presentAlert('Inicio de Sesión Fallido', error.error);
          throw error;
        })
      )
      .subscribe(() => {
        this.router.navigate(['/explorar']);
      });
  }
}
