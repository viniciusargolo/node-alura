import mongoose from "mongoose";

const livroSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  titulo: { 
    type: mongoose.Schema.Types.String, 
    required: [true, "O título do livro é obrigatório"] 
  },
  editora: { 
    type: mongoose.Schema.Types.String, 
    required: [true, "A editora do livro é obrigatória"] 
  },
  preco: { type: mongoose.Schema.Types.Double },
  paginas: { type: mongoose.Schema.Types.Number }, 
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "autor",
    required: [true, "O(a) autor(a) do livro é obrigatório"]
  },
}, { versionKey: false });

const livro = mongoose.model("livros", livroSchema);

export default livro;