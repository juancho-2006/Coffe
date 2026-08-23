# MVP de Coffe

## Vision

Coffe sera una plataforma web multiempresa para que pequenos negocios gestionen clientes, catalogo, pedidos, inventario, pagos, entregas, costos y reportes desde un nucleo comun.

Cafe Mi Terron sera el primer tenant real utilizado para validar el producto.

## Usuarios iniciales

### Dueno

- Consulta informacion, analisis y resultados.
- Crea, modifica y desactiva usuarios.
- Administra permisos dentro de su empresa.

### Administrador

- Gestiona la operacion diaria.
- Registra clientes, productos, producciones, pedidos, pagos y entregas.
- Consulta reportes.
- No gestiona usuarios.

## Problemas que resuelve

- Falta de control sobre el stock.
- Perdida de trazabilidad de clientes y pedidos.
- Dificultad para conocer ganancias reales.
- Falta de visibilidad sobre costos de produccion y transporte.
- Dificultad para saber cuando producir nuevamente.

## Incluido en el MVP

- Empresas y usuarios.
- Roles de dueno y administrador.
- Aislamiento multi-tenant.
- Cafes y presentaciones.
- Clientes, direcciones, notas y resenas internas.
- Lotes de cafe producidos en la finca.
- Producciones con multiples salidas.
- Empaques e insumos inventariables.
- Reservas y movimientos de inventario.
- Pedidos con multiples detalles.
- Pagos completos en efectivo o transferencia.
- Reembolsos completos por cancelacion.
- Entregas propias.
- Costo de transporte por entrega.
- Costos de produccion y gastos.
- Reportes operativos y financieros.
- Recomendacion determinista de produccion.
- Historial de cambios importantes.

## Fuera del MVP

- Integracion automatica con WhatsApp.
- Modulo agricola detallado.
- Proveedores y compras avanzadas.
- Facturacion fiscal.
- Pagos parciales o credito.
- Multiple bodegas o sucursales.
- Motor generico de workflows.
- IA.
- Aplicacion movil.

## Flujo vertical de validacion

```text
Registrar lote de cafe
-> registrar produccion
-> descontar insumos
-> generar producto terminado
-> registrar cliente
-> crear pedido
-> reservar inventario
-> registrar pago
-> entregar pedido
-> registrar transporte
-> calcular resultado
```

## Criterio de exito

El MVP sera valido cuando este flujo pueda ejecutarse sin inconsistencias de inventario, pagos o aislamiento entre empresas, y cuando los resultados mostrados puedan explicarse a partir de los movimientos registrados.

## Decisiones pendientes

- Etapa exacta del cafe medido en kilogramos.
- Relacion entre presentaciones y empaques.
- Metodo de calculo de mano de obra.
- Asignacion de costos compartidos en producciones mixtas.
