import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Producto } from '../model/producto.model';
import { ProductoServicio } from '../servicios/producto.service';

@Component({
  selector: 'app-agregar-producto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './agregar-producto.html'
})
export class AgregarProducto {
  producto: Producto = new Producto();
  guardando: boolean = false;
  errorMensaje: string = '';

  private productoServicio = inject(ProductoServicio);
  private enrutador = inject(Router);

  onSubmit(): void {
    if (!this.producto.descripcion?.trim() || this.producto.precio == null || this.producto.existencia == null) {
      return;
    }
    this.guardando = true;
    this.errorMensaje = '';

    this.productoServicio.agregarProducto(this.producto).subscribe({
      next: () => this.irListaProductos(),
      error: (err) => {
        console.error('Error al guardar producto:', err);
        this.errorMensaje = 'No se pudo guardar el producto. Verifica la conexión con el servidor.';
        this.guardando = false;
      }
    });
  }

  irListaProductos(): void {
    this.enrutador.navigate(['/productos']);
  }
}
