import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Producto } from '../model/producto.model';
import { ProductoServicio } from '../servicios/producto.service';

@Component({
  selector: 'app-editar-producto',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './editar-producto.html'
})
export class EditarProducto implements OnInit {
  producto: Producto = new Producto();
  id!: number;
  guardando: boolean = false;
  errorMensaje: string = '';

  private productoServicio = inject(ProductoServicio);
  private ruta = inject(ActivatedRoute);
  private enrutador = inject(Router);

  ngOnInit(): void {
    this.id = Number(this.ruta.snapshot.params['id']);
    this.productoServicio.obtenerProductoPorId(this.id).subscribe({
      next: (datos) => {
        this.producto = datos;
      },
      error: (err) => {
        console.error('Error al cargar producto:', err);
        this.errorMensaje = 'No se encontró el producto solicitado.';
      }
    });
  }

  onSubmit(): void {
    if (!this.producto.descripcion?.trim() || this.producto.precio == null || this.producto.existencia == null) {
      return;
    }
    this.guardando = true;
    this.errorMensaje = '';

    this.productoServicio.editarProducto(this.id, this.producto).subscribe({
      next: () => this.irListaProductos(),
      error: (err) => {
        console.error('Error al actualizar producto:', err);
        this.errorMensaje = 'No se pudieron guardar los cambios.';
        this.guardando = false;
      }
    });
  }

  irListaProductos(): void {
    this.enrutador.navigate(['/productos']);
  }
}
