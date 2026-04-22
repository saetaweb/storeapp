import { Routes } from '@angular/router';
import { ListComponent } from './domains/products/pages/list/list.component';
import { AboutComponent } from './domains/info/pages/about/about.component';
import { NotFoundComponent } from '@info/pages/not-found/not-found.component';
import { LayoutComponent } from '@shared/components/layout/layout.component';
import { ProductDetailComponent } from './domains/products/pages/product-detail/product-detail.component';

export const routes: Routes = [
  { 
    // ruta padre el home, se alimenta del LayoutComponent
    path: '', component: LayoutComponent,
    // seteamos las rutas HIJAS, que se anidaran y renderizaran el layout general
    children: [
      { // trae todos los productos.
        path: '', 
        //component: ListComponent 
        loadComponent: () => import('./domains/products/pages/list/list.component').then(m => m.ListComponent)
      },
      { // trae todos los productos, filtrados por el SLUG de la categoria.
        path: 'category/:slug', 
        //component: ListComponent 
        loadComponent: () => import('./domains/products/pages/list/list.component').then(m => m.ListComponent)
      },
      { 
        path: 'about', 
        //component: AboutComponent 
        loadComponent: () => import('./domains/info/pages/about/about.component').then(m => m.AboutComponent)
      },
      /* { 
        path: 'product/:myId', 
        //component: ProductDetailComponent 
        loadComponent: () => import('./domains/products/pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
      }, */
      { 
        path: 'product/:slug', 
        //component: ProductDetailComponent 
        loadComponent: () => import('./domains/products/pages/product-detail/product-detail.component').then(m => m.ProductDetailComponent)
      }
    ]
  },        
  { 
    //localhost/4200/ajadciajns.. cualquier ruta que no exista, 
    //se alimenta de NotFoundComponent, 
    // NO renderizara el LayoutComponent, porque no es una ruta hija de este.
    path: '**', component: NotFoundComponent,
  },
];