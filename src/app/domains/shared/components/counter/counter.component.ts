import { AfterViewInit, 
  Component, 
  Input, 
  OnDestroy, 
  OnInit, 
  SimpleChange, 
  SimpleChanges, 
  computed, 
  effect, 
  input, 
  model } from '@angular/core';
import { signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css']
})

export class CounterComponent implements OnInit, AfterViewInit, OnDestroy {

  // creamos dos variables inputs para recibir datos del componente padre
  // FORMA INPUT ANTIGUO, DECORATOR @Input
  //@Input({required: true}) duracion: number = 0;
  //@Input({required: true}) mensaje: string = "";

  // NUEVA FORMA INPUT SIGNAL
  duracion = input.required<number>();
  mensaje = input.required<string>();

  //uso de MODEL que permite input y output al mismo tiempo, es decir, 
  //recibir un valor del padre, y emitir un valor al padre, todo en una sola variable
  $mensaje2 = model.required<string>();


  //VALORES DERIVADOS DESDE UN INPUT SIGNAL
  //tripleDuracion = signal(0);
  tripleDuracion = computed(() => this.duracion() * 3);

  incremental = signal(0);
  incrementalRef: number | undefined;

  constructor() { 
    // nada de asincronos, solo variables de entrada
    // se ejecuta ANTES de renderizar el componente, SOLO UNA VEZ,
    // por lo que es ideal para inicializar variables o realizar tareas de configuración
    console.log("Fase de: CONSTRUCTOR");
    console.log("-".repeat(10));
    //DETECTAR CAMBIOS EN LOS INPUTS SIGNALS, con el metodo .effect, que se ejecuta cada vez que alguno de los inputs cambie su valor
    // Se ejecuta cada vez que duration cambia
    effect(() => {const valor = this.duracion(); console.log("Duracion ha cambiado a: ==> ", valor);});
    // Se ejecuta cada vez que mensaje cambia
    effect(() => { const valor2 = this.mensaje(); console.log("Mensaje ha cambiado a: ==> ", valor2);});
  }

  // se ejecuta ANTES y DURANTE el renderizado. 
  // detecta cambios en los inputs signals: duracion y mensaje, 
  // y ejecuta el metodo cambioDuracion cada vez que duracion cambie su valor
  ngOnChanges(los_cambios: SimpleChanges){
    console.log("Fase de: ngOnChanges");
    console.log("-".repeat(10));
    console.log(los_cambios);

    const el_cambio_duracion = los_cambios['duracion'] as SimpleChange;
    //const el_cambio_duracion = los_cambios;
    
    if(el_cambio_duracion && el_cambio_duracion.currentValue !== el_cambio_duracion.previousValue)
    {
      //console.log("duracion ha cambiado: ==> ", el_cambio_duracion);
      this.cambioDuracion();
    }
  }

  ngOnInit(){
    // se ejecuta DESPUES del renderizado, SOLO UNA VEZ. 
    // ideal para realizar tareas que dependan del DOM o de los inputs
    // aqui si deja: async, then, subscribes, etc.
    console.log("Fase de: ngOnInit");
    console.log("valor de duration: ==> ", this.duracion());
    console.log("valor de mensaje: ==> ", this.mensaje());

    // 1. aqui hay fuga de memoria, porque el setInterval se ejecuta cada segundo, 
    // pero no se cancela nunca, ni siquiera al destruir el componente.
    //window.setInterval(() => {console.log("JAJAJA no me destruyen!!!"); this.incremental.update(valor_anterior => valor_anterior + 1);}, 1000);

    // 2. al guardar la funcion completa en una variable, en una referencia, 
    // podemos cancelarla luego con clearInterval, y así evitar la fuga de memoria
    this.incrementalRef = window.setInterval(() => { console.log("OH OH, ADIOS!! :("); this.incremental.update(valor_anterior => valor_anterior + 1); }, 1000);

    console.log("-".repeat(10));
  }

  ngAfterViewInit(){
    // se ejecuta DESPUES del renderizado, SOLO UNA VEZ, y DESPUES de ngOnInit. 
    // ideal para realizar tareas que dependan del DOM o de los inputs, 
    // pero que requieran que la vista esté completamente inicializada
    // avisa si los componentes hijos han sido renderizados, 
    // por lo que es ideal para tareas de manipulación del DOM o para iniciar animaciones
    console.log("Fase de: ngAfterViewInit");
    console.log("-".repeat(10));
  }

  ngOnDestroy(){
    // se ejecuta ANTES de destruir el componente, SOLO UNA VEZ. 
    // ideal para realizar tareas de limpieza, como cancelar suscripciones o liberar recursos
    console.log("Fase de: ngOnDestroy");

    // para evitar la fuga de memoria, cancelamos el setInterval con clearInterval,
    window.clearInterval(this.incrementalRef);

    console.log("-".repeat(10));
  }

  cambioDuracion(){
    console.log("Duracion ha cambiado a: ==> ", this.duracion());
  }

  cambiarModelMensaje(){
    this.$mensaje2.set("Mensaje $mensaje2 cambiado desde el componente hijo");
  }

}


