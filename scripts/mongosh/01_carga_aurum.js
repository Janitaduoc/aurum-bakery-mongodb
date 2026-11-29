// =====================================================================
// 01_carga_aurum.js  -  Aurum Bakery EP3 (MongoDB)
// Migra los datos del modelo relacional (Oracle, 13 tablas) a 8 colecciones.
// Ejecucion:  mongosh "<TU_CONNECTION_STRING>" --file 01_carga_aurum.js
// Es repetible: borra la coleccion antes de insertar (deleteMany).
// =====================================================================
const aurum = db.getSiblingDB("aurum_bakery");   // base de datos del proyecto

// ---- clientes: 8 documentos ----
aurum.clientes.deleteMany({});
aurum.clientes.insertMany([
  { _id: 1, rut: "12345678-5", nombre: "Valentina", apellido: "Rojas Soto", telefono: "+56 9 8123 4567", correo: "valentina.rojas@example.com" },
  { _id: 2, rut: "13456789-6", nombre: "Matías", apellido: "Fernández Lagos", telefono: "+56 9 7234 5678", correo: "matias.fernandez@example.com" },
  { _id: 3, rut: "14567890-8", nombre: "Camila", apellido: "Herrera Pinto", telefono: "+56 9 6345 6789", correo: "camila.herrera@example.com" },
  { _id: 4, rut: "15678901-9", nombre: "Sebastián", apellido: "Muñoz Vera", telefono: "+56 9 5456 7890", correo: "sebastian.munoz@example.com" },
  { _id: 5, rut: "16789012-K", nombre: "Catalina", apellido: "Araya Díaz", telefono: "+56 9 9567 8901", correo: "catalina.araya@example.com" },
  { _id: 6, rut: "17890123-2", nombre: "Tomás", apellido: "Contreras Bravo", telefono: "+56 9 8678 9012", correo: "tomas.contreras@example.com" },
  { _id: 7, rut: "18901234-3", nombre: "Francisca", apellido: "Núñez Ibarra", telefono: "+56 9 7789 0123", correo: "francisca.nunez@example.com" },
  { _id: 8, rut: "19012345-0", nombre: "Ignacio", apellido: "Valdés Correa", telefono: "+56 9 6890 1234", correo: "ignacio.valdes@example.com" }
]);

// ---- empleados: 6 documentos ----
aurum.empleados.deleteMany({});
aurum.empleados.insertMany([
  { _id: 1, nombre: "Isabella Moreno", cargo: "Gerente de sucursal" },
  { _id: 2, nombre: "Joaquín Paredes", cargo: "Maestro pastelero" },
  { _id: 3, nombre: "Antonia Silva", cargo: "Vendedora" },
  { _id: 4, nombre: "Diego Castillo", cargo: "Vendedor" },
  { _id: 5, nombre: "Fernanda Reyes", cargo: "Encargada de bodega" },
  { _id: 6, nombre: "Martín Soto", cargo: "Repartidor" }
]);

// ---- proveedores: 6 documentos ----
aurum.proveedores.deleteMany({});
aurum.proveedores.insertMany([
  { _id: 1, nombre: "Molinos del Sur Ltda.", telefono: "+56 2 2345 6789", email: "ventas@molinosdelsur.example" },
  { _id: 2, nombre: "Lácteos Premium Andes", telefono: "+56 2 2456 7890", email: "pedidos@lacteosandes.example" },
  { _id: 3, nombre: "Chocolates Finos Cordillera", telefono: "+56 2 2567 8901", email: "contacto@chocofinos.example" },
  { _id: 4, nombre: "Granja Los Aromos", telefono: "+56 9 7654 3210", email: "huevos@granjalosaromos.example" },
  { _id: 5, nombre: "Frutas del Valle SpA", telefono: "+56 2 2678 9012", email: "ventas@frutasdelvalle.example" },
  { _id: 6, nombre: "Importadora Gourmet Santiago", telefono: "+56 2 2789 0123", email: "compras@gourmetsantiago.example" }
]);

