# Coffe

Plataforma modular de gestion para pequenos negocios.

Coffe se validara inicialmente con **Cafe Mi Terron**, una finca y productora de cafe de especialidad. El producto no estara limitado al sector cafetero: el objetivo es construir un nucleo reutilizable para tiendas, productores, negocios de servicios y emprendimientos bajo pedido.

## Estado

El proyecto se encuentra en la etapa de analisis y diseno del producto. Todavia no se ha iniciado la implementacion del frontend ni del backend.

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
- Testing: Jest y Playwright.
- Documentacion API: OpenAPI/Swagger.
- CI/CD: GitHub Actions.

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
