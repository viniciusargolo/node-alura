import mongoose from "mongoose";

const livroSchema = new mongoose.Schema({
  id: { type: mongoose.Schema.Types.ObjectId },
  titulo: { 
    type: mongoose.Schema.Types.String,
    unique: true,
    required: [true, "O título do livro é obrigatório"],
  },
  editora: { 
    type: mongoose.Schema.Types.String, 
    required: [true, "A editora do livro é obrigatória"],
    enum: {
      values: ["VNCS", "Casa do Código", "Alura"],
      message: "A editora {VALUE} é inválida"
    }
  },
  preco: { type: mongoose.Schema.Types.Double },
  paginas: { 
    type: mongoose.Schema.Types.Number,
    validate: {
      validator: (valor) => {
        return valor >= 20 && valor <= 2000;
      },
      message: "O número de páginas deve ser entre 20 e 2000"
    } 
  }, 
  autor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "autor",
    required: [true, "O(a) autor(a) do livro é obrigatório"]
  },
}, { versionKey: false });

const livro = mongoose.model("livros", livroSchema);

export default livro;