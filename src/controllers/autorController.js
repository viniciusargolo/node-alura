import { autor } from "../models/index.js";
import NaoEncontrado from "../erros/NaoEncontrado.js";

class AutorController {

  static async cadastrarAutor(req, res, next) {
    try {
      const novoAutor = await autor.create(req.body);
      res.status(201).json({ message: "Autor cadastrado com sucesso", autor: novoAutor });
    } 
    catch (error) {
      next(error);
    }
  }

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
        next(new NaoEncontrado("Não encontrei um autor com esse ID"));
      }
    } 
    catch (error) {
      next(error);
    }
  } 

  static async atualizarAutor(req, res, next) {
    try {
      const autorId = req.params.id;
      const { nome, nacionalidade } = req.body;

      if(!autorId) {
        return res.status(400).json({ message: "Erro: ID do autor não fornecido." });
      }

      if(!nome && !nacionalidade) {
        return res.status(400).json({ message: "Erro: Dados para alteração não identificados." });
      }

      const atualizacao = {};

      if(nome) atualizacao.nome = nome;
      if(nacionalidade) atualizacao.nacionalidade = nacionalidade;
      
      const autorEncontrado = await autor.findByIdAndUpdate(
        autorId, 
        { $set: atualizacao }, 
        { new: true },
        { runValidators: true }
      );

      if(autorEncontrado !== null) {
        res.status(200).json({ message: "Autor atualizado com sucesso." });
      } else {
        next(new NaoEncontrado("Não encontrei um autor com esse ID"));
      }
    } 
    catch (error) {
      next(error);
    }
  } 

  static async deletarAutor(req, res, next) {
    try {
      const autorId = req.params.id;
      if(!autorId) {
        return res.status(400).json({ message: "Erro: ID do autor não fornecido." });
      }

      const autorEncontrado = await autor.findByIdAndDelete(autorId);
      if(autorEncontrado !== null) {
        res.status(204).send();
      } else {
        next(new NaoEncontrado("Não encontrei um autor com esse ID"));
      }
    } 
    catch (error) {
      next(error);
    }
  }
}

export default AutorController;
