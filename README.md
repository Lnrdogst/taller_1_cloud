# taller_1_cloud

Proyecto de ejemplo: API REST con Express y SQLite3 para gestionar una tabla `usuarios`.

Instrucciones rápidas:

1. Instalar dependencias

```bash
npm install
```

2. Iniciar servidor

```bash
node index.js
```

El servidor escuchará en el puerto 3000.

Endpoints:

- GET /usuarios
- GET /usuarios/:id
- POST /usuarios  { nombre, email }
- PUT /usuarios/:id { nombre, email }
- DELETE /usuarios/:id

La base de datos SQLite se crea automáticamente en `./data/database.sqlite`.
# taller_1_cloud