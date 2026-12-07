import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Producto } from '../model/producto.model';
import { ProductoServicio } from '../servicios/producto.service';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [],
  templateUrl: './producto-lista.html'
})
export class ProductoLista implements OnInit {
  productos: Producto[] = [];

  private productoServicio = inject(ProductoServicio);
  private enrutador = inject(Router);

  ngOnInit(): void {
    this.obtenerProductos();
  }

  private obtenerProductos(): void {
    this.productoServicio.obtenerProductosLista().subscribe({
      next: (datos) => {
        this.productos = datos;
      },
      error: (err) => console.error('Error al obtener productos:', err)
    });
  }

  irAgregarProducto(): void {
    this.enrutador.navigate(['/agregar-producto']);
  }

  editarProducto(id: number): void {
    this.enrutador.navigate(['/editar-producto', id]);
  }

  eliminarProducto(id: number): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      return;
    }
    this.productoServicio.eliminarProducto(id).subscribe({
      next: () => this.obtenerProductos(),
      error: (err) => console.error('Error al eliminar producto:', err)
    });
  }
}
