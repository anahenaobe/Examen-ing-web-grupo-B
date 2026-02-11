<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>EXAMEN WEB 1.1</title>

<style>
:root { 
  --bg: #EECCFF; 
  --card: #ffffff; 
  --text: #111827; 
  --muted: #6b7280; 
  --primary: #CC66FF; 
  --danger: #dc2626; 
  --ok: #16a34a; 
  --space: 16px; 
  --radius: 12px; 
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  display: flex;
  justify-content: center;
  padding: var(--space);
}

.container {
  width: 100%;
  max-width: 500px;
}

.card {
  background: var(--card);
  padding: var(--space);
  border-radius: var(--radius);
  margin-bottom: var(--space);
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
}

h1 {
  text-align: center;
}

input {
  width: 100%;
  padding: 8px;
  margin-bottom: 10px;
  border-radius: var(--radius);
  border: 1px solid #ccc;
}

button {
  padding: 10px 14px;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  background: var(--primary);
  color: white;
  margin-right: 8px;
  transition: 0.2s;
}

button:hover {
  opacity: 0.8;
}

#resetBtn {
  background: var(--danger);
}

.success {
  color: var(--ok);
}

.error {
  color: var(--danger);
}

ul {
  padding-left: 20px;
}

footer {
  text-align: center;
  font-size: 14px;
  color: var(--muted);
  margin-top: var(--space);
}
</style>
</head>

<body>

<div class="container">

  <h1>EXAMEN WEB 1.1</h1>

  <div class="card">
    <input type="text" placeholder="Primer Nombre">
    <button id="clickBtn">Click</button>
    <button id="resetBtn">Reiniciar</button>
  </div>

  <div class="card">
    <p id="total">Total: 0</p>
    <ul id="log"></ul>
    <p id="message"></p>
  </div>

  <footer id="footer">
    Entrega: WEB-01 | Grupo: ___ | Código: ___
  </footer>

</div>

<script>
let total = 0;
let log = [];

function init() {
  document.getElementById("clickBtn").addEventListener("click", addClick);
  document.getElementById("resetBtn").addEventListener("click", resetAll);

  // Footer completado desde JS
  const grupo = "SC01";
  const codigo = "1040033706";
  document.getElementById("footer").textContent =
    `Entrega: WEB-01 | Grupo: ${grupo} | Código: ${codigo}`;
}

function addClick() {
  total++;
  log.push(`Click #${total}`);
  render();
}

function render() {
  document.getElementById("total").textContent = `Total: ${total}`;
  const logList = document.getElementById("log");
  logList.innerHTML = "";

  const lastFive = log.slice(-5);

  lastFive.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    logList.appendChild(li);
  });
}

function resetAll() {
  total = 0;
  log = [];
  render();

  const msg = document.getElementById("message");
  msg.textContent = "Contador reiniciado correctamente.";
  msg.className = "success";
}

init();
</script>

</body>
</html>
