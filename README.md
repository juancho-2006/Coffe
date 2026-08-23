# Coffe

Plataforma modular de gestion para pequenos negocios.

Coffe se validara inicialmente con **Cafe Mi Terron**, una finca y productora de cafe de especialidad. El producto no estara limitado al sector cafetero: el objetivo es construir un nucleo reutilizable para tiendas, productores, negocios de servicios y emprendimientos bajo pedido.

## Estado

El proyecto tiene un esqueleto inicial de frontend y backend, documentacion del dominio y una primera politica de inventario probada. Todavia no hay persistencia ni funcionalidades comerciales completas.

## Alcance inicial

El MVP debe permitir:

- Gestionar una empresa y sus usuarios.
- Separar los datos entre empresas.
- Gestionar cafes y presentaciones de 340 g y 500 g.
- Registrar clientes, direcciones, notas y resenas.
- Registrar producciones y costos reales.
- Controlar productos terminados, cafe por producir y empaques.
- Registrar pedidos recibidos por WhatsApp o llamadas.
- Reservar inventario.
- Registrar pagos en efectivo o transferencia.
- Gestionar entregas propias y costos de transporte.
- Consultar ventas, cobros, costos, gastos, ganancias y recomendaciones de produccion.

## Stack previsto

- Frontend: React, TypeScript y Vite.
- Backend: NestJS y TypeScript.
- Base de datos: MySQL.
- ORM: Prisma.
- Entorno local: Docker Compose.
- Testing: Jest; Playwright se agregara con el primer flujo E2E.
- Documentacion API: OpenAPI/Swagger.
- CI: GitHub Actions. El despliegue se definira mas adelante.

## Principios

- Modularidad sin microservicios prematuros.
- Complejidad justificada por una necesidad real.
- Aislamiento estricto entre empresas.
- Inventario y finanzas basados en movimientos trazables.
- Transacciones para operaciones criticas.
- Pruebas y documentacion como parte del desarrollo.

## Documentacion

- [MVP](docs/product/mvp.md)
- [Entidades del dominio](docs/domain/entities.md)
- [Propuesta de esquema relacional](docs/domain/schema-proposal.md)
- [Flujo de pedidos](docs/domain/order-flow.md)
- [Modelo de costos](docs/domain/cost-model.md)
- [ADR-0001: Arquitectura modular](docs/decisions/0001-modular-monolith.md)
- [ADR-0002: Multi-tenancy](docs/decisions/0002-multi-tenancy.md)
- [ADR-0003: Reservas de inventario](docs/decisions/0003-inventory-reservation.md)
- [ADR-0004: Costos y ganancias](docs/decisions/0004-costs-and-profit.md)

## Inicio rapido

```text
npm ci
npm run typecheck
npm test
npm run build
```

Para ejecutar las aplicaciones:

```text
npm run dev:api
npm run dev:web
```

La API queda disponible en `http://localhost:3000/api/v1/health` y Swagger en `http://localhost:3000/docs` durante desarrollo.

El archivo Compose prepara solamente MySQL. Prisma y las migraciones se agregaran cuando Docker este disponible y se cierre el modelo de persistencia.
