# ADR-0002: Multi-tenancy con esquema compartido

## Estado

Aceptada provisionalmente.

## Contexto

La plataforma debe soportar varias empresas y evitar completamente la mezcla de datos. El primer tenant real sera Cafe Mi Terron.

## Alternativas

### Base de datos por empresa

Ofrece mayor aislamiento, pero complica migraciones, conexiones, backups y provisionamiento.

### Esquema por empresa

Mejora la separacion logica, pero mantiene complejidad operativa y de migraciones.

### Esquema compartido con tenantId

Simplifica la operacion y permite que todas las empresas utilicen el mismo modelo de datos.

## Decision

Usaremos una base de datos MySQL y un esquema compartido. Cada entidad de negocio tendra una referencia a `Empresa`.

## Reglas de seguridad

- El contexto de empresa proviene de la autenticacion y membresia.
- El backend no confia en un tenantId enviado por el cliente.
- Toda consulta se limita al tenant autorizado.
- Las relaciones validan pertenencia a la misma empresa.
- Las restricciones unicas se definen por empresa cuando corresponda.
- Se probaran intentos de acceso cruzado entre empresas.

## Consecuencia

La seguridad de aislamiento depende principalmente del backend, porque MySQL no proporciona aislamiento de filas como parte de este diseno. Un error en una consulta podria exponer datos de otro tenant, por lo que se requieren convenciones, repositorios y pruebas especificas.
