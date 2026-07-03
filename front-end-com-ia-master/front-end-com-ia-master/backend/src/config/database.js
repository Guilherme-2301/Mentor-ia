import { Sequelize } from "sequelize";
import path from "path";
import { fileURLToPath } from "url";

// Configuração para descobrir a pasta atual de forma segura
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sequelize = new Sequelize({
  dialect: "sqlite",
  // Isso força o banco a ficar fixo e exato dentro da pasta 'backend'
  storage: path.resolve(__dirname, "../../database.sqlite"),
  logging: false,
});

export default sequelize;