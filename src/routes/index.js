import express from "express";
import livros from "./livrosRoutes.js";
import autores from "./autoresRoutes.js";

const routes = (app) => {
  app.route("/").get((req, res) => res.status(200).send("Curso Node.js"));

  const modules = [livros, autores];

  app.use(express.json(), modules);
};

export default routes;