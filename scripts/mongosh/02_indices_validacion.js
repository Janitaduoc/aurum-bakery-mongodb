// =====================================================================
// 02_indices_validacion.js  -  Aurum Bakery EP3
// Ejecutar DESPUES de 01_carga_aurum.js
//   mongosh "<TU_CONNECTION_STRING>" --file 02_indices_validacion.js
// Aqui se reemplaza lo que en Oracle hacian las PK/FK/CHECK/UNIQUE.
// =====================================================================
const aurum = db.getSiblingDB("aurum_bakery");

// Limpieza: borra el pedido de prueba si quedo de una ejecucion anterior
aurum.pedidos.deleteMany({ _id: 9999 });

// ---------- 1. INDICES (equivalen a UNIQUE y a los indices de las FK) ----------
aurum.clientes.createIndex({ rut: 1 }, { unique: true, name: "ux_cliente_rut" });          // UNIQUE de CLIENTE_RUT_UK
aurum.materias_primas.createIndex({ nombre: 1 }, { unique: true, name: "ux_materia_nombre" });
aurum.pedidos.createIndex({ "cliente.id_cliente": 1 }, { name: "ix_pedido_cliente" });      // buscar pedidos de un cliente
aurum.pedidos.createIndex({ estado_pedido: 1, fecha_pedido: -1 }, { name: "ix_pedido_estado_fecha" });
aurum.productos.createIndex({ "categoria.id_categoria": 1 }, { name: "ix_producto_categoria" });
aurum.movimientos_inventario.createIndex({ id_materia: 1, fecha_movimiento: -1 }, { name: "ix_mov_materia_fecha" });
print("Indices creados.");

// ---------- 2. VALIDACION DE ESQUEMA (equivalen a NOT NULL y CHECK) ----------
aurum.runCommand({
  collMod: "pedidos",
  validationLevel: "moderate",
  validationAction: "error",
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["fecha_pedido", "tipo_entrega", "estado_pedido", "total_pedido", "cliente", "empleado", "detalle"],
    properties: {
      tipo_entrega:  { enum: ["RETIRO", "DELIVERY"] },                                                    // PEDIDO_TIPO_CK
      estado_pedido: { enum: ["PENDIENTE", "EN PREPARACION", "LISTO", "ENTREGADO", "CANCELADO"] },       // PEDIDO_ESTADO_CK
      total_pedido:  { bsonType: "number", minimum: 0 },                                                  // PEDIDO_TOTAL_CK
      cliente:  { bsonType: "object", required: ["id_cliente", "nombre"] },
      detalle:  { bsonType: "array", minItems: 1,
        items: { bsonType: "object", required: ["id_producto", "cantidad", "precio_unitario", "subtotal"],
          properties: { cantidad: { bsonType: "number", minimum: 1 }, precio_unitario: { bsonType: "number", minimum: 0, exclusiveMinimum: true } } } },
      pagos: { bsonType: "array",
        items: { bsonType: "object", required: ["metodo_pago", "monto"],
          properties: { metodo_pago: { enum: ["EFECTIVO", "TARJETA DEBITO", "TARJETA CREDITO", "TRANSFERENCIA"] },
                        monto: { bsonType: "number", minimum: 0, exclusiveMinimum: true } } } }
    } } }
});
aurum.runCommand({
  collMod: "productos",
  validationLevel: "moderate",
  validator: { $jsonSchema: {
    bsonType: "object",
    required: ["nombre_producto", "precio", "stock", "activo", "categoria"],
    properties: { precio: { bsonType: "number", minimum: 0, exclusiveMinimum: true },   // PRODUCTO_PRECIO_CK
                  stock:  { bsonType: "number", minimum: 0 },            // PRODUCTO_STOCK_CK
                  activo: { bsonType: "bool" } } } }
});
print("Validadores aplicados a pedidos y productos.");

// ---------- 3. PRUEBA: el validador debe RECHAZAR un pedido invalido ----------
try {
  aurum.pedidos.insertOne({ _id: 9999, tipo_entrega: "VOLANDO", estado_pedido: "PENDIENTE", total_pedido: -5 });
  print("ERROR: se inserto un documento invalido (revisar validador).");
  aurum.pedidos.deleteMany({ _id: 9999 });
} catch (e) {
  print("OK: documento invalido rechazado -> " + e.codeName);
}

// ---------- 4. Resumen de indices ----------
["clientes", "materias_primas", "pedidos", "productos", "movimientos_inventario"].forEach(c => {
  print(c + ": " + aurum[c].getIndexes().map(i => i.name).join(", "));
});
