# Flujo de pedidos

## Estados del pedido

```text
Recibido
-> Confirmado
-> Reservado
-> En preparacion
-> Listo
-> Entregado
```

Cuando no existe inventario suficiente:

```text
Recibido
-> Pendiente de inventario
-> Reservado
```

Un pedido tambien puede pasar a `Cancelado` antes de ser entregado.

## Estados independientes

El estado del pedido no debe mezclarse con el estado del pago ni con el estado del inventario.

### Pedido

Recibido, pendiente de inventario, confirmado, reservado, en preparacion, listo, entregado o cancelado.

### Pago

Pendiente, pagado o reembolsado.

### Inventario

Fisico, reservado y disponible.

```text
Stock disponible = Stock fisico - Stock reservado
```

## Reglas

- Un pedido puede contener multiples productos.
- Un pedido sin stock queda pendiente y no crea reservas.
- Un pedido puede pagarse antes de estar entregado.
- No se permiten pagos parciales ni credito.
- La entrega requiere pago completo.
- Un pedido puede editarse antes de la entrega.
- Editar un pedido reservado libera la reserva anterior y crea una nueva.
- Un pedido entregado no se edita directamente.
- Cancelar libera reservas y conserva el historial.
- Cancelar un pedido pagado genera un reembolso completo.
- Los pedidos cancelados no cuentan como ventas completadas.
- La direccion utilizada se copia al pedido.
- El transporte se registra como costo interno de la entrega.

## Entrega

Al confirmar una entrega:

- El pedido pasa a `Entregado`.
- Disminuye el stock fisico.
- Se elimina la reserva.
- Se registra el costo del producto vendido.
- Se registra el costo de transporte.

Si la entrega falla, la reserva se mantiene cuando se planifica un nuevo intento. El pedido no se considera entregado.

La reserva no se elimina fisicamente. Cambia a un estado historico:

- `ACTIVE`: unidades apartadas.
- `RELEASED`: unidades devueltas a disponibilidad por cancelacion o edicion.
- `CONSUMED`: unidades convertidas en salida fisica por una entrega.

Cada transicion genera un movimiento de inventario auditable.
