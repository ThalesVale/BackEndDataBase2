import mysql from "mysql2/promise";
// ============================
//  Conexão com o MariaDB
// ============================
const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "dbschool",
  port: 3306,
});

console.log("✅ Conectado ao banco de dados dbschool!");

export default db