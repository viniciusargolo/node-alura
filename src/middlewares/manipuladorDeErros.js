import mongoose from "mongoose";
import ErroBase from "../erros/ErroBase.js";
import RequisicaoIncorreta from "../erros/RequisicaoIncorreta.js";
import ErroValidacao from "../erros/ErroValidacao.js";
import NaoEncontrado from "../erros/NaoEncontrado.js";

// eslint-disable-next-line no-unused-vars
export default function manipuladorDeErros(error, req, res, next) {
  if(error instanceof mongoose.Error.CastError) {
    return new RequisicaoIncorreta().enviarReposta(res);
  } 
  else if(error instanceof mongoose.Error.ValidationError) {
    return new ErroValidacao(error).enviarReposta(res);
  }
  else if (error instanceof NaoEncontrado) {
    return error.enviarReposta(res);
  }
  else { 
    return new ErroBase().enviarReposta(res);
  }
}