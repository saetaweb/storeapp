import { Component, signal, inject, Input, SimpleChange, SimpleChanges} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductComponent } from '@products/components/product/product.component';
import { HeaderComponent } from '@shared/components/header/header.component';
import { Producto } from '@shared/models/producto.model';
import { CarritoService } from '@shared/services/carrito.service';
import { ProductosService } from '@shared/services/productos.service';
import { CategoryService } from '@shared/services/category.service';
import { Categoria } from '@shared/models/categoria.model';
import { RouterLinkWithHref } from '@angular/router';
//import { toSignal, rxResource } from '@angular/core/rxjs-interop'; // NO ESTA EN NG 17
import { toSignal} from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, ProductComponent, RouterLinkWithHref],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent {  
  //inyectamos el servicio del carrito para poder agregar productos al carrito desde este componente
  private carritoServicio = inject(CarritoService);
  //enchufamos el servicio de productos para obtener los productos desde la API
  private productosServicio = inject(ProductosService);
  //enchufamos el servicio de categorias para obtener las categorias desde la API
  private categoriasServicio = inject(CategoryService);


  // el array que esta en el ctor se puede poner aqui tambien,
  productos = signal<Producto[]>([]);
  //categorias = signal<Categoria[]>([]);

  // NO ESTA EN ANGULAR 17, POR LO QUE LO COMENTO Y EN SU LUGAR USO SOLO toSignal() PARA OBTENER LAS CATEGORIAS DIRECTAMENTE COMO SEÑAL REACTIVA.
  // RX RESOURCE: parsea a signals, hace toSIgnal(), y obtiene estados derivados como loading, error, etc. todo en uno. 
  // Es una forma más sencilla de manejar recursos asincrónicos en Angular.
  // ahora obtenemos las categorias directamente con toSignal, que se encarga de suscribirse al observable y 
  // actualizar la señal automáticamente cuando cambian las categorias

  //categoriasResource = rxResource({ loader: () => this.categoriasServicio.getCategorias() });

  // categorias lo pasamos a nuestro nuevo toSignal, para que sea una señal reactiva y se actualice automáticamente en la vista cuando cambie su valor
  categorias = toSignal(this.categoriasServicio.getCategorias(), {initialValue: []});

  // por @Input recibimos de la ruta el id de la categoria para filtrar los productos por categoria. 
  //@Input() category_id?: number;
  @Input() slug?: string;

  //ya no necesitamos este método porque ahora las categorías se obtienen directamente con toSignal, 
  //que se encarga de suscribirse al observable y actualizar la señal automáticamente cuando cambian las categorías
  //ngOnInit() { this.getCategorias(); } 


  ngOnChanges(cambios: SimpleChanges) {
    // cada vez que cambie el id de la categoria, volvemos a obtener los productos para filtrar por categoria
    /* const cambioCategoria = cambios['category_id'];
    if (cambioCategoria && !cambioCategoria.firstChange) {
      this.getProductos();
    } */

      this.getProductos();
  }

  /* private getProductos() {
    this.productosServicio.getproductos(this.category_id).subscribe({
      next: (los_productos) => {this.productos.set(los_productos);},
      error: (error) => {console.error("Error al obtener productos:", error);}
    });
  } */

    private getProductos() {
    this.productosServicio.getproductos({ category_slug: this.slug }).subscribe({
      next: (los_productos) => {this.productos.set(los_productos);},
      error: (error) => {console.error("Error al obtener productos:", error);}
    });
  }

  // este método ya no es necesario porque ahora las categorías se obtienen directamente con toSignal,
  /*
  private getCategorias() {
    this.categoriasServicio.getCategorias().subscribe({
      //next: (categorias) => {console.log("Categorias obtenidas:", categorias);},
      next: (las_categorias) => {this.categorias.set(las_categorias);},
      error: (error) => {console.error("Error al obtener categorias:", error);}
    });
  }
  */

  

  /* QUITAMOS ESTA SEÑAL PORQUE AHORA EL CARRITO SE MANEJA DESDE EL SERVICIO COMO UN SIGNAL
  // carrito es un array de productos que se va a ir llenando 
  // a medida que el usuario agregue productos al carrito 
  carrito = signal<Producto[]>([]);
  */

  /*
  constructor() {
    const productosPrueba: Producto[] = [
      {
        id: 1,
        title: "Producto 1",
        price: 100,
        image: "https://picsum.photos/600/600?r=23",
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: "Producto 2",
        price: 200,
        image: "https://picsum.photos/600/600?r=25",
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        title: "Producto 3",
        price: 300,
        image: "https://picsum.photos/600/600?r=27",
        createdAt: new Date().toISOString()
      },    
      {
        id: 4,
        title: "Producto 4",
        price: 400,
        image: "https://picsum.photos/600/600?r=29",
        createdAt: new Date().toISOString()
      },
      {
        id: 5,
        title: "Producto 5",
        price: 500,
        image: "https://picsum.photos/600/600?r=31",
        createdAt: new Date().toISOString()
      },
      {
        id: 6,
        title: "Producto 6",
        price: 600,
        image: "https://picsum.photos/600/600?r=33",
        createdAt: new Date().toISOString()
      }
    ];
    this.productos.set(productosPrueba);
  }
  */

  // agrega al carrito el producto que recibe como parametro,
  aniadirACarrito(el_producto: Producto) {
    /* esto lo quitamos porque ahora el carrito se maneja desde el servicio, 
    entonces en vez de actualizar la señal del carrito aqui,
    this.carrito.update(estado_previo => [...estado_previo, el_producto]); */
    this.carritoServicio.srv_aniadirACarrito(el_producto);
  }


  // NO ESTA EN ANGULAR 17, POR LO QUE LO COMENTO Y EN SU LUGAR USO SOLO toSignal() 
  // PARA OBTENER LAS CATEGORIAS DIRECTAMENTE COMO SEÑAL REACTIVA.
  //rxresource ya nos da un estado loading, error, etc. para manejar la carga de datos en la vista, 
  // por lo que ya no necesitamos este método para obtener las categorias, ni la señal de categorias, 
  // ni el ngOnInit para cargar las categorias al inicio, 
  // ni el ngOnChanges para volver a cargar las categorias cada vez que cambie el id de la categoria. 
  // Todo eso lo maneja rxResource automáticamente.
  /*
  resetCategorias() {
    this.categoriasResource.set([]); // YA NOS PERMITE EL SET.
  }
  reloadCategorias() {
    this.categoriasResource.reload(); // YA NOS PERMITE RECARGAR LOS DATOS DESDE LA FUENTE ORIGINAL, EN ESTE CASO LA API, Y ACTUALIZAR LA SEÑAL CON LOS NUEVOS DATOS.
  }*/

  //escucharEventoDesdeHijo(event: string) {console.log("SOY EL PADRE!! Evento recibido desde el hijo: " + event);}
}


