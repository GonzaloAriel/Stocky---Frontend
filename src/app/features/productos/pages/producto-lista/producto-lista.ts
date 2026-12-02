import { Component } from '@angular/core';
import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto-lista',
  templateUrl: './producto-lista.html',
  styleUrl: './producto-lista.scss'
})
export class ProductoLista {

  productos: Producto[] = [];

  constructor(private productoService: ProductoService) {
    this.productos = this.productoService.obtenerTodos();
  }

}