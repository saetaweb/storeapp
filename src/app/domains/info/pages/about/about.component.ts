import { Component, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
// importamos el componente CounterComponent para usarlo en about.component.html
import { CounterComponent } from './../../../shared/components/counter/counter.component';
// importamos el componente WaveAudioComponent para usarlo en about.component.html
import { WaveAudioComponent } from '../../components/wave-audio/wave-audio.component';
import { HighlightDirective } from '@shared/directives/highlight.directive';
import { HeaderComponent } from '@shared/components/header/header.component';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, Subject } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    CommonModule, 
    CounterComponent, 
    WaveAudioComponent, 
    HighlightDirective,
    FormsModule
  ],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  // creamos dos signals para llenar duracion y mensaje, que son los inputs required del componente CounterComponent
  duracion = signal(5);
  mensaje = signal("Hola desde About");
  $mensaje2 = signal('');

  // creamos un observable beahaviorSubject CON VALOR POR DEFECTO. // convencion $ al final del nombre de la variable para indicar que es un observable 
  obsConValInit$ = new BehaviorSubject<string>('Valor inicial');
  $sgn_obsConValInit = toSignal(this.obsConValInit$, {requireSync: true}); // ahora lo convertimos a signal usando la función toSignal() de Angular

  // observable SIN VALOR POR DEFECTO.
  obsSinValInit$ = new Subject<string>(); 
  $sgn_obsSinValInit = toSignal(this.obsSinValInit$, {initialValue: '----------------'}); // al convertirlo a signal, indicamos que no requiere un valor sincrono, ya que el valor inicial es null


  emitirConValorInicial(){ this.obsConValInit$.next('Valor emitido desde el método emitirConValorInicial()');}
  emitirSinValorInicial(){ this.obsSinValInit$.next('Valor emitido desde el método emitirSinValorInicial()');}

  //creamos metodos para cambiar el valor de las signals, y así ver el efecto en el componente hijo
  cambiarDuracion(el_evento: Event){ const el_input = el_evento.target as HTMLInputElement; this.duracion.set(el_input.valueAsNumber);} 
  cambiarMensaje(el_evento: Event){ const el_input = el_evento.target as HTMLInputElement; this.mensaje.set(el_input.value);}
}
