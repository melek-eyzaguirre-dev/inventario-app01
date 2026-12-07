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

  private productoServicio = inject(ProductoServicio);
  private ruta = inject(ActivatedRoute);
  private enrutador = inject(Router);

  ngOnInit(): void {
    this.id = Number(this.ruta.snapshot.params['id']);
    this.productoServicio.obtenerProductoPorId(this.id).subscribe({
      next: (datos) => {
        this.producto = datos;
      },
      error: (err) => console.error('Error al cargar el producto:', err)
    });
  }

  onSubmit(): void {
    this.guardarProducto();
  }

  guardarProducto(): void {
    this.productoServicio.editarProducto(this.id, this.producto).subscribe({
      next: () => this.irProductoLista(),
      error: (err) => console.error('Error al actualizar el producto:', err)
    });
  }

  irProductoLista(): void {
    this.enrutador.navigate(['/productos']);
  }
}
