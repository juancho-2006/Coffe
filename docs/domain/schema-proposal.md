# Propuesta de esquema relacional

Esta es una propuesta conceptual para revisar antes de crear migraciones Prisma. Los nombres de codigo se mantendran en ingles; la documentacion de producto puede permanecer en espanol.

## Plataforma y acceso

### Tenant

Representa una empresa dentro de la plataforma.

Campos conceptuales: identificador, nombre, estado, moneda, zona horaria, fechas de auditoria.

### User

Identidad global de una persona que inicia sesion.

### Membership

Relacion entre `User` y `Tenant`.

Campos conceptuales: usuario, tenant, rol, estado, fechas de auditoria.

Restriccion: un usuario no puede tener dos membresias para el mismo tenant.

## Catalogo

### CatalogItem

Elemento vendible. En el MVP se usara con tipo `PRODUCT`; el tipo `SERVICE` queda preparado para una etapa posterior.

### CatalogVariant

Presentacion vendible de un item, como 340 g o 500 g.

Campos conceptuales: item, codigo, nombre, cantidad, unidad, precio, estado.

El codigo debe ser unico dentro de un tenant.

## Clientes

### Customer

Cliente de una empresa.

### CustomerAddress

Direccion perteneciente a un cliente.

### CustomerNote

Nota interna sobre la relacion con el cliente.

### OrderFeedback

Resena relacionada con un pedido entregado.

## Pedidos y pagos

### Order

Pedido perteneciente a un tenant y a un cliente.

Campos conceptuales: canal, estado, estado de pago, subtotal, total, observaciones, fechas.

### OrderLine

Detalle del pedido.

Campos conceptuales: variante, cantidad, precio unitario historico, subtotal.

### OrderStatusHistory

Transicion de estado con actor, fecha y motivo opcional.

### PaymentTransaction

Movimiento financiero de tipo pago o reembolso.

Campos conceptuales: pedido, tipo, metodo, monto, moneda, referencia, fecha, transaccion original opcional.

### Delivery

Entrega unica por pedido.

Campos conceptuales: direccion copiada, fecha programada, fecha real, estado, costo de transporte, observaciones.

## Inventario

### InventoryItem

Elemento inventariable.

Tipos iniciales: `FINISHED_PRODUCT`, `RAW_COFFEE`, `PACKAGING` y `SUPPLY`.

Un producto terminado puede relacionarse con un `CatalogVariant`. Los empaques y otros insumos no necesitan aparecer en el catalogo de ventas.

### InventoryLot

Capa de inventario con cantidad, costo unitario y saldo disponible.

Se utilizara para lotes de cafe, producciones terminadas y empaques cuyo costo deba conservarse.

### InventoryMovement

Registro inmutable de entradas, salidas, reservas, liberaciones, producciones y ajustes.

### InventoryReservation

Cantidad de un lote apartada para una linea de pedido.

Estados iniciales: `ACTIVE`, `RELEASED` y `CONSUMED`.

Una reserva debe cambiar de estado sin borrar el movimiento historico.

## Produccion

### ProductionBatch

Produccion confirmable que puede tener varias entradas y salidas.

Estados iniciales: `DRAFT`, `CONFIRMED` y `CANCELLED`.

### ProductionInput

Lote o insumo consumido, cantidad, costo utilizado y unidad.

### ProductionOutput

Presentacion producida, cantidad, peso total y costo asignado.

Una produccion puede tener varias salidas.

### ProductionCost

Costo directo asociado a una produccion, como mano de obra u otro costo compartido.

## Finanzas y auditoria

### Expense

Gasto del negocio. Puede asociarse opcionalmente a una entrega o produccion.

### AuditEvent

Registro transversal de acciones importantes y del actor que las realizo.

## Reglas de multi-tenancy

- Todas las entidades de negocio tienen `tenantId` directo.
- `User` es global; `Membership` determina su acceso al tenant.
- Las relaciones entre entidades validan el mismo tenant.
- Los indices unicos incluyen `tenantId` cuando el dato es propio de una empresa.
- Las consultas de inventario, pedidos, clientes y reportes siempre filtran por tenant.

## Crosswalk de nombres

| Concepto de producto | Nombre de codigo |
|---|---|
| Empresa | `Tenant` |
| Usuario | `User` |
| Membresia | `Membership` |
| Configuracion de empresa | `TenantSettings` |
| Item de catalogo | `CatalogItem` |
| Presentacion | `CatalogVariant` |
| Cliente | `Customer` |
| Pedido | `Order` |
| Detalle de pedido | `OrderLine` |
| Resena del cliente | `OrderFeedback` |
| Produccion | `ProductionBatch` |

## Reglas de eliminacion

- Usuarios, clientes y catalogo se desactivan.
- Pedidos, pagos, movimientos y producciones confirmadas no se eliminan fisicamente.
- Las correcciones se representan mediante nuevos registros o movimientos inversos.

## Precision y unidades

- Los importes utilizaran tipos decimales y moneda explicita.
- Las cantidades utilizaran tipos decimales y unidad explicita.
- No se usara `float` para dinero, pesos o cantidades de inventario.

## Indices iniciales

Se necesitaran indices por tenant para:

- Pedidos por estado y fecha.
- Movimientos por item y fecha.
- Reservas por pedido y estado.
- Clientes por telefono y nombre.
- Producciones por fecha y estado.
- Gastos por fecha y categoria.
