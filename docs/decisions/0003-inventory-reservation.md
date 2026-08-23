# ADR-0003: Reservas separadas del stock fisico

## Estado

Aceptada provisionalmente.

## Contexto

Un pedido puede apartar existencias antes de ser entregado. Si el stock se descuenta definitivamente al crear el pedido, una cancelacion o una entrega fallida puede producir inconsistencias.

## Decision

El inventario distinguira:

- Stock fisico.
- Stock reservado.
- Stock disponible.

```text
Stock disponible = Stock fisico - Stock reservado
```

La reserva se crea al confirmar un pedido con stock suficiente. La salida fisica ocurre al confirmar la entrega. La reserva se conserva como registro y cambia de estado a `RELEASED` o `CONSUMED`.

## Consecuencias

- Cancelar libera la reserva.
- Editar un pedido libera y vuelve a crear la reserva.
- Una entrega fallida puede conservar la reserva.
- Una entrega confirmada consume la reserva sin borrarla.
- Los movimientos de inventario deben ser auditables.
- Las operaciones deben ejecutarse dentro de transacciones.
