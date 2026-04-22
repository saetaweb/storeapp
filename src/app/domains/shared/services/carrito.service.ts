import { Injectable, computed, signal } from '@angular/core';
import { Producto } from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  // El carrito se maneja como un signal, lo que permite que cualquier componente 
  // que lo consuma se actualice automáticamente cuando el carrito cambie.
  srv_carrito = signal<Producto[]>([]);

  // El total se calcula como un computed, que se actualiza automáticamente cuando el carrito cambia.
  sgn_srv_total = computed(() => {
    const sgn_srv_carrito = this.srv_carrito();

    //reemplaza totalEnCarrito() en header.component.ts, ahora el total se calcula directamente desde el servicio.
    //return sgn_srv_carrito.reduce((total, producto) => total + Number(producto.price), 0)
    return Number(sgn_srv_carrito.reduce((total, producto) => total + Number(producto.price), 0).toFixed(2));
    
  } );


  constructor() { }

  srv_aniadirACarrito(el_producto: Producto) {
    this.srv_carrito.update(estado_previo => [...estado_previo, el_producto]);
  }
}
