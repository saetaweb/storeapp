import { Component, Input, inject, signal, WritableSignal } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ProductosService } from '@shared/services/productos.service';
import { Producto } from '@shared/models/producto.model';
import { CarritoService } from '@shared/services/carrito.service';
//import { writableComputed } from '@angular/core';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})

export class ProductDetailComponent {
  // el parametro myId lo recibimos por la ruta, 
  // y lo seteamos como un @Input() del componente
  //@Input() myId?: number;
  @Input() slug?: string;
  
  sgn_producto = signal<Producto | null>(null);
  sgn_imagenCover = signal<string>(''); 

  private productosService = inject(ProductosService);
  private carritoService = inject(CarritoService);

  ngOnInit() {
        /* if (this.myId) {
          this.productosService.getProductoById(this.myId).subscribe({
            next: (producto) => {
              this.sgn_producto.set(producto);
              if (producto?.images?.length) { this.sgn_imagenCover.set(producto.images[0]); }
            }
          });
        } */

    if (this.slug) {
      this.productosService.getProductoBySlug(this.slug).subscribe({
        next: (producto) => {
          this.sgn_producto.set(producto);
           if (producto?.images?.length) { this.sgn_imagenCover.set(producto.images[0]); }
        }
      });
    }

  }

  //al hacer click en una imagen de las miniaturas, esta se setea como imagen cover
  cambiarImagenCover(nueva_imagen: string) { this.sgn_imagenCover.set(nueva_imagen); }

  aniadirAlCarrito() {
    const mi_producto = this.sgn_producto();
    if (mi_producto) { this.carritoService.srv_aniadirACarrito(mi_producto); }
  }

}

