const express = require("express");
const { validarProducto } = require("../middleware/productos");
const { validarCambioProducto } = require("../middleware/cambios-productos");
function crearRouterProductosApi(controlador) {
  const router = express.Router();
  router.get("/", controlador.listarApi);
  router.get("/:id", controlador.obtenerApi);
  router.post("/", validarProducto, controlador.crearApi);
  router.put("/:id", validarCambioProducto, controlador.reemplazarApi);
  router.patch("/:id", validarCambioProducto, controlador.actualizarApi);
  router.delete("/:id", controlador.eliminarApi);
  return router;
}
module.exports = { crearRouterProductosApi };
