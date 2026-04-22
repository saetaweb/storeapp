import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Categoria } from '../models/categoria.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private http = inject(HttpClient);

  constructor() { }

  getCategorias() 
    {
      //return this.http.get<Categoria[]>('https://api.escuelajs.co/api/v1/categories'); // API de platzi
      return this.http.get<Categoria[]>('http://127.0.0.1:8000/api/categorias/'); // API de yotas
    }
}
