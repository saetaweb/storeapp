import { Component, Input, Output, EventEmitter, output } from '@angular/core';
import { Producto } from '../../../shared/models/producto.model';
import { UpperCasePipe, CurrencyPipe, DatePipe } from '@angular/common';
import { ReversePipe } from '@shared/pipes/reverse.pipe';
import { TimeAgoPipe } from '@shared/pipes/time-ago.pipe';
import { RouterLinkWithHref } from '@angular/router';
import { CommonModule, NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [UpperCasePipe, NgOptimizedImage, CommonModule, CurrencyPipe, DatePipe, ReversePipe, TimeAgoPipe, RouterLinkWithHref],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {

  //la_imagen = 'https://picsum.photos/600/600?r=' + Math.random();

  //Estos son valores POR DEFECTO, pero lo ideal es que el componente 
  // reciba estos valores desde afuera, es decir, desde el componente padre, 
  // en este caso la lista. Para eso usamos @Input() y así el componente se vuelve más reutilizable.
  //@Input({required: true}) la_imagen: string = '';
  //@Input({required: true}) el_precio: number = 0;
  //@Input({required: true}) el_titulo: string = '';

  //vamos a enviar ahora el producto completo
  @Input({required: true}) el_producto!: Producto;


  // comunicacion del hijo al padre con Output y EventEmitter
  // creamos un EVENTO PERSONALIZADO llamado sumarACarrito, que es un EventEmitter de tipo string
  //@Output() sumarACarrito = new EventEmitter<string>();  //@Output antiguo.
  // migracion de DECORADOR @Output a función output() de Angular 16, con tipado del producto.
  sumarACarrito = output<Producto>();

  // ahora creamos una función que se ejecutará 
  // cuando el usuario haga click en el botón de agregar al carrito, 
  // y dentro de esa función ejecutamos el evento sumarACarrito emit
  // emitimos un mensaje desde el hijo al padre,
  // con un mensaje que incluye el título del producto agregado al carrito.
  sumarPdtoAlCarrito() {
    console.log("Producto agregado al carrito: " + this.el_producto.title);
    //this.sumarACarrito.emit('Msg desde el HIJO: ' + this.el_producto.title); //@Output antiguo.
    this.sumarACarrito.emit(this.el_producto);  //NUEVA FUNCIÓN OUTPUT.
  }

}
