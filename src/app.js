import express from "express";
import conectaNaDatabase from "./config/dbConnect.js";
import routes from "./routes/index.js";
import manipuladorDeErros from "./middlewares/manipuladorDeErros.js";
import manipulador404 from "./middlewares/manipulador404.js";
import cors from "cors";

const app = express();
app.use(cors());

  
const conexao = await conectaNaDatabase();

conexao.on("error", (erro) => {
  console.error("🔴 Erro contínuo na conexão com o MongoDB:", erro);
});

conexao.once("open", () => {
  console.log("Conexão estabelecida com sucesso.");
});

routes(app);

app.use(manipulador404);
app.use(manipuladorDeErros);


export default app;
