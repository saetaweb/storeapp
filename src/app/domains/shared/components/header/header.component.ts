import { Component, inject, Input, signal, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto.model';
import { CarritoService } from '../../services/carrito.service';
import { RouterLinkWithHref, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  ocultoCarritoMenu = signal(true);

  //switchea el estado del menu del carrito, 
  // si esta oculto lo muestra y si esta mostrado lo oculta
  toggleCarritoMenu() {
    this.ocultoCarritoMenu.update(prevState => !prevState);
  }


  /* QUITAMOS EL INPUT PORQUE AHORA VAMOS A CONSUMIR LA SEÑAL DEL CARRITO DESDE EL SERVICIO
  //aqui recibimos la señal del carrito desde el componente padre: ListComponent, 
  // y la mostramos aqui en el header
  @Input({required: true}) productosEnCarrito: Producto[] = [];
  */

  /* QUITAMOS ESTA SEÑAL PORQUE AHORA EL TOTAL SE CALCULA DIRECTAMENTE DESDE EL SERVICIO COMO UN COMPUTED
  //ahora creamos una señal para el total de productos en el carrito, 
  // que se actualizara cada vez que se agregue o elimine un producto del carrito
  total = signal(0);
  */

  // creamos nuestro servicio
  //inyectamos el servicio del carrito para poder consumir la señal del carrito y el total
  private carritoService = inject(CarritoService);

  productosEnCarrito = this.carritoService.srv_carrito;
  total = this.carritoService.sgn_srv_total;


  /* QUITAMOS ESTE METODO PORQUE AHORA EL TOTAL SE CALCULA DIRECTAMENTE DESDE EL SERVICIO COMO UN COMPUTED
  //si hay cambios en la señal del carrito, actualizamos el total de productos en el carrito
  ngOnChanges(changes: SimpleChanges) {
    const productosEnCarritoChange = changes['productosEnCarrito'];
    if (productosEnCarritoChange) {
      this.total.set(this.totalEnCarrito());
    }
  }
  */

  /* QUITAMOS ESTE METODO PORQUE AHORA EL TOTAL SE CALCULA DIRECTAMENTE DESDE EL SERVICIO COMO UN COMPUTED
  //calculamos el total de productos en el carrito sumando las cantidades de cada producto
  totalEnCarrito() {
    return this.productosEnCarrito.reduce((total, producto) => total + producto.price, 0);
  }*/
}
