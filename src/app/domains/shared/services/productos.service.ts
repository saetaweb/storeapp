import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Producto } from '../models/producto.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private http = inject(HttpClient);

  constructor() { }

/*   getproductos(category_id?: number) {
    //let url = 'https://api.escuelajs.co/api/v1/products';

    const url = new URL('https://api.escuelajs.co/api/v1/products');

    if (category_id) {
      url.searchParams.set('categoryId', category_id.toString());
    }
    return this.http.get<Producto[]>(url.toString());
  } */

  getproductos(params: { category_id?: number; category_slug?: string }) 
  {
    //const url = new URL('https://api.escuelajs.co/api/v1/products'); // API de platzi
    let url = `${environment.apiUrl}productos/`; // API de yotas.

    if (params.category_id) {
      //url.searchParams.set('categoryId', params.category_id.toString()); // API de platzi
      url = `${environment.apiUrl}productos/categorias/${params.category_id}/`; // API de yotas
    }
    if (params.category_slug) {
      //url.searchParams.set('categorySlug', params.category_slug); // API de platzi
      url = `${environment.apiUrl}productos/categorias/${params.category_slug}/`; // API de yotas
    }

    console.log("URL final:", url);

    //return this.http.get<Producto[]>(url.toString());  // API de platzi
    return this.http.get<Producto[]>(url);  // API de yotas

  }

  getProductoById(id: number) 
  {
    //return this.http.get<Producto>(`https://api.escuelajs.co/api/v1/products/${id}`);  // API de platzi
    return this.http.get<Producto>(`${environment.apiUrl}productos/${id}/`);  // API de yotas

  }

  getProductoBySlug(slug: string) 
  {
    //return this.http.get<Producto>(`https://api.escuelajs.co/api/v1/products/slug/${slug}`);  // API de platzi
    return this.http.get<Producto>(`${environment.apiUrl}productos/${slug}/`);  // API de yotas
  }

}
