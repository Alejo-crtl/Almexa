# ALMEXA — Sistema de Gestión de Inventario y Bodega

Aplicación web para la gestión integral de inventario y bodega, desarrollada por el **Grupo 1** del programa **Análisis y Desarrollo de Software (ADSO)** del **SENA CIES** (Ficha `3407799`).

ALMEXA centraliza el control de existencias en tiempo real, entradas, salidas y ajustes de stock, alertas de stock mínimo y caducidad, administración de proveedores, rutas de transporte, espacios físicos de almacenamiento, reportes exportables y una API REST para integración con sistemas externos.

## Módulos funcionales

1. **RF1 — Gestión de usuarios:** Registro, autenticación, recuperación de contraseña, edición, desactivación y búsqueda.
2. **RF2 — Roles y permisos:** Control de acceso basado en roles (`Administrador`, `Bodeguero`, `Técnico`, `Consultor`) y bitácora de accesos.
3. **RF3 — Proveedores:** Registro, consulta, modificación, desactivación y asociación con productos.
4. **RF4 — Rutas y transporte:** Gestión de rutas, fechas estimadas y de despacho, estados, productos asociados y alertas de retraso.
5. **RF5 — Inventario y productos:** Catálogo, validación de duplicados, entradas/salidas, ajustes manuales, alertas de stock mínimo y caducidad, y panel en tiempo real.
6. **RF6 — Espacios y bodega:** Gestión de ubicaciones físicas, capacidad, ocupación y equipos de bodega.
7. **RF7 — Reportes e informes:** Generación de reportes de inventario, movimientos, rutas, proveedores e inconsistencias con exportación a PDF y Excel.
8. **RF8 — API de integración externa:** Endpoints autenticados por token y documentados con OpenAPI para consultar productos, stock y precios.

## Integrantes

| Nombre | Usuario de GitHub |
| :--- | :--- |
| Beimar Alejandro Rocha Suarez | [Alejo-crtl](Alejo-crtl) |
| Juan José Narváez González | [juanjosenarvaezgonzalez9-ai](juanjosenarvaezgonzalez9-ai) |
| Kevin Santiago Vega Perez | [kevinZP-ai](kevinZP-ai) |

## Tecnologías

- **Frontend:** HTML5, CSS3, JavaScript (SPA responsiva)
- **Backend:** Node.js, Express (arquitectura en 3 capas con patrón MVC)
- **Base de datos:** PostgreSQL 16
- **API e integración:** REST / JSON, OpenAPI, autenticación JWT y tokens API
- **Reportes:** Exportación en formato PDF y Excel
- **Servidor:** Ubuntu Server LTS
- **Control de versiones:** Git y GitHub

## Cómo clonar el repositorio

```bash
git clone https://github.com/Alejo-crtl/Almexa.git
cd Almexa
```

## Licencia

Licenciado provisionalmente bajo **Business Source License 1.1 (BSL 1.1)** (Change Date: `19/09/2030`, Change License: `GPL v2.0` o posterior).
