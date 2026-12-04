# Estándar de código - Almexa

Acuerdos del grupo para trabajar parejo en el proyecto y no tener problemas al unir el código.

## Formato
- Todos los archivos en UTF-8 y con saltos de línea LF (ya queda configurado en `.editorconfig`).
- Usar espacios en vez de tabs: 4 espacios para el backend y SQL, y 2 espacios para HTML, CSS, JS, JSON y YAML.

## Nombres
- Carpetas y archivos en minúsculas, sin tildes ni espacios (ej: `gestion_inventario`, `registro_productos`).
- Clases con la primera letra de cada palabra en mayúscula (`ProductoController`, `MovimientoInventario`).
- Variables y funciones con nombres claros (camelCase o snake_case, pero igual en todo el archivo).
- Tablas y columnas de la base de datos en minúsculas y con guion bajo (`productos`, `movimientos_inventario`, `stock_minimo`).

## Buenas prácticas
- No subir contraseñas, claves ni datos de conexión al repo; todo eso va en el `.env` local que ignora el `.gitignore`.
- Validar los datos que llegan y usar siempre consultas preparadas en la base de datos.
- Comentar solo las partes de código que de verdad sean enredadas de entender.

## Git y ramas
- Cada tarea sale de `develop` y vuelve a `develop` por Pull Request para que otro compañero la revise.
- Nombrar las ramas según lo que se haga: `feature/`, `fix/`, `docs/` o `chore/`.
- Commits cortos y claros con prefijo (`feat:`, `fix:`, `docs:`, `chore:`, `ci:`).
