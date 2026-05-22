const prisma = require("../data/prisma.js");

const cadastrar = async (req, res) => {
    const  data = req.body;

    const usuario = await prisma.usuario.create({
        data
    });

    res.status(201).json(usuario).end();
};

const listar = async (req, res) => {
    const usuarios = await prisma.usuario.findMany();
    res.status(200).json(usuarios).end();
};

const atualizar = async (req, res) => {
    const { id } = req.params;
    const { nome, email, idade } = req.body;

    const usuario = await prisma.usuario.update({
        where: { id: parseInt(id) },
        data: { nome, email, idade }
    });

    res.status(200).json(usuario).end();
};

const deletar = async (req, res) => {
    const { id } = req.params;

    const usuario = await prisma.usuario.delete({
        where: { id: parseInt(id) }
    });

    res.status(200).json(usuario).end();
};


module.exports = {
    cadastrar,
    listar,
    atualizar,
    deletar
};