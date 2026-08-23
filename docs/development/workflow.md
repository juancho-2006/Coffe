# Flujo de desarrollo

## Estructura del repositorio

```text
apps/
  api/       Backend NestJS
  web/       Frontend React
docs/
  decisions/ Decisiones de arquitectura
  domain/    Modelo y procesos del negocio
  product/   Vision y alcance
  development/ Flujo de trabajo
.github/
  workflows/ Automatizaciones de CI
docker-compose.yml
```

No se agregara un directorio `packages/` hasta que exista una necesidad real de compartir codigo entre las aplicaciones.

## Ramas

- `main`: rama estable.
- `feat/<nombre>`: funcionalidad nueva.
- `fix/<nombre>`: correccion de error.
- `docs/<nombre>`: documentacion.
- `chore/<nombre>`: mantenimiento tecnico.

No se trabajara directamente sobre `main` cuando el proyecto comience a tener funcionalidades.

## Commits

Los commits deben representar un cambio coherente y utilizar mensajes claros:

- `feat: add customer creation use case`
- `fix: release reservation when order is cancelled`
- `test: cover order stock reservation`
- `docs: record multi-tenant decision`
- `chore: configure api workspace`

No se mezclaran cambios de funcionalidades diferentes en el mismo commit.

## Pull requests

Cada pull request debe incluir:

- Problema que resuelve.
- Decisiones relevantes.
- Pruebas ejecutadas.
- Riesgos o pendientes.
- Actualizacion de documentacion cuando corresponda.

## CI inicial

El pipeline verificara:

- Instalacion reproducible.
- TypeScript.
- Tests unitarios.
- Build del frontend y backend.

Las pruebas E2E se agregaran cuando exista el primer flujo navegable.

## Definicion de terminado

Una funcionalidad no se considera terminada si solamente tiene una pantalla. Debe incluir reglas de negocio, validacion, pruebas, documentacion y manejo de errores correspondiente.
