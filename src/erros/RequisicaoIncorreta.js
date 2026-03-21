import ErroBase from "./ErroBase.js";

class RequisicaoIncorreta extends ErroBase {
  constructor(messagem = "Requisição incorreta. Verifique os dados enviados") {
    super(messagem, 400);
  }
}

export default RequisicaoIncorreta;