import express from "express";
import AutorController from "../controllers/autorController.js";

const routes = express.Router();

routes.get("/autores/:id", AutorController.listarAutorPorId);
routes.get("/autores", AutorController.listarAutores);
routes.patch("/autores/:id", AutorController.atualizarAutor);
routes.delete("/autores/:id", AutorController.deletarAutor);
routes.post("/autores", AutorController.cadastrarAutor);

export default routes;
