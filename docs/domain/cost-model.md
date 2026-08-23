# Modelo de costos

## Alcance

Coffe calculara resultados operativos exactos segun los costos reales registrados por la empresa. Esto no convierte automaticamente el sistema en un software contable o fiscal.

## Tipos de costo

### Costo de materia prima

El cafe producido en la finca se registra como un lote de materia prima:

- Cantidad en kilogramos.
- Etapa del cafe.
- Costo total del lote.
- Costo por kilogramo.
- Fecha de disponibilidad.

Que el cafe sea propio no significa que su costo sea cero.

### Costo directo de produccion

Se asigna a una produccion concreta:

- Cafe consumido.
- Empaques.
- Mano de obra.
- Otros costos directos.

### Costo de entrega

El transporte pertenece a la entrega del pedido. No se mezcla con el costo de fabricar el cafe.

### Gasto operativo

Costos no asociados directamente a una unidad producida o a una entrega concreta.

## Produccion mixta

Una produccion puede generar varias presentaciones.

Los costos se asignaran de esta forma:

- Empaques: directamente a la presentacion que los consume.
- Cafe consumido: segun el peso final producido.
- Mano de obra y costos compartidos: segun el peso final producido.

```text
Costo compartido de una salida =
costo compartido total * peso de la salida / peso total producido
```

El costo unitario de cada salida sera:

```text
Costo unitario = costo asignado a la salida / unidades producidas
```

## Capas de inventario

Cada produccion confirmada genera una capa de inventario de producto terminado con su costo unitario.

Para vender, el sistema utilizara las capas mas antiguas primero, mediante una politica FIFO por presentacion. Esto permite:

- Conservar el costo real de cada produccion.
- Calcular el costo del producto vendido.
- Evitar que un nuevo costo reescriba ventas anteriores.
- Mantener trazabilidad del origen del costo.

El costo promedio ponderado queda como alternativa futura si el volumen hace mas conveniente simplificar las consultas.

## Ganancias

### Ganancia del producto

```text
Precio de venta - costo FIFO del producto vendido
```

### Ganancia del pedido

```text
Ganancia del producto - transporte de la entrega
```

### Ganancia neta registrada

```text
Ventas - productos vendidos - transporte - gastos registrados
```

## Precision

- Dinero: valores decimales con moneda explicita.
- Peso: valores decimales con unidad explicita.
- No se utilizaran numeros de punto flotante para dinero o cantidades de inventario.
- Cada costo debe conservar su fuente, fecha y responsable.

## Pendientes

- Etapa exacta del cafe medido en kilogramos.
- Metodo operativo para medir la mano de obra.
- Relacion exacta entre presentaciones y empaques.
- Tratamiento de merma durante la transformacion.
