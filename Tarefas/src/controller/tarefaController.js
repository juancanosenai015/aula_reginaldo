const tarefaModel = require('../model/tarefaModel');


//listar
exports.listarTarefas = (req, res) => {
    const tarefas = tarefaModel.listar();
    res.json(tarefas);
}

//criar
exports.criarTarefa = (req, res) => {
    const { titulo } = req.body;

    const novaTarefa = tarefaModel.criar(titulo);

    res.status(201).json(novaTarefa);
}

//buscar por id
exports.buscarPorId = (req, res) => {
    console.log("ROTA DE ID FOI CHAMADA");
   
    const {id} = req.params;

    const tarefa = tarefaModel.buscarPorId(id);

    if(!tarefa) {
        return res.status(404).json({mensagem: "Tarefa não encontrada"});
    }

    res.json(tarefa);
}

//excluir 
exports.excluirTarefa = (req, res) => {
    console.log("ROTA DE EXCLUIR FOI CHAMADA");
    
    const {id} = req.params;

    const tarefaExluidas = tarefaModel.exculuirTarefa(id);

    if(!tarefaExluidas) {
        return res.status(404).json({mensagem: "Tarefa não encontrada"});
    }
    
    res.json({mensagem: "Tarefa excluída com sucesso"});
}