// ---- materias_primas: 24 documentos ----
aurum.materias_primas.deleteMany({});
aurum.materias_primas.insertMany([
  { _id: 1, nombre: "Harina de trigo", unidad_medida: "kg", stock_actual: 199, stock_minimo: 50, costo_unitario: 1100 },
  { _id: 2, nombre: "Azúcar granulada", unidad_medida: "kg", stock_actual: 149.61, stock_minimo: 40, costo_unitario: 1300 },
  { _id: 3, nombre: "Azúcar flor", unidad_medida: "kg", stock_actual: 59.76, stock_minimo: 15, costo_unitario: 2200 },
  { _id: 4, nombre: "Mantequilla sin sal", unidad_medida: "kg", stock_actual: 79.2, stock_minimo: 20, costo_unitario: 9500 },
  { _id: 5, nombre: "Huevos", unidad_medida: "unidad", stock_actual: 584, stock_minimo: 150, costo_unitario: 180 },
  { _id: 6, nombre: "Leche entera", unidad_medida: "litro", stock_actual: 99.7, stock_minimo: 30, costo_unitario: 1100 },
  { _id: 7, nombre: "Crema de leche 35%", unidad_medida: "litro", stock_actual: 59.8, stock_minimo: 15, costo_unitario: 5200 },
  { _id: 8, nombre: "Chocolate negro 70%", unidad_medida: "kg", stock_actual: 49.44, stock_minimo: 12, costo_unitario: 18000 },
  { _id: 9, nombre: "Cacao en polvo", unidad_medida: "kg", stock_actual: 15, stock_minimo: 4, costo_unitario: 12000 },
  { _id: 10, nombre: "Almendra molida", unidad_medida: "kg", stock_actual: 29.446, stock_minimo: 8, costo_unitario: 16000 },
  { _id: 11, nombre: "Pistacho molido", unidad_medida: "kg", stock_actual: 9.96, stock_minimo: 12, costo_unitario: 45000 },
  { _id: 12, nombre: "Esencia de vainilla", unidad_medida: "ml", stock_actual: 1500, stock_minimo: 300, costo_unitario: 30 },
  { _id: 13, nombre: "Queso crema", unidad_medida: "kg", stock_actual: 40, stock_minimo: 10, costo_unitario: 7500 },
  { _id: 14, nombre: "Frambuesas", unidad_medida: "kg", stock_actual: 24.94, stock_minimo: 8, costo_unitario: 9000 },
  { _id: 15, nombre: "Pulpa de maracuyá", unidad_medida: "kg", stock_actual: 20, stock_minimo: 5, costo_unitario: 6500 },
  { _id: 16, nombre: "Limones", unidad_medida: "kg", stock_actual: 30, stock_minimo: 8, costo_unitario: 2200 },
  { _id: 17, nombre: "Manzanas verdes", unidad_medida: "kg", stock_actual: 40, stock_minimo: 10, costo_unitario: 1800 },
  { _id: 18, nombre: "Levadura fresca", unidad_medida: "kg", stock_actual: 5.95, stock_minimo: 2, costo_unitario: 4500 },
  { _id: 19, nombre: "Leche condensada", unidad_medida: "kg", stock_actual: 20, stock_minimo: 6, costo_unitario: 4800 },
  { _id: 20, nombre: "Gelatina sin sabor", unidad_medida: "kg", stock_actual: 3, stock_minimo: 5, costo_unitario: 14000 },
  { _id: 21, nombre: "Café molido", unidad_medida: "kg", stock_actual: 7.97, stock_minimo: 2, costo_unitario: 16000 },
  { _id: 22, nombre: "Praliné de avellana", unidad_medida: "kg", stock_actual: 12, stock_minimo: 3, costo_unitario: 21000 },
  { _id: 23, nombre: "Cerezas en licor", unidad_medida: "kg", stock_actual: 15, stock_minimo: 20, costo_unitario: 12000 },
  { _id: 24, nombre: "Colorante rojo alimentario", unidad_medida: "ml", stock_actual: 500, stock_minimo: 100, costo_unitario: 40 }
]);

