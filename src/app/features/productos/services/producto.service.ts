import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  obtenerTodos(): Producto[] {
    return [
      { id: 1, nombre: 'Teclado',     precio: 25000,  stock: 10, categoria: 'perifericos' },
      { id: 2, nombre: 'Mouse',       precio: 12000,  stock: 0,  categoria: 'perifericos' },
      { id: 3, nombre: 'Monitor 24"', precio: 180000, stock: 3,  categoria: 'monitores'   },
      { id: 4, nombre: 'Mousepad',    precio: 5000,   stock: 1,  categoria: 'accesorios'  }
    ];
  }
}