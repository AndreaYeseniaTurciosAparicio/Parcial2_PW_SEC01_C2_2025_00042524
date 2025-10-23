const express = require('express');
const router = express.Router();
const cuentasController = require('../controles/CuentasControl');


router.get('/', (req, res) => {
  if (req.query.queryParam) {
    cuentasController.searchCuentas(req, res);
  } else {
    cuentasController.getAllCuentas(req, res);
  }
});


router.get('/:id', cuentasController.getCuentaById);


router.get('/balance', cuentasController.getCuentasBalance);

module.exports = router;