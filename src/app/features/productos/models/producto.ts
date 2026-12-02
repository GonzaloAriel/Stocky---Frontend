export type CategoriaProducto = 'perifericos' | 'monitores' | 'accesorios';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: CategoriaProducto;   // ← nuevo campo tipado con union type
}