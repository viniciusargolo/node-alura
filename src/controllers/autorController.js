// import mongoose from "mongoose";
import { autor } from "../models/Autor.js";

class AutorController {
  static async listarAutores(req, res, next) {
    try {
      const listaAutores = await autor.find({});
      res.status(200).json({ message: "Lista de Autores", listaAutores});
    } 
    catch (error) {
      next(error);
    }
  } 

  static async listarAutorPorId(req, res, next) {
    try {
      const autorId = req.params.id;
      const autorEncontrado = await autor.findById(autorId);

      if(autorEncontrado !== null) {
        res.status(200).json({ message: "Autor encontrado", autorEncontrado });
      } else {
        res.status(404).json({ message: "Não encontrei um autor com esse ID" });
      }
    } 
    catch (error) {
      next(error);
    }
  } 

  static async atualizarAutor(req, res, next) {
    try {
      const autorId = req.params.id;
      await autor.findByIdAndUpdate(autorId, req.body);
      res.status(200).json({ message: "Autor atualizado com sucesso." });
    } 
    catch (error) {
      next(error);
    }
  } 

  static async cadastrarAutor(req, res, next) {
    try {
      const novoAutor = await autor.create(req.body);
      res.status(201).json({ message: "Autor cadastrado com sucesso", autor: novoAutor });
    } 
    catch (error) {
      next(error);
    }
  }

  static async deletarAutor(req, res, next) {
    try {
      await autor.findByIdAndDelete(req.params.id);
      res.status(204).send();
    } 
    catch (error) {
      next(error);
    }
  }
}

export default AutorController;
