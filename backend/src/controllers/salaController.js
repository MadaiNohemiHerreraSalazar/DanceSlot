const SalaModel = require('../models/salaModel');

// Agrupa os métodos de SalaController em uma mesma classe.
class SalaController {
  // GET /api/salas
  // Atende à consulta da rota e devolve os registros encontrados.
  static async listar(req, res, next) {
    try {
      res.status(200).json(await SalaModel.listar());
    } catch (err) {
      next(err);
    }
  }
}

// Permite que os outros arquivos importem esta função ou classe.
module.exports = SalaController;
