import { livro } from "../models/index.js";
import { autor } from "../models/index.js";
import RequisicaoIncorreta from "../erros/RequisicaoIncorreta.js";
import NaoEncontrado from "../erros/NaoEncontrado.js";

class LivroController {

  static async cadastrarLivro(req, res, next) {
    const novoLivro = req.body;
    try {
      const autorEncontrado = await autor.findById(novoLivro.autor);
      const livroCompleto = {
        ...novoLivro, autor: { ...autorEncontrado._doc }
      };
      const livroCriado = await livro.create(livroCompleto);
      res.status(201).json({ message: "Livro cadastrado com sucesso", livro: livroCriado });
    } 
    catch (error) {
      next(error);
    }
  }

  static async listarLivros(req, res, next) {
    try {
      const livroResultado = await livro.find()
        .populate("autor")
        .exec();
      res.status(200).json({ message: "Lista de livros", livroResultado });
    } 
    catch (error) {
      next(error);
    }
  } 

  static async listarLivrosPorEditora(req, res, next) {
    const editora = req.query.editora;
    try {
      if (editora) {
        const listaLivrosPorEditora = await livro.find({ editora });
        res.status(200).json({ message: `Lista de livros da editora ${editora}`, listaLivrosPorEditora});
      }
      else {
        next(new RequisicaoIncorreta("O parâmetro 'editora' é obrigatório para esta busca."));
      }
    } 
    catch (error) {
      next(error);
    }
  }

  static async listarLivroPorId(req, res, next) {
    try {
      const livroId = req.params.id;

      if(!livroId) {
        return res.status(400).json({ message: "Erro: ID do livro não fornecido." });
      }

      const livroEncontrado = await livro.findById(livroId);
      if (livroEncontrado !== null) {
        res.status(200).json({ message: "Livro encontrado", livroEncontrado });
      } else {
        next(new NaoEncontrado("Não encontrei um livro com esse ID"));
      }
    } 
    catch (error) {
      next(error);
    }
  } 

  static async atualizarLivro(req, res, next) {
    try {
      const livroId = req.params.id;

      if(!livroId) {
        return res.status(400).json({ message: "Erro: ID do livro não fornecido." });
      }
      const livroAtualizado = await livro.findByIdAndUpdate(
        livroId, 
        { $set: req.body },
      );
      if(livroAtualizado !== null) {
        res.status(200).json({ message: "Livro atualizado com sucesso." });
      } else {
        next(new NaoEncontrado("Não encontrei um livro com esse ID"));
      }
    } 
    catch (error) {
      next(error);
    }
  } 
 
  static async deletarLivro(req, res, next) {
    try {
      const livroId = req.params.id;
      if(!livroId) {
        return res.status(400).json({ message: "Erro: ID do livro não fornecido." });
      }

      const livroEncontrado = await livro.findByIdAndDelete(livroId);

      if(livroEncontrado !== null) {
        res.status(204).send();
      } else {
        next(new NaoEncontrado("Não encontrei um livro com esse ID"));
      }
    } 
    catch (error) {
      next(error);
    }
  }
}

export default LivroController;
