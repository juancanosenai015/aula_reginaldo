const tarefaModel = require('../model/tarefaModel');


//listar
exports.listarTarefas = (req, res) => {
    const tarefas = tarefaModel.listar();
    res.json(tarefas);
}

//criar
exports.criarTarefa = (req, res) => {}

