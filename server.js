const express = require("express");
const oracledb = require("oracledb");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const dbConfig = {
  user: "SYSTEM",
  password: "12345678",
  connectString: "localhost/XEPDB1"
};

app.post("/insert", async (req, res) => {
  const { id, nombre, apellido, edad } = req.body;

  try {
    const connection = await oracledb.getConnection(dbConfig);

    await connection.execute(
      `INSERT INTO EMPLEADO (ID, NOMBRE, APELLIDO, EDAD)
       VALUES (:id, :nombre, :apellido, :edad)`,
      [id, nombre, apellido, edad],
      { autoCommit: true }
    );

    res.send("Registro insertado correctamente");
    connection.close();
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get("/empleados", async (req, res) => {
  try {
    const connection = await oracledb.getConnection(dbConfig);

    const result = await connection.execute(
      `SELECT ID, NOMBRE, APELLIDO, EDAD FROM EMPLEADO`,
      [],
      { outFormat: oracledb.OUT_FORMAT_OBJECT }
    );

    res.json(result.rows);
    connection.close();
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.put("/update", async (req, res) => {
  const { id, nombre, apellido, edad } = req.body;

  try {
    const connection = await oracledb.getConnection(dbConfig);

    await connection.execute(
      `UPDATE EMPLEADO 
       SET NOMBRE = :nombre,
           APELLIDO = :apellido,
           EDAD = :edad
       WHERE ID = :id`,
      [nombre, apellido, edad, id],
      { autoCommit: true }
    );

    res.send("Registro actualizado");
    connection.close();
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.delete("/delete/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const connection = await oracledb.getConnection(dbConfig);

    await connection.execute(
      `DELETE FROM EMPLEADO WHERE ID = :id`,
      [id],
      { autoCommit: true }
    );

    res.send("Registro eliminado");
    connection.close();
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});
