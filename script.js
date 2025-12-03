function insertar() {
  fetch("http://localhost:3000/insert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: document.getElementById("id").value,
      nombre: document.getElementById("nombre").value,
      apellido: document.getElementById("apellido").value,
      edad: document.getElementById("edad").value
    })
  })
  .then(res => res.text())
  .then(data => mostrar(data));
}

function actualizar() {
  fetch("http://localhost:3000/insert", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: document.getElementById("id").value,
      nombre: document.getElementById("nombre").value,
      apellido: document.getElementById("apellido").value,
      edad: document.getElementById("edad").value
    })
  })
  .then(res => res.text())
  .then(data => mostrar(data));
}

function eliminar() {
  let id = document.getElementById("id").value;
  fetch("/delete/" + id, { method: "DELETE" })
    .then(res => res.text())
    .then(data => mostrar(data));
}

function consultar() {
  fetch("http://localhost:3000/insert")
    .then(res => res.json())
    .then(data => mostrar(JSON.stringify(data, null, 2)));
}

function mostrar(msg) {
  document.getElementById("result").textContent = msg;
}
