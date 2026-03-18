import { Component } from '@angular/core';
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: 'app-contador',
  standalone: true,
  imports: [],
  templateUrl: './contador.html',
  styleUrls: ['./contador.scss']
})
export class ContadorComponent {
  tiempo: number = 0;
  private cronometro$: Observable<number>;
  private suscripcion: Subscription | null = null;

  constructor() {
    this.cronometro$ = new Observable<number>(observer => {
      let cuenta = this.tiempo; 
      
      const intervalo = setInterval(() => {
        cuenta++;
        observer.next(cuenta);
      }, 1000);

      return () => clearInterval(intervalo);
    });
  }

  empezar() {
    if (!this.suscripcion) {
      this.suscripcion = this.cronometro$.subscribe(valor => {
        this.tiempo = valor;
      });
    }
  }

  pausar() {
    if (this.suscripcion) {
      this.suscripcion.unsubscribe();
      this.suscripcion = null;
    }
  }

  reiniciar() {
    this.pausar(); 
    this.tiempo = 0; 
  }
}
