import { Component, ElementRef, Input, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
// Importamos la biblioteca WaveSurfer para crear la visualización de la onda de audio.
import WaveSurfer from 'wavesurfer.js';

@Component({
  selector: 'app-wave-audio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wave-audio.component.html',
  styleUrl: './wave-audio.component.css'
})
export class WaveAudioComponent {
  //mi_audioUrl! el '!' significa que el valor se va a asignar después, 
  // es decir, no se inicializa en el momento de la declaración, 
  // pero se garantiza que se le asignará un valor antes de su uso.
  @Input() mi_audioUrl!: string;

  // decorator antiguo, lo vamos a reemplazar por el nuevo signal, pero lo dejo comentado para mostrar la diferencia
  @ViewChild('mi_onda') mi_contenedor!: ElementRef;

  // usamos SIGNALS para ATRAPAR el elemento del DOM, en lugar de usar ViewChild.
  // el tipo de la señal es ElementRef, y se inicializa con null, ya que al principio no hay ningún elemento del DOM asignado.
  //$mi_contenedorRef = ViewChild.required<ElementRef<HTMLDivElement>>('mi_onda');
  $mi_contenedorRef = ViewChild('mi_onda');



  // Declaramos una propiedad privada mi_waveSurfer que será de tipo WaveSurfer
  // es una variable de referencia que se utilizará para almacenar 
  // la instancia de WaveSurfer que se creará posteriormente.
  private mi_waveSurfer!: WaveSurfer;

  estaReproduciendo = signal(false);

  // se debe verificar que el elemento del DOM esté disponible, que el componente hijo este renderizado 
  // antes de intentar crear la instancia de WaveSurfer,
  // por eso se utiliza el ciclo de vida ngAfterViewInit, 
  // que se ejecuta después de que Angular ha inicializado las vistas del componente.
  ngAfterViewInit(){
    this.mi_waveSurfer = WaveSurfer.create({
      url: this.mi_audioUrl,
      //container: '#mi_onda',
      container: this.mi_contenedor.nativeElement,
      //ANGULAR 17 TAMPOCO SOPORTA $mi_contenedorRef PUUFFF!!
      //container: this.$mi_contenedorRef()!.nativeElement, // al ser una señal, se accede a su valor actual llamando a la función $mi_contenedorRef()
      waveColor: 'violet',
      progressColor: 'purple'
    });

    // eventos boton play y pause para actualizar el estado de la señal estaReproduciendo
    this.mi_waveSurfer.on('play', () => {this.estaReproduciendo.set(true);});
    this.mi_waveSurfer.on('pause', () => {this.estaReproduciendo.set(false);});
  }

  mi_playpauseAudio(){
    this.mi_waveSurfer.playPause();
  }

}
