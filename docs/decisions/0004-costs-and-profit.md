# ADR-0004: Costos y ganancias basados en datos registrados

## Estado

Aceptada provisionalmente.

## Contexto

El negocio necesita conocer ganancias reales. El cafe proviene de la finca propia, por lo que no tener una factura de compra no significa que su costo sea cero.

## Decision

El sistema registrara:

- Lotes de cafe en kilogramos con costo total.
- Empaques e insumos consumidos.
- Mano de obra.
- Otros costos directos de produccion.
- Transporte por entrega.
- Gastos operativos.

```text
Costo de produccion = cafe + empaques + mano de obra + otros costos directos
Ganancia del pedido = venta - costo del producto - transporte
Ganancia neta = ventas - productos - transporte - gastos
```

Los costos compartidos de una produccion mixta se distribuiran inicialmente por peso producido. Los empaques se asignaran directamente a cada presentacion.

Cada produccion confirmada generara una capa de inventario con costo unitario. Las ventas consumiran las capas mas antiguas primero mediante una politica FIFO por presentacion. Esto conserva el costo de cada produccion y evita reescribir el historial cuando cambien los costos.

## Limite

El resultado sera exacto segun los costos reales registrados en el sistema. No representa automaticamente contabilidad fiscal ni sustituye un sistema contable profesional.

Quedan pendientes la etapa exacta del cafe, la relacion de empaques, el metodo de calculo de mano de obra y el tratamiento de merma.