// ---- productos: 20 documentos ----
aurum.productos.deleteMany({});
aurum.productos.insertMany([
  {
    _id: 1,
    nombre_producto: "Torta Ópera",
    precio: 38000,
    stock: 4,
    activo: true,
    categoria: { id_categoria: 1, descripcion: "Tortas de celebración" },
    receta: [
      { id_materia: 10, nombre: "Almendra molida", cantidad_requerida: 0.35, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 8, unidad_medida: "unidad" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.3, unidad_medida: "kg" },
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.4, unidad_medida: "kg" },
      { id_materia: 21, nombre: "Café molido", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.2, unidad_medida: "litro" }
    ]
  },
  {
    _id: 2,
    nombre_producto: "Torta Tres Leches Premium",
    precio: 32000,
    stock: 3,
    activo: true,
    categoria: { id_categoria: 1, descripcion: "Tortas de celebración" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.3, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 6, unidad_medida: "unidad" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 6, nombre: "Leche entera", cantidad_requerida: 0.5, unidad_medida: "litro" },
      { id_materia: 19, nombre: "Leche condensada", cantidad_requerida: 0.4, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.5, unidad_medida: "litro" },
      { id_materia: 12, nombre: "Esencia de vainilla", cantidad_requerida: 10, unidad_medida: "ml" }
    ]
  },
  {
    _id: 3,
    nombre_producto: "Torta Red Velvet",
    precio: 36000,
    stock: 3,
    activo: true,
    categoria: { id_categoria: 1, descripcion: "Tortas de celebración" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.35, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.3, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 4, unidad_medida: "unidad" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.2, unidad_medida: "kg" },
      { id_materia: 9, nombre: "Cacao en polvo", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 13, nombre: "Queso crema", cantidad_requerida: 0.4, unidad_medida: "kg" },
      { id_materia: 24, nombre: "Colorante rojo alimentario", cantidad_requerida: 15, unidad_medida: "ml" }
    ]
  },
  {
    _id: 4,
    nombre_producto: "Torta Selva Negra",
    precio: 35000,
    stock: 3,
    activo: true,
    categoria: { id_categoria: 1, descripcion: "Tortas de celebración" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 6, unidad_medida: "unidad" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 9, nombre: "Cacao en polvo", cantidad_requerida: 0.08, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.6, unidad_medida: "litro" },
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.15, unidad_medida: "kg" },
      { id_materia: 23, nombre: "Cerezas en licor", cantidad_requerida: 0.3, unidad_medida: "kg" }
    ]
  },
  {
    _id: 5,
    nombre_producto: "Éclair de Chocolate",
    precio: 3800,
    stock: 24,
    activo: true,
    categoria: { id_categoria: 2, descripcion: "Pasteles individuales" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.025, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 1, unidad_medida: "unidad" },
      { id_materia: 6, nombre: "Leche entera", cantidad_requerida: 0.05, unidad_medida: "litro" },
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.04, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.02, unidad_medida: "kg" }
    ]
  },
  {
    _id: 6,
    nombre_producto: "Mille-feuille de Vainilla",
    precio: 4500,
    stock: 18,
    activo: true,
    categoria: { id_categoria: 2, descripcion: "Pasteles individuales" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.06, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.05, unidad_medida: "kg" },
      { id_materia: 6, nombre: "Leche entera", cantidad_requerida: 0.1, unidad_medida: "litro" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 1, unidad_medida: "unidad" },
      { id_materia: 3, nombre: "Azúcar flor", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 12, nombre: "Esencia de vainilla", cantidad_requerida: 3, unidad_medida: "ml" }
    ]
  },
  {
    _id: 7,
    nombre_producto: "Cheesecake Individual de Maracuyá",
    precio: 4800,
    stock: 16,
    activo: true,
    categoria: { id_categoria: 2, descripcion: "Pasteles individuales" },
    receta: [
      { id_materia: 13, nombre: "Queso crema", cantidad_requerida: 0.09, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 1, unidad_medida: "unidad" },
      { id_materia: 15, nombre: "Pulpa de maracuyá", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 20, nombre: "Gelatina sin sabor", cantidad_requerida: 0.002, unidad_medida: "kg" }
    ]
  },
  {
    _id: 8,
    nombre_producto: "Mousse de Chocolate",
    precio: 5200,
    stock: 20,
    activo: true,
    categoria: { id_categoria: 2, descripcion: "Pasteles individuales" },
    receta: [
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.08, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.1, unidad_medida: "litro" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 1, unidad_medida: "unidad" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 20, nombre: "Gelatina sin sabor", cantidad_requerida: 0.002, unidad_medida: "kg" }
    ]
  },
  {
    _id: 9,
    nombre_producto: "Macaron de Pistacho",
    precio: 1800,
    stock: 60,
    activo: true,
    categoria: { id_categoria: 3, descripcion: "Macarons y petit fours" },
    receta: [
      { id_materia: 10, nombre: "Almendra molida", cantidad_requerida: 0.012, unidad_medida: "kg" },
      { id_materia: 11, nombre: "Pistacho molido", cantidad_requerida: 0.008, unidad_medida: "kg" },
      { id_materia: 3, nombre: "Azúcar flor", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.01, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 0.5, unidad_medida: "unidad" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.005, unidad_medida: "kg" }
    ]
  },
  {
    _id: 10,
    nombre_producto: "Macaron de Frambuesa",
    precio: 1800,
    stock: 60,
    activo: true,
    categoria: { id_categoria: 3, descripcion: "Macarons y petit fours" },
    receta: [
      { id_materia: 10, nombre: "Almendra molida", cantidad_requerida: 0.012, unidad_medida: "kg" },
      { id_materia: 3, nombre: "Azúcar flor", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.01, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 0.5, unidad_medida: "unidad" },
      { id_materia: 14, nombre: "Frambuesas", cantidad_requerida: 0.01, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.005, unidad_medida: "kg" }
    ]
  },
  {
    _id: 11,
    nombre_producto: "Caja de 12 Macarons Surtidos",
    precio: 19800,
    stock: 12,
    activo: true,
    categoria: { id_categoria: 3, descripcion: "Macarons y petit fours" },
    receta: [
      { id_materia: 10, nombre: "Almendra molida", cantidad_requerida: 0.144, unidad_medida: "kg" },
      { id_materia: 11, nombre: "Pistacho molido", cantidad_requerida: 0.04, unidad_medida: "kg" },
      { id_materia: 3, nombre: "Azúcar flor", cantidad_requerida: 0.24, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 6, unidad_medida: "unidad" },
      { id_materia: 14, nombre: "Frambuesas", cantidad_requerida: 0.06, unidad_medida: "kg" },
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.08, unidad_medida: "kg" }
    ]
  },
  {
    _id: 12,
    nombre_producto: "Petit Fours Surtidos (docena)",
    precio: 14500,
    stock: 10,
    activo: true,
    categoria: { id_categoria: 3, descripcion: "Macarons y petit fours" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.15, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.12, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.12, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 3, unidad_medida: "unidad" },
      { id_materia: 10, nombre: "Almendra molida", cantidad_requerida: 0.05, unidad_medida: "kg" },
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.1, unidad_medida: "kg" }
    ]
  },
  {
    _id: 13,
    nombre_producto: "Croissant de Mantequilla",
    precio: 2800,
    stock: 40,
    activo: true,
    categoria: { id_categoria: 4, descripcion: "Viennoiserie" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.08, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.04, unidad_medida: "kg" },
      { id_materia: 6, nombre: "Leche entera", cantidad_requerida: 0.03, unidad_medida: "litro" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.01, unidad_medida: "kg" },
      { id_materia: 18, nombre: "Levadura fresca", cantidad_requerida: 0.004, unidad_medida: "kg" }
    ]
  },
  {
    _id: 14,
    nombre_producto: "Pain au Chocolat",
    precio: 3200,
    stock: 36,
    activo: true,
    categoria: { id_categoria: 4, descripcion: "Viennoiserie" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.08, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.04, unidad_medida: "kg" },
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 6, nombre: "Leche entera", cantidad_requerida: 0.03, unidad_medida: "litro" },
      { id_materia: 18, nombre: "Levadura fresca", cantidad_requerida: 0.004, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.01, unidad_medida: "kg" }
    ]
  },
  {
    _id: 15,
    nombre_producto: "Brioche de Almendras",
    precio: 3600,
    stock: 20,
    activo: true,
    categoria: { id_categoria: 4, descripcion: "Viennoiserie" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.1, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.05, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 1, unidad_medida: "unidad" },
      { id_materia: 10, nombre: "Almendra molida", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 18, nombre: "Levadura fresca", cantidad_requerida: 0.005, unidad_medida: "kg" }
    ]
  },
  {
    _id: 16,
    nombre_producto: "Tarta de Limón Meringada",
    precio: 28000,
    stock: 5,
    activo: true,
    categoria: { id_categoria: 5, descripcion: "Tartas" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.2, unidad_medida: "kg" },
      { id_materia: 16, nombre: "Limones", cantidad_requerida: 0.4, unidad_medida: "kg" },
      { id_materia: 5, nombre: "Huevos", cantidad_requerida: 6, unidad_medida: "unidad" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.3, unidad_medida: "kg" }
    ]
  },
  {
    _id: 17,
    nombre_producto: "Tarta de Frutos Rojos",
    precio: 30000,
    stock: 4,
    activo: true,
    categoria: { id_categoria: 5, descripcion: "Tartas" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.18, unidad_medida: "kg" },
      { id_materia: 14, nombre: "Frambuesas", cantidad_requerida: 0.35, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.3, unidad_medida: "litro" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.15, unidad_medida: "kg" },
      { id_materia: 12, nombre: "Esencia de vainilla", cantidad_requerida: 8, unidad_medida: "ml" }
    ]
  },
  {
    _id: 18,
    nombre_producto: "Tarta Tatin de Manzana",
    precio: 26000,
    stock: 0,
    activo: false,
    categoria: { id_categoria: 5, descripcion: "Tartas" },
    receta: [
      { id_materia: 1, nombre: "Harina de trigo", cantidad_requerida: 0.22, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.25, unidad_medida: "kg" },
      { id_materia: 17, nombre: "Manzanas verdes", cantidad_requerida: 1, unidad_medida: "kg" },
      { id_materia: 2, nombre: "Azúcar granulada", cantidad_requerida: 0.25, unidad_medida: "kg" }
    ]
  },
  {
    _id: 19,
    nombre_producto: "Trufas Belgas (caja de 9)",
    precio: 12900,
    stock: 15,
    activo: true,
    categoria: { id_categoria: 6, descripcion: "Chocolatería fina" },
    receta: [
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.18, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.09, unidad_medida: "litro" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.03, unidad_medida: "kg" },
      { id_materia: 9, nombre: "Cacao en polvo", cantidad_requerida: 0.02, unidad_medida: "kg" }
    ]
  },
  {
    _id: 20,
    nombre_producto: "Bombones de Praliné (caja de 12)",
    precio: 16900,
    stock: 12,
    activo: true,
    categoria: { id_categoria: 6, descripcion: "Chocolatería fina" },
    receta: [
      { id_materia: 8, nombre: "Chocolate negro 70%", cantidad_requerida: 0.15, unidad_medida: "kg" },
      { id_materia: 22, nombre: "Praliné de avellana", cantidad_requerida: 0.12, unidad_medida: "kg" },
      { id_materia: 4, nombre: "Mantequilla sin sal", cantidad_requerida: 0.02, unidad_medida: "kg" },
      { id_materia: 7, nombre: "Crema de leche 35%", cantidad_requerida: 0.04, unidad_medida: "litro" }
    ]
  }
]);

