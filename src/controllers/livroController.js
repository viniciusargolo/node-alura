import { livro } from "../models/index.js";
import { autor } from "../models/index.js";
import NaoEncontrado from "../erros/NaoEncontrado.js";
import RequisicaoIncorreta from "../erros/RequisicaoIncorreta.js";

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
      let { limite = 5, pagina = 1, ordenacao = "_id:-1" } = req.query;

      let [campoOrdenacao, ordem] = ordenacao.split(":");

      limite = parseInt(limite);
      pagina = parseInt(pagina);
      ordem = parseInt(ordem);


      if (limite > 0 && pagina > 0) {

        
        const livroResultado = await livro.find()
          .sort({ [campoOrdenacao]: ordem })
          .skip((pagina - 1) * limite)
          .limit(limite)
          .populate("autor")
          .exec();
        
        res.status(200).json({ message: "Lista de livros", livroResultado });
      } else {
        next(new RequisicaoIncorreta("Os parâmetros de limite e página devem ser números positivos."));
      }
    } 
    catch (error) {
      next(error);
    }
  } 

  static async listarLivrosPorFiltro(req, res, next) {
    try {

      const busca = await processaBusca(req.query);

      if (busca !== null) {
        const lista = await livro
          .find(busca)
          .populate("autor");
          
        res.status(200).send(lista);
      } else {
        res.status(200).send([]);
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

async function processaBusca(parametros) {
  const { editora, titulo, minPreco, maxPreco, minPaginas, maxPaginas, nomeAutor } = parametros;
    
  let busca = {};

  if (editora) busca.editora = editora;
  if (titulo) busca.titulo = { $regex: titulo, $options: "i" };
  if (minPaginas) busca.paginas = { ...busca.paginas, $gte: minPaginas };
  if (maxPaginas) busca.paginas = { ...busca.paginas, $lte: maxPaginas };
  if (minPreco) busca.preco = { ...busca.preco, $gte: minPreco };
  if (maxPreco) busca.preco = { ...busca.preco, $lte: maxPreco };
  
  if(nomeAutor) {
    const autorEncontrado = await autor.findOne({ nome: { $regex: nomeAutor, $options: "i" } });
    
    if (autorEncontrado !== null) {
      busca.autor = autorEncontrado._id;
    } else {
      busca = null;
    }
  }

  // outra forma de filtrar pelo minPaginas ou maxPaginas seria:
  // if (minPaginas || maxPaginas) {
  //   busca.paginas = {};
  //   if (minPaginas) busca.paginas.$gte = minPaginas;
  //   if (maxPaginas) busca.paginas.$lte = maxPaginas;
  // }

  return busca;
}

export default LivroController;
