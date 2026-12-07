import { CurrencyPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Producto } from '../model/producto.model';
import { ProductoServicio } from '../servicios/producto.service';

@Component({
  selector: 'app-producto-lista',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './producto-lista.html'
})
export class ProductoLista implements OnInit {
  productos: Producto[] = [];
  cargando: boolean = true;
  mensajeExito: string = '';

  private productoServicio = inject(ProductoServicio);
  private enrutador = inject(Router);

  ngOnInit(): void {
    this.obtenerProductos();
  }

  private obtenerProductos(): void {
    this.cargando = true;
    this.productoServicio.obtenerProductosLista().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.cargando = false;
      }
    });
  }

  irAgregarProducto(): void {
    this.enrutador.navigate(['/agregar-producto']);
  }

  editarProducto(id: number): void {
    this.enrutador.navigate(['/editar-producto', id]);
  }

  eliminarProducto(producto: Producto): void {
    const confirmado = confirm(`¿Seguro que deseas eliminar "${producto.descripcion}"?`);
    if (!confirmado) return;

    this.productoServicio.eliminarProducto(producto.idProducto).subscribe({
      next: () => {
        this.mensajeExito = `Producto "${producto.descripcion}" eliminado correctamente.`;
        this.obtenerProductos();
      },
      error: (err) => console.error('Error al eliminar:', err)
    });
  }
}
