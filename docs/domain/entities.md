# Entidades del dominio

Este documento describe conceptos del dominio. No representa todavia el esquema definitivo de MySQL.

## Plataforma

### Empresa

Representa un tenant y delimita los datos de un negocio.

### Usuario

Persona que inicia sesion en la plataforma.

### Membresia

Relacion entre un usuario y una empresa. Contiene el rol del usuario dentro de esa empresa.

### ConfiguracionEmpresa

Preferencias de la empresa, como nombre, moneda, zona horaria y configuraciones operativas.

## Catalogo

### ItemCatalogo

Elemento que la empresa vende. En el MVP se utilizaran productos; los servicios se habilitaran posteriormente.

### Presentacion

Variante vendible de un item, por ejemplo una bolsa de 340 g o 500 g. Contiene precio, unidad, codigo y estado.

## Clientes

### Cliente

Persona o negocio comprador.

### DireccionCliente

Direccion disponible para entregas. El pedido conserva una copia de la direccion utilizada.

### NotaCliente

Anotacion interna relacionada con la relacion comercial.

### ResenaCliente

Opinion o valoracion asociada a un pedido entregado.

## Ventas

### Pedido

Operacion comercial completa, con cliente, canal, estado, totales y observaciones.

### DetallePedido

Producto, presentacion, cantidad y precio aplicado en un pedido.

### HistorialEstadoPedido

Registro de las transiciones del pedido y del usuario que las produjo.

### TransaccionPago

Pago o reembolso asociado a un pedido. Las transacciones financieras no se sobrescriben.

### Entrega

Direccion, fecha, estado y costo de transporte de un pedido.

## Inventario y produccion

### ItemInventario

Elemento controlado en stock: producto terminado, cafe de entrada, empaque u otro insumo.

### MovimientoInventario

Entrada, salida, reserva, liberacion, produccion o ajuste de inventario.

### ReservaInventario

Cantidad apartada para un pedido.

### LoteCafe

Cantidad de cafe de la finca disponible en kilogramos, con su costo registrado.

### Produccion

Transformacion de insumos en una o varias presentaciones de producto terminado.

### EntradaProduccion

Insumo y cantidad consumidos por una produccion.

### SalidaProduccion

Presentacion y cantidad generadas por una produccion.

### CostoProduccion

Mano de obra y otros costos directos asociados a una produccion.

## Finanzas y auditoria

### Gasto

Transporte, administracion y otros gastos del negocio.

### EventoAuditoria

Registro de quien realizo una accion, cuando la realizo y sobre que recurso.

Los reportes se calcularan a partir de estas entidades. No se almacenaran como resultados manuales en el MVP.
