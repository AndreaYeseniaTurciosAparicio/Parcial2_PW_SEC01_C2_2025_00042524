const express = require('express');
const rutaDeCuentas = require('./rutas/RutaDeCuentas');

const app = express();
const PORT = 3130;


app.use(express.json());

app.use('/cuentas', rutaDeCuentas);



app.listen(PORT, () => {
  console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
});