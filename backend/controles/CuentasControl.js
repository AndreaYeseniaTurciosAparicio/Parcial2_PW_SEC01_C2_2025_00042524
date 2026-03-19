const cuentas = require('../Cuentas');

//hoolaaa
const getAllCuentas = (req, res) => {
  try {
    const response = {
      count: cuentas.length,
      data: cuentas
    };
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
};


const getCuentaById = (req, res) => {
  try {
    const { id } = req.params;
    const cuenta = cuentas.find(c => c.id === id);
    
    const response = {
      finded: !!cuenta,
      account: cuenta || null
    };
    
    res.json(response);
  } catch (error) {
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
};


const searchCuentas = (req, res) => {
  try {
    const queryParam = req.query.queryParam;
    
    if (!queryParam) {
      return getAllCuentas(req, res);
    }
    
    const resultados = cuentas.filter(cuenta => 
      cuenta.id.toLowerCase().includes(queryParam.toLowerCase()) ||
      cuenta.client.toLowerCase().includes(queryParam.toLowerCase()) ||
      cuenta.gender.toLowerCase().includes(queryParam.toLowerCase())
    );
    
    if (resultados.length === 0) {
      res.json({
        finded: false,
        account: null,
        data: []
      });
    } else if (resultados.length === 1) {
      res.json({
        finded: true,
        account: resultados[0],
        data: null
      });
    } else {
      res.json({
        finded: true,
        account: null,
        data: resultados
      });
    }
  } catch (error) {
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
};


const getCuentasBalance = (req, res) => {
  try {
    const cuentasActivas = cuentas.filter(cuenta => cuenta.isActive === true);
    
    if (cuentasActivas.length === 0) {
      return res.json({
        status: false,
        accountBalance: 0,
        message: "No se encontraron cuentas activas"
      });
    }

    const balanceTotal = cuentasActivas.reduce((total, cuenta) => {
      const balanceNum = parseFloat(cuenta.balance.replace(/[$,]/g, ''));
      return total + balanceNum;
    }, 0);

    res.json({
      status: true,
      accountBalance: balanceTotal,
      cuentasActivas: cuentasActivas.length,
      totalCuentas: cuentas.length
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Error interno del servidor',
      message: error.message 
    });
  }
};

module.exports = {
  getAllCuentas,
  getCuentaById,
  searchCuentas,
  getCuentasBalance
};