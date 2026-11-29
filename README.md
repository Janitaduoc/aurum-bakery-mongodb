# Aurum Bakery en MongoDB

Proyecto de la asignatura **BDY1103 – Taller de Base de Datos** (Evaluación Parcial 3, Duoc UC, Ingeniería en Informática).

Aurum Bakery es una pastelería y panadería. En la EP2 su base de datos se construyó en **Oracle** (modelo relacional, 13 tablas y 314 filas). En la EP3 se migró a un **modelo no relacional de documentos** en **MongoDB Atlas**: 8 colecciones y 125 documentos.

## Integrantes

Alejandra Ramírez, Martín Hernández y Arturo Torres.

## Modelo de datos

| Colección | Documentos | Contenido |
| --- | --- | --- |
| `clientes` | 8 | RUT, nombre, apellido, teléfono y correo |
| `empleados` | 6 | Nombre y cargo |
| `proveedores` | 6 | Nombre, teléfono y email |
| `materias_primas` | 24 | Stock actual y mínimo, unidad y costo |
| `productos` | 20 | Precio y stock; `categoria` y `receta[]` embebidas |
| `pedidos` | 13 | `detalle[]` y `pagos[]` embebidos; copia de `cliente` y `empleado` |
| `compras` | 6 | `detalle[]` embebido; copia de `proveedor` |
| `movimientos_inventario` | 42 | Entradas y salidas de stock; referencias por id |

**Criterio de diseño:** lo que se consulta junto se embebe; lo que cambia seguido o crece sin límite se referencia.

## Scripts

Se ejecutan en este orden y son repetibles:

1. `01_carga_aurum`: carga los 125 documentos.
2. `02_indices_validacion`: crea 6 índices (2 únicos) y validadores `$jsonSchema` en `pedidos` y `productos`.
3. `03_crud_aurum`: 19 operaciones CRUD con datos de prueba (cliente 9, pedido 14 y producto 21), que luego se borran.

Hay dos versiones de cada script:

- `scripts/mongosh/`: para ejecutar con `mongosh "<TU_CONNECTION_STRING>" --file <script>.js`.
- `scripts/compass/`: para pegar en la consola `mongosh` integrada de MongoDB Compass. Antes hay que definir la base con `aurum = db.getSiblingDB("aurum_bakery")`.

## Cómo ejecutarlo

1. Crear un cluster gratuito en MongoDB Atlas y agregar tu IP en *Network Access*.
2. Crear un usuario con permisos de administrador (hace falta para crear los validadores).
3. Conectar con MongoDB Compass y abrir la consola `mongosh`.
4. Ejecutar los scripts 01, 02 y 03 en ese orden.

## Seguridad

Los scripts no contienen contraseñas ni la cadena de conexión. **No subas tu cadena de conexión con la clave a ningún repositorio.**

## Qué no se migró

La lógica en PL/SQL de la EP2 (funciones, procedimientos, paquete y triggers) no se migró. Esa lógica pasaría a la aplicación.
