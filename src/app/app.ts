import { Component } from '@angular/core';
import { ProductoLista } from './features/productos/pages/producto-lista/producto-lista';
import { ProductoFormulario } from './features/productos/pages/producto-formulario/producto-formulario';

@Component({
  selector: 'app-root',
  imports: [ProductoLista, ProductoFormulario],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}