import { Categoria } from './categoria.model';

export interface Producto {
    id: number;
    title: string;
    slug: string;
    price: number;
    description: string;
    images: string[];
    creationAt: string;
    category: Categoria;
}