// =====================================================================
// 03_crud_aurum.js  -  Aurum Bakery EP3: operaciones CRUD
// Ejecutar DESPUES de 01 y 02:
//   mongosh "<TU_CONNECTION_STRING>" --file 03_crud_aurum.js
// Solo crea/modifica/borra datos de PRUEBA (_id 9, 14 y 21). Es repetible.
// Tip: para la evidencia del informe, corre cada bloque por separado en
// mongosh (copiar/pegar) y toma captura del resultado.
// =====================================================================
const aurum = db.getSiblingDB("aurum_bakery");

// Limpieza previa (para poder repetir el script sin errores de _id duplicado)
aurum.pedidos.deleteMany({ _id: 14 });
aurum.clientes.deleteMany({ _id: 9 });
aurum.productos.deleteMany({ _id: 21 });

print("\n================ C - CREATE ================");

// C1. insertOne: un cliente nuevo
printjson(aurum.clientes.insertOne({
  _id: 9, rut: "20123456-7", nombre: "Paula", apellido: "Gómez Rivas",
  telefono: "+56 9 5555 1234", correo: "paula.gomez@example.com"
}));

// C2. insertOne: un pedido completo. Cabecera + detalle + pagos van EN EL MISMO documento
//     (en Oracle eran PEDIDO + DETALLE_PEDIDO + PAGO, con JOIN para leerlos).
printjson(aurum.pedidos.insertOne({
  _id: 14, fecha_pedido: new Date(), fecha_entrega: null,
  tipo_entrega: "RETIRO", estado_pedido: "PENDIENTE", total_pedido: 76000 + 12900,
  cliente:  { id_cliente: 9, nombre: "Paula Gómez Rivas" },
  empleado: { id_empleado: 3, nombre: "Antonia Silva" },
  detalle: [
    { id_detalle: 32, id_producto: 1,  nombre_producto: "Torta Ópera",               cantidad: 2, precio_unitario: 38000, subtotal: 76000 },
    { id_detalle: 33, id_producto: 19, nombre_producto: "Trufas Belgas (caja de 9)", cantidad: 1, precio_unitario: 12900, subtotal: 12900 }
  ],
  pagos: []
}));

// C3. insertOne: un producto nuevo (con categoria y receta embebidas)
printjson(aurum.productos.insertOne({
  _id: 21, nombre_producto: "Torta Mil Hojas", precio: 34000, stock: 2, activo: true,
  categoria: { id_categoria: 1, descripcion: "Tortas de celebración" },
  receta: [ { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.3, unidad_medida: "kg" },
            { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.25, unidad_medida: "kg" } ]
}));

print("\n================ R - READ ================");

// R1. Todos los pedidos pendientes o en preparacion, solo algunos campos (proyeccion)
printjson(aurum.pedidos.find(
  { estado_pedido: { $in: ["PENDIENTE", "EN PREPARACION"] } },
  { estado_pedido: 1, total_pedido: 1, "cliente.nombre": 1 }
).toArray());

// R2. Pedidos de un cliente (sin JOIN: el cliente viene dentro del pedido)
printjson(aurum.pedidos.find({ "cliente.id_cliente": 1 }, { total_pedido: 1, estado_pedido: 1 }).toArray());

// R3. Productos activos con precio mayor a 30.000, ordenados de mayor a menor
printjson(aurum.productos.find({ activo: true, precio: { $gt: 30000 } },
  { nombre_producto: 1, precio: 1 }).sort({ precio: -1 }).toArray());

// R4. Insumos bajo el minimo (equivale a FN_CONTAR_INSUMOS_BAJO_MINIMO: debe dar 3)
//     $expr permite comparar dos campos del mismo documento.
const bajoMinimo = aurum.materias_primas.find({ $expr: { $lt: ["$stock_actual", "$stock_minimo"] } },
  { nombre: 1, stock_actual: 1, stock_minimo: 1 }).toArray();
printjson(bajoMinimo);
print("Insumos bajo el minimo: " + bajoMinimo.length);

// R5. Agregacion: ingresos por metodo de pago ($unwind abre el arreglo "pagos")
printjson(aurum.pedidos.aggregate([
  { $unwind: "$pagos" },
  { $group: { _id: "$pagos.metodo_pago", total_cobrado: { $sum: "$pagos.monto" }, n_pagos: { $sum: 1 } } },
  { $sort: { total_cobrado: -1 } }
]).toArray());

// R6. Agregacion: unidades vendidas por producto (top 5)
printjson(aurum.pedidos.aggregate([
  { $match: { estado_pedido: { $ne: "CANCELADO" } } },
  { $unwind: "$detalle" },
  { $group: { _id: "$detalle.nombre_producto", unidades: { $sum: "$detalle.cantidad" } } },
  { $sort: { unidades: -1 } }, { $limit: 5 }
]).toArray());

print("\n================ U - UPDATE ================");

// U1. Actualizacion PARCIAL con $set: cambia solo el estado del pedido 14
printjson(aurum.pedidos.updateOne({ _id: 14 }, { $set: { estado_pedido: "EN PREPARACION" } }));

// U2. $push: registrar un pago nuevo dentro del arreglo "pagos"
printjson(aurum.pedidos.updateOne({ _id: 14 },
  { $push: { pagos: { id_pago: 13, metodo_pago: "TARJETA DEBITO", monto: 50000, fecha_pago: new Date() } } }));

// U3. $inc: descontar 1 unidad del stock de la Torta Mil Hojas (producto de prueba)
printjson(aurum.productos.updateOne({ _id: 21 }, { $inc: { stock: -1 } }));

// U4. updateMany: subir $100 el precio de toda la categoria Viennoiserie (id 4)
printjson(aurum.productos.updateMany({ "categoria.id_categoria": 4 }, { $inc: { precio: 100 } }));
aurum.productos.updateMany({ "categoria.id_categoria": 4 }, { $inc: { precio: -100 } });  // reversa

// U5. Actualizacion COMPLETA con replaceOne: reemplaza TODO el documento (menos _id)
printjson(aurum.clientes.replaceOne({ _id: 9 }, {
  rut: "20123456-7", nombre: "Paula", apellido: "Gómez Rivas",
  telefono: "+56 9 4444 9876", correo: "paula.gomez@gmail.com"
}));

// U6. Consistencia de datos duplicados: el nombre del cliente tambien esta copiado en pedidos
//     (desnormalizacion). Si cambia en "clientes", hay que actualizarlo tambien en "pedidos".
aurum.clientes.updateOne({ _id: 9 }, { $set: { apellido: "Gómez Rivera" } });
printjson(aurum.pedidos.updateMany({ "cliente.id_cliente": 9 }, { $set: { "cliente.nombre": "Paula Gómez Rivera" } }));

// Verificar los cambios
printjson(aurum.pedidos.findOne({ _id: 14 }, { estado_pedido: 1, pagos: 1, "cliente.nombre": 1 }));

print("\n================ D - DELETE ================");

// D1. Integridad a mano: MongoDB NO tiene claves foraneas, por eso verificamos antes de borrar.
const pedidosDelCliente = aurum.pedidos.countDocuments({ "cliente.id_cliente": 9 });
if (pedidosDelCliente > 0) {
  print("No se borra el cliente 9: tiene " + pedidosDelCliente + " pedido(s) asociado(s).");
}

// D2. deleteOne: se borra primero el pedido de prueba...
printjson(aurum.pedidos.deleteOne({ _id: 14 }));

// D3. ...y recien despues el cliente (ya sin pedidos)
if (aurum.pedidos.countDocuments({ "cliente.id_cliente": 9 }) === 0) {
  printjson(aurum.clientes.deleteOne({ _id: 9 }));
}

// D4. deleteMany con filtro: productos de prueba
printjson(aurum.productos.deleteMany({ _id: 21 }));

// D5. Alternativa "borrado logico": en vez de eliminar, desactivar (conserva el historial)
//     aurum.productos.updateOne({ _id: 18 }, { $set: { activo: false } });

print("\nCRUD finalizado. Conteos finales (deben ser 13 pedidos, 8 clientes, 20 productos):");
print("  pedidos: " + aurum.pedidos.countDocuments() + " | clientes: " + aurum.clientes.countDocuments() + " | productos: " + aurum.productos.countDocuments());
