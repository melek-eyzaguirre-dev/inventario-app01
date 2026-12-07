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
  mensajeAlerta: string = '';
  tipoAlerta: 'success' | 'danger' = 'success';

  private productoServicio = inject(ProductoServicio);
  private enrutador = inject(Router);

  ngOnInit(): void {
    this.obtenerProductos();
  }

  obtenerProductos(): void {
    this.cargando = true;
    this.productoServicio.obtenerProductosLista().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar productos:', err);
        this.mostrarAlerta('No se pudo conectar con el servidor. Si está en reposo, recarga en unos segundos.', 'danger');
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
    const confirmar = confirm(`¿Seguro que deseas eliminar "${producto.descripcion}"?`);
    if (!confirmar) return;

    this.productoServicio.eliminarProducto(producto.idProducto).subscribe({
      next: () => {
        this.mostrarAlerta(`Producto "${producto.descripcion}" eliminado correctamente.`, 'success');
        this.obtenerProductos();
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
        this.mostrarAlerta('Error al intentar eliminar el producto.', 'danger');
      }
    });
  }

  private mostrarAlerta(mensaje: string, tipo: 'success' | 'danger'): void {
    this.mensajeAlerta = mensaje;
    this.tipoAlerta = tipo;
  }
}
