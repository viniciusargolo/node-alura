class ErroBase extends Error {
  constructor(messagem = "Erro interno do servidor", statusCode = 500) {
    super(messagem);
    this.messagem = messagem;
    this.statusCode = statusCode;
  }

  enviarReposta(res) {
    res.status(this.statusCode).send({
      messagem: this.messagem,    
      status: this.statusCode,
    });
  }

}

export default ErroBase;