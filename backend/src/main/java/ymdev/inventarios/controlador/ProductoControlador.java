package ymdev.inventarios.controlador;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import ymdev.inventarios.modelo.Producto;
import ymdev.inventarios.servicio.IProductoServicio;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("inventario-app")
@CrossOrigin(origins = {
    "http://localhost:4200",
    "https://inventario-app01.pages.dev",
    "https://app-inventario.jufeyzar.cl",
    "https://inventario01.jufeyzar.cl"
})
public class ProductoControlador {

    private final IProductoServicio productoServicio;
    private static final Logger logger = LoggerFactory.getLogger(ProductoControlador.class);

    @Autowired
    public ProductoControlador(IProductoServicio productoServicio) {
        this.productoServicio = productoServicio;
    }

    // 1. Listar todos los productos (GET)
    @GetMapping("/productos")
    public List<Producto> obtenerProductos() {
        List<Producto> productos = productoServicio.listarProductos();
        logger.info("Total productos obtenidos: {}", productos.size());
        return productos;
    }

    // 2. Buscar producto por ID (GET)
    @GetMapping("/productos/{id}")
    public ResponseEntity<Producto> buscarProductoPorId(@PathVariable Integer id) {
        Producto producto = productoServicio.buscarProductoPorId(id);
        if (producto == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(producto);
    }

    // 3. Crear un nuevo producto (POST)
    @PostMapping("/productos")
    public Producto guardarProducto(@RequestBody Producto producto) {
        producto.setIdProducto(null); // Asegura inserción nueva
        logger.info("Producto a agregar: {}", producto);
        return productoServicio.guardarProducto(producto);
    }

    // 4. Actualizar un producto existente (PUT)
    @PutMapping("/productos/{id}")
    public ResponseEntity<Producto> actualizarProducto(
            @PathVariable Integer id,
            @RequestBody Producto productoRecibido) {
        Producto producto = productoServicio.buscarProductoPorId(id);
        if (producto == null) {
            return ResponseEntity.notFound().build();
        }
        producto.setDescripcion(productoRecibido.getDescripcion());
        producto.setPrecio(productoRecibido.getPrecio());
        producto.setExistencia(productoRecibido.getExistencia());
        logger.info("Producto actualizado: {}", producto);
        return ResponseEntity.ok(productoServicio.guardarProducto(producto));
    }

    // 5. Eliminar producto por ID (DELETE)
    @DeleteMapping("/productos/{id}")
    public ResponseEntity> eliminarProducto(@PathVariable Integer id) {
        Producto producto = productoServicio.buscarProductoPorId(id);
        if (producto == null) {
            return ResponseEntity.notFound().build();
        }
        productoServicio.eliminarProductoPorId(id);
        logger.info("Producto eliminado con ID: {}", id);
        Map<String, Boolean> respuesta = new HashMap<>();
        respuesta.put("eliminado", Boolean.TRUE);
        return ResponseEntity.ok(respuesta);
    }
}
