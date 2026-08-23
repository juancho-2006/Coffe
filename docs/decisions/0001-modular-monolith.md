# ADR-0001: Monolito modular

## Estado

Aceptada provisionalmente.

## Contexto

Coffe necesita varios modulos funcionales, pero el equipo inicial es pequeno y el producto todavia esta validando su dominio. Los procesos de produccion, reservas, pagos y entregas requieren transacciones consistentes.

## Alternativas

### Monolito sin limites

Es sencillo al comienzo, pero tiende a mezclar responsabilidades y dificulta el mantenimiento.

### Microservicios

Permiten despliegues y escalado independientes, pero agregan complejidad de red, observabilidad, despliegues y consistencia distribuida.

### Monolito modular

Mantiene un solo despliegue, pero separa el codigo por modulos y responsabilidades.

## Decision

Usaremos un monolito modular con NestJS. Los modulos iniciales seran identidad, tenancy, catalogo, clientes, pedidos, inventario, produccion, pagos, entregas, reportes y auditoria.

## Consecuencias

### Positivas

- Una sola aplicacion y una sola base de datos.
- Transacciones locales sencillas.
- Menor costo operativo.
- Limites claros para aprender y mantener.
- Posibilidad de extraer un modulo en el futuro si existe una necesidad real.

### Negativas

- Los modulos comparten proceso y despliegue.
- Una mala disciplina puede volver a mezclar responsabilidades.
- El escalado no es independiente por modulo al inicio.

No se agregaran colas, workers o microservicios hasta que una necesidad concreta lo justifique.