// ---- pedidos: 13 documentos ----
aurum.pedidos.deleteMany({});
aurum.pedidos.insertMany([
  {
    _id: 1,
    fecha_pedido: ISODate("2026-10-01"),
    fecha_entrega: ISODate("2026-10-03"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "ENTREGADO",
    total_pedido: 57800,
    cliente: { id_cliente: 1, nombre: "Valentina Rojas Soto" },
    empleado: { id_empleado: 3, nombre: "Antonia Silva" },
    detalle: [
      { id_detalle: 1, id_producto: 1, nombre_producto: "Torta Ópera", cantidad: 1, precio_unitario: 38000, subtotal: 38000 },
      { id_detalle: 2, id_producto: 11, nombre_producto: "Caja de 12 Macarons Surtidos", cantidad: 1, precio_unitario: 19800, subtotal: 19800 }
    ],
    pagos: [
      { id_pago: 1, metodo_pago: "TARJETA CREDITO", monto: 57800, fecha_pago: ISODate("2026-10-01") }
    ]
  },
  {
    _id: 2,
    fecha_pedido: ISODate("2026-10-02"),
    fecha_entrega: ISODate("2026-10-02"),
    tipo_entrega: "RETIRO",
    estado_pedido: "ENTREGADO",
    total_pedido: 36800,
    cliente: { id_cliente: 2, nombre: "Matías Fernández Lagos" },
    empleado: { id_empleado: 4, nombre: "Diego Castillo" },
    detalle: [
      { id_detalle: 3, id_producto: 13, nombre_producto: "Croissant de Mantequilla", cantidad: 6, precio_unitario: 2800, subtotal: 16800 },
      { id_detalle: 4, id_producto: 14, nombre_producto: "Pain au Chocolat", cantidad: 4, precio_unitario: 3200, subtotal: 12800 },
      { id_detalle: 5, id_producto: 15, nombre_producto: "Brioche de Almendras", cantidad: 2, precio_unitario: 3600, subtotal: 7200 }
    ],
    pagos: [
      { id_pago: 2, metodo_pago: "EFECTIVO", monto: 36800, fecha_pago: ISODate("2026-10-02") }
    ]
  },
  {
    _id: 3,
    fecha_pedido: ISODate("2026-10-05"),
    fecha_entrega: ISODate("2026-10-08"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "ENTREGADO",
    total_pedido: 61800,
    cliente: { id_cliente: 3, nombre: "Camila Herrera Pinto" },
    empleado: { id_empleado: 3, nombre: "Antonia Silva" },
    detalle: [
      { id_detalle: 6, id_producto: 3, nombre_producto: "Torta Red Velvet", cantidad: 1, precio_unitario: 36000, subtotal: 36000 },
      { id_detalle: 7, id_producto: 19, nombre_producto: "Trufas Belgas (caja de 9)", cantidad: 2, precio_unitario: 12900, subtotal: 25800 }
    ],
    pagos: [
      { id_pago: 3, metodo_pago: "TRANSFERENCIA", monto: 30000, fecha_pago: ISODate("2026-10-05") },
      { id_pago: 4, metodo_pago: "TARJETA DEBITO", monto: 31800, fecha_pago: ISODate("2026-10-08") }
    ]
  },
  {
    _id: 4,
    fecha_pedido: ISODate("2026-10-07"),
    fecha_entrega: ISODate("2026-10-07"),
    tipo_entrega: "RETIRO",
    estado_pedido: "ENTREGADO",
    total_pedido: 33800,
    cliente: { id_cliente: 4, nombre: "Sebastián Muñoz Vera" },
    empleado: { id_empleado: 4, nombre: "Diego Castillo" },
    detalle: [
      { id_detalle: 8, id_producto: 5, nombre_producto: "Éclair de Chocolate", cantidad: 4, precio_unitario: 3800, subtotal: 15200 },
      { id_detalle: 9, id_producto: 6, nombre_producto: "Mille-feuille de Vainilla", cantidad: 2, precio_unitario: 4500, subtotal: 9000 },
      { id_detalle: 10, id_producto: 7, nombre_producto: "Cheesecake Individual de Maracuyá", cantidad: 2, precio_unitario: 4800, subtotal: 9600 }
    ],
    pagos: [
      { id_pago: 5, metodo_pago: "TARJETA DEBITO", monto: 33800, fecha_pago: ISODate("2026-10-07") }
    ]
  },
  {
    _id: 5,
    fecha_pedido: ISODate("2026-10-10"),
    fecha_entrega: ISODate("2026-10-12"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "ENTREGADO",
    total_pedido: 60000,
    cliente: { id_cliente: 5, nombre: "Catalina Araya Díaz" },
    empleado: { id_empleado: 3, nombre: "Antonia Silva" },
    detalle: [
      { id_detalle: 11, id_producto: 2, nombre_producto: "Torta Tres Leches Premium", cantidad: 1, precio_unitario: 32000, subtotal: 32000 },
      { id_detalle: 12, id_producto: 16, nombre_producto: "Tarta de Limón Meringada", cantidad: 1, precio_unitario: 28000, subtotal: 28000 }
    ],
    pagos: [
      { id_pago: 6, metodo_pago: "TRANSFERENCIA", monto: 60000, fecha_pago: ISODate("2026-10-10") }
    ]
  },
  {
    _id: 6,
    fecha_pedido: ISODate("2026-10-14"),
    fecha_entrega: ISODate("2026-10-14"),
    tipo_entrega: "RETIRO",
    estado_pedido: "ENTREGADO",
    total_pedido: 37200,
    cliente: { id_cliente: 6, nombre: "Tomás Contreras Bravo" },
    empleado: { id_empleado: 4, nombre: "Diego Castillo" },
    detalle: [
      { id_detalle: 13, id_producto: 9, nombre_producto: "Macaron de Pistacho", cantidad: 6, precio_unitario: 1800, subtotal: 10800 },
      { id_detalle: 14, id_producto: 10, nombre_producto: "Macaron de Frambuesa", cantidad: 6, precio_unitario: 1800, subtotal: 10800 },
      { id_detalle: 15, id_producto: 8, nombre_producto: "Mousse de Chocolate", cantidad: 3, precio_unitario: 5200, subtotal: 15600 }
    ],
    pagos: [
      { id_pago: 7, metodo_pago: "EFECTIVO", monto: 37200, fecha_pago: ISODate("2026-10-14") }
    ]
  },
  {
    _id: 7,
    fecha_pedido: ISODate("2026-10-17"),
    fecha_entrega: ISODate("2026-10-20"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "ENTREGADO",
    total_pedido: 80900,
    cliente: { id_cliente: 7, nombre: "Francisca Núñez Ibarra" },
    empleado: { id_empleado: 1, nombre: "Isabella Moreno" },
    detalle: [
      { id_detalle: 16, id_producto: 4, nombre_producto: "Torta Selva Negra", cantidad: 1, precio_unitario: 35000, subtotal: 35000 },
      { id_detalle: 17, id_producto: 12, nombre_producto: "Petit Fours Surtidos (docena)", cantidad: 2, precio_unitario: 14500, subtotal: 29000 },
      { id_detalle: 18, id_producto: 20, nombre_producto: "Bombones de Praliné (caja de 12)", cantidad: 1, precio_unitario: 16900, subtotal: 16900 }
    ],
    pagos: [
      { id_pago: 8, metodo_pago: "TARJETA CREDITO", monto: 80900, fecha_pago: ISODate("2026-10-17") }
    ]
  },
  {
    _id: 8,
    fecha_pedido: ISODate("2026-10-21"),
    fecha_entrega: ISODate("2026-10-23"),
    tipo_entrega: "RETIRO",
    estado_pedido: "ENTREGADO",
    total_pedido: 41200,
    cliente: { id_cliente: 8, nombre: "Ignacio Valdés Correa" },
    empleado: { id_empleado: 4, nombre: "Diego Castillo" },
    detalle: [
      { id_detalle: 19, id_producto: 17, nombre_producto: "Tarta de Frutos Rojos", cantidad: 1, precio_unitario: 30000, subtotal: 30000 },
      { id_detalle: 20, id_producto: 13, nombre_producto: "Croissant de Mantequilla", cantidad: 4, precio_unitario: 2800, subtotal: 11200 }
    ],
    pagos: [
      { id_pago: 9, metodo_pago: "TARJETA DEBITO", monto: 41200, fecha_pago: ISODate("2026-10-21") }
    ]
  },
  {
    _id: 9,
    fecha_pedido: ISODate("2026-10-24"),
    fecha_entrega: ISODate("2026-10-26"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "LISTO",
    total_pedido: 84700,
    cliente: { id_cliente: 1, nombre: "Valentina Rojas Soto" },
    empleado: { id_empleado: 3, nombre: "Antonia Silva" },
    detalle: [
      { id_detalle: 21, id_producto: 1, nombre_producto: "Torta Ópera", cantidad: 1, precio_unitario: 38000, subtotal: 38000 },
      { id_detalle: 22, id_producto: 20, nombre_producto: "Bombones de Praliné (caja de 12)", cantidad: 2, precio_unitario: 16900, subtotal: 33800 },
      { id_detalle: 23, id_producto: 19, nombre_producto: "Trufas Belgas (caja de 9)", cantidad: 1, precio_unitario: 12900, subtotal: 12900 }
    ],
    pagos: [
      { id_pago: 10, metodo_pago: "TRANSFERENCIA", monto: 40000, fecha_pago: ISODate("2026-10-24") }
    ]
  },
  {
    _id: 10,
    fecha_pedido: ISODate("2026-10-27"),
    fecha_entrega: ISODate("2026-10-29"),
    tipo_entrega: "RETIRO",
    estado_pedido: "EN PREPARACION",
    total_pedido: 75600,
    cliente: { id_cliente: 2, nombre: "Matías Fernández Lagos" },
    empleado: { id_empleado: 4, nombre: "Diego Castillo" },
    detalle: [
      { id_detalle: 24, id_producto: 3, nombre_producto: "Torta Red Velvet", cantidad: 1, precio_unitario: 36000, subtotal: 36000 },
      { id_detalle: 25, id_producto: 11, nombre_producto: "Caja de 12 Macarons Surtidos", cantidad: 2, precio_unitario: 19800, subtotal: 39600 }
    ],
    pagos: [
      { id_pago: 11, metodo_pago: "TRANSFERENCIA", monto: 37800, fecha_pago: ISODate("2026-10-27") }
    ]
  },
  {
    _id: 11,
    fecha_pedido: ISODate("2026-10-29"),
    fecha_entrega: ISODate("2026-11-02"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "EN PREPARACION",
    total_pedido: 86800,
    cliente: { id_cliente: 3, nombre: "Camila Herrera Pinto" },
    empleado: { id_empleado: 1, nombre: "Isabella Moreno" },
    detalle: [
      { id_detalle: 26, id_producto: 2, nombre_producto: "Torta Tres Leches Premium", cantidad: 2, precio_unitario: 32000, subtotal: 64000 },
      { id_detalle: 27, id_producto: 5, nombre_producto: "Éclair de Chocolate", cantidad: 6, precio_unitario: 3800, subtotal: 22800 }
    ],
    pagos: [
      { id_pago: 12, metodo_pago: "TARJETA CREDITO", monto: 86800, fecha_pago: ISODate("2026-10-29") }
    ]
  },
  {
    _id: 12,
    fecha_pedido: ISODate("2026-10-30"),
    fecha_entrega: ISODate("2026-11-04"),
    tipo_entrega: "DELIVERY",
    estado_pedido: "PENDIENTE",
    total_pedido: 73800,
    cliente: { id_cliente: 5, nombre: "Catalina Araya Díaz" },
    empleado: { id_empleado: 4, nombre: "Diego Castillo" },
    detalle: [
      { id_detalle: 28, id_producto: 4, nombre_producto: "Torta Selva Negra", cantidad: 1, precio_unitario: 35000, subtotal: 35000 },
      { id_detalle: 29, id_producto: 16, nombre_producto: "Tarta de Limón Meringada", cantidad: 1, precio_unitario: 28000, subtotal: 28000 },
      { id_detalle: 30, id_producto: 9, nombre_producto: "Macaron de Pistacho", cantidad: 6, precio_unitario: 1800, subtotal: 10800 }
    ],
    pagos: []
  },
  {
    _id: 13,
    fecha_pedido: ISODate("2026-10-28"),
    fecha_entrega: null,
    tipo_entrega: "RETIRO",
    estado_pedido: "CANCELADO",
    total_pedido: 9600,
    cliente: { id_cliente: 6, nombre: "Tomás Contreras Bravo" },
    empleado: { id_empleado: 3, nombre: "Antonia Silva" },
    detalle: [
      { id_detalle: 31, id_producto: 7, nombre_producto: "Cheesecake Individual de Maracuyá", cantidad: 2, precio_unitario: 4800, subtotal: 9600 }
    ],
    pagos: []
  }
]);

// ---- compras: 6 documentos ----
aurum.compras.deleteMany({});
aurum.compras.insertMany([
  {
    _id: 1,
    fecha_compra: ISODate("2026-09-26"),
    total: 547000,
    proveedor: { id_proveedor: 1, nombre: "Molinos del Sur Ltda." },
    detalle: [
      { id_det_compra: 1, id_materia: 1, nombre: "Harina de trigo", cantidad: 200, costo_unitario: 1100 },
      { id_det_compra: 2, id_materia: 2, nombre: "Azúcar granulada", cantidad: 150, costo_unitario: 1300 },
      { id_det_compra: 3, id_materia: 3, nombre: "Azúcar flor", cantidad: 60, costo_unitario: 2200 }
    ]
  },
  {
    _id: 2,
    fecha_compra: ISODate("2026-09-27"),
    total: 1578000,
    proveedor: { id_proveedor: 2, nombre: "Lácteos Premium Andes" },
    detalle: [
      { id_det_compra: 4, id_materia: 4, nombre: "Mantequilla sin sal", cantidad: 80, costo_unitario: 9500 },
      { id_det_compra: 5, id_materia: 7, nombre: "Crema de leche 35%", cantidad: 60, costo_unitario: 5200 },
      { id_det_compra: 6, id_materia: 13, nombre: "Queso crema", cantidad: 40, costo_unitario: 7500 },
      { id_det_compra: 7, id_materia: 6, nombre: "Leche entera", cantidad: 100, costo_unitario: 1100 },
      { id_det_compra: 8, id_materia: 19, nombre: "Leche condensada", cantidad: 20, costo_unitario: 4800 }
    ]
  },
  {
    _id: 3,
    fecha_compra: ISODate("2026-09-28"),
    total: 1080000,
    proveedor: { id_proveedor: 3, nombre: "Chocolates Finos Cordillera" },
    detalle: [
      { id_det_compra: 9, id_materia: 8, nombre: "Chocolate negro 70%", cantidad: 50, costo_unitario: 18000 },
      { id_det_compra: 10, id_materia: 9, nombre: "Cacao en polvo", cantidad: 15, costo_unitario: 12000 }
    ]
  },
  {
    _id: 4,
    fecha_compra: ISODate("2026-09-29"),
    total: 108000,
    proveedor: { id_proveedor: 4, nombre: "Granja Los Aromos" },
    detalle: [
      { id_det_compra: 11, id_materia: 5, nombre: "Huevos", cantidad: 600, costo_unitario: 180 }
    ]
  },
  {
    _id: 5,
    fecha_compra: ISODate("2026-09-29"),
    total: 673000,
    proveedor: { id_proveedor: 5, nombre: "Frutas del Valle SpA" },
    detalle: [
      { id_det_compra: 12, id_materia: 14, nombre: "Frambuesas", cantidad: 25, costo_unitario: 9000 },
      { id_det_compra: 13, id_materia: 15, nombre: "Pulpa de maracuyá", cantidad: 20, costo_unitario: 6500 },
      { id_det_compra: 14, id_materia: 16, nombre: "Limones", cantidad: 30, costo_unitario: 2200 },
      { id_det_compra: 15, id_materia: 17, nombre: "Manzanas verdes", cantidad: 40, costo_unitario: 1800 },
      { id_det_compra: 16, id_materia: 23, nombre: "Cerezas en licor", cantidad: 15, costo_unitario: 12000 }
    ]
  },
  {
    _id: 6,
    fecha_compra: ISODate("2026-09-30"),
    total: 1444000,
    proveedor: { id_proveedor: 6, nombre: "Importadora Gourmet Santiago" },
    detalle: [
      { id_det_compra: 17, id_materia: 11, nombre: "Pistacho molido", cantidad: 10, costo_unitario: 45000 },
      { id_det_compra: 18, id_materia: 10, nombre: "Almendra molida", cantidad: 30, costo_unitario: 16000 },
      { id_det_compra: 19, id_materia: 12, nombre: "Esencia de vainilla", cantidad: 1500, costo_unitario: 30 },
      { id_det_compra: 20, id_materia: 22, nombre: "Praliné de avellana", cantidad: 12, costo_unitario: 21000 },
      { id_det_compra: 21, id_materia: 21, nombre: "Café molido", cantidad: 8, costo_unitario: 16000 },
      { id_det_compra: 22, id_materia: 20, nombre: "Gelatina sin sabor", cantidad: 3, costo_unitario: 14000 },
      { id_det_compra: 23, id_materia: 18, nombre: "Levadura fresca", cantidad: 6, costo_unitario: 4500 },
      { id_det_compra: 24, id_materia: 24, nombre: "Colorante rojo alimentario", cantidad: 500, costo_unitario: 40 }
    ]
  }
]);

// ---- movimientos_inventario: 42 documentos ----
aurum.movimientos_inventario.deleteMany({});
aurum.movimientos_inventario.insertMany([
  { _id: 1, tipo_movimiento: "ENTRADA", cantidad: 200, fecha_movimiento: ISODate("2026-09-26"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 1, id_materia: 1 },
  { _id: 2, tipo_movimiento: "ENTRADA", cantidad: 150, fecha_movimiento: ISODate("2026-09-26"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 1, id_materia: 2 },
  { _id: 3, tipo_movimiento: "ENTRADA", cantidad: 60, fecha_movimiento: ISODate("2026-09-26"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 1, id_materia: 3 },
  { _id: 4, tipo_movimiento: "ENTRADA", cantidad: 80, fecha_movimiento: ISODate("2026-09-27"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 2, id_materia: 4 },
  { _id: 5, tipo_movimiento: "ENTRADA", cantidad: 60, fecha_movimiento: ISODate("2026-09-27"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 2, id_materia: 7 },
  { _id: 6, tipo_movimiento: "ENTRADA", cantidad: 40, fecha_movimiento: ISODate("2026-09-27"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 2, id_materia: 13 },
  { _id: 7, tipo_movimiento: "ENTRADA", cantidad: 100, fecha_movimiento: ISODate("2026-09-27"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 2, id_materia: 6 },
  { _id: 8, tipo_movimiento: "ENTRADA", cantidad: 20, fecha_movimiento: ISODate("2026-09-27"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 2, id_materia: 19 },
  { _id: 9, tipo_movimiento: "ENTRADA", cantidad: 50, fecha_movimiento: ISODate("2026-09-28"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 3, id_materia: 8 },
  { _id: 10, tipo_movimiento: "ENTRADA", cantidad: 15, fecha_movimiento: ISODate("2026-09-28"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 3, id_materia: 9 },
  { _id: 11, tipo_movimiento: "ENTRADA", cantidad: 600, fecha_movimiento: ISODate("2026-09-29"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 4, id_materia: 5 },
  { _id: 12, tipo_movimiento: "ENTRADA", cantidad: 25, fecha_movimiento: ISODate("2026-09-29"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 5, id_materia: 14 },
  { _id: 13, tipo_movimiento: "ENTRADA", cantidad: 20, fecha_movimiento: ISODate("2026-09-29"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 5, id_materia: 15 },
  { _id: 14, tipo_movimiento: "ENTRADA", cantidad: 30, fecha_movimiento: ISODate("2026-09-29"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 5, id_materia: 16 },
  { _id: 15, tipo_movimiento: "ENTRADA", cantidad: 40, fecha_movimiento: ISODate("2026-09-29"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 5, id_materia: 17 },
  { _id: 16, tipo_movimiento: "ENTRADA", cantidad: 15, fecha_movimiento: ISODate("2026-09-29"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 5, id_materia: 23 },
  { _id: 17, tipo_movimiento: "ENTRADA", cantidad: 10, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 11 },
  { _id: 18, tipo_movimiento: "ENTRADA", cantidad: 30, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 10 },
  { _id: 19, tipo_movimiento: "ENTRADA", cantidad: 1500, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 12 },
  { _id: 20, tipo_movimiento: "ENTRADA", cantidad: 12, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 22 },
  { _id: 21, tipo_movimiento: "ENTRADA", cantidad: 8, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 21 },
  { _id: 22, tipo_movimiento: "ENTRADA", cantidad: 3, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 20 },
  { _id: 23, tipo_movimiento: "ENTRADA", cantidad: 6, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 18 },
  { _id: 24, tipo_movimiento: "ENTRADA", cantidad: 500, fecha_movimiento: ISODate("2026-09-30"), observacion: "Entrada histórica por compra", id_pedido: null, id_compra: 6, id_materia: 24 },
  { _id: 25, tipo_movimiento: "SALIDA", cantidad: 0.25, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 2 },
  { _id: 26, tipo_movimiento: "SALIDA", cantidad: 0.24, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 3 },
  { _id: 27, tipo_movimiento: "SALIDA", cantidad: 0.3, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 4 },
  { _id: 28, tipo_movimiento: "SALIDA", cantidad: 14, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 5 },
  { _id: 29, tipo_movimiento: "SALIDA", cantidad: 0.2, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 7 },
  { _id: 30, tipo_movimiento: "SALIDA", cantidad: 0.48, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 8 },
  { _id: 31, tipo_movimiento: "SALIDA", cantidad: 0.494, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 10 },
  { _id: 32, tipo_movimiento: "SALIDA", cantidad: 0.04, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 11 },
  { _id: 33, tipo_movimiento: "SALIDA", cantidad: 0.06, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 14 },
  { _id: 34, tipo_movimiento: "SALIDA", cantidad: 0.03, fecha_movimiento: ISODate("2026-10-01"), observacion: "Consumo histórico según receta", id_pedido: 1, id_compra: null, id_materia: 21 },
  { _id: 35, tipo_movimiento: "SALIDA", cantidad: 1, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 1 },
  { _id: 36, tipo_movimiento: "SALIDA", cantidad: 0.14, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 2 },
  { _id: 37, tipo_movimiento: "SALIDA", cantidad: 0.5, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 4 },
  { _id: 38, tipo_movimiento: "SALIDA", cantidad: 2, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 5 },
  { _id: 39, tipo_movimiento: "SALIDA", cantidad: 0.3, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 6 },
  { _id: 40, tipo_movimiento: "SALIDA", cantidad: 0.08, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 8 },
  { _id: 41, tipo_movimiento: "SALIDA", cantidad: 0.06, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 10 },
  { _id: 42, tipo_movimiento: "SALIDA", cantidad: 0.05, fecha_movimiento: ISODate("2026-10-02"), observacion: "Consumo histórico según receta", id_pedido: 2, id_compra: null, id_materia: 18 }
]);

print("Carga terminada. Documentos por coleccion:");
["clientes","empleados","proveedores","materias_primas","productos","pedidos","compras","movimientos_inventario"]
  .forEach(c => print("  " + c + ": " + aurum[c].countDocuments()));
