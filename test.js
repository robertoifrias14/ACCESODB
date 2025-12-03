const oracledb = require("oracledb");

async function testConnection() {
  try {
    const conn = await oracledb.getConnection({
      user: "SYSTEM",          // <-- cambia esto si usas otro usuario
      password: "12345678", // <-- cambia esto
      connectString: "localhost/XEPDB1" // Para Oracle XE 18/21
    });

    console.log("Conectado correctamente a Oracle!");
    await conn.close();
  } catch (err) {
    console.error("Error al conectar:", err);
  }
}

testConnection();
