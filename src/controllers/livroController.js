import livro from "../models/Livro.js";
import { autor } from "../models/Autor.js";

class LivroController {
  static async listarLivros(req, res) {
    try {
      const listaLivros = await livro.find({});
      res.status(200).json({ message: "Lista de livros", listaLivros});
    } catch (error) {
      return res.status(500).json({ message: "Não consegui listar todos os livros. Erro interno!", error });
    }
  } 

  static async listarLivrosPorEditora(req, res) {
    const editora = req.query.editora;
    try {
      if (editora) {
        const listaLivrosPorEditora = await livro.find({ editora });
        res.status(200).json({ message: `Lista de livros da editora ${editora}`, listaLivrosPorEditora});
      }
    } 
    catch (error) {
      return res.status(500).json({ message: "Não consegui listar os livros dessa editora. Erro interno!", error });
    }
  }

  static async listarLivroPorId(req, res) {
    try {
      const livroId = req.params.id;
      const livroEncontrado = await livro.findById(livroId);
      res.status(200).json({ message: "Livro encontrado", livroEncontrado });
    } 
    catch (error) {
      return res.status(500).json({ message: "Não consegui listar o livro com esse ID. Erro interno!", error });
    }
  } 

  static async atualizarLivro(req, res) {
    try {
      const livroId = req.params.id;
      await livro.findByIdAndUpdate(livroId, req.body);
      res.status(200).json({ message: "Livro atualizado com sucesso." });
    } 
    catch (error) {
      return res.status(500).json({ message: "Não consegui atualizar o livro. Erro interno!", error });
    }
  } 

  static async cadastrarLivro(req, res) {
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
      res.status(500).json({ message: "Não consegui cadastrar o livro. Erro interno!", error });
    }
  }

  static async deletarLivro(req, res) {
    try {
      await livro.findByIdAndDelete(req.params.id);
      res.status(204).send();
    } 
    catch (error) {
      res.status(500).json({ message: "Não consegui deletar o livro. Erro interno!", error });
    }
  }
}

export default LivroController;
