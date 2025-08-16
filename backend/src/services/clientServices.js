import { prisma } from "../config/database.js";

export const createClients = async (req) => {
    const newClients = await prisma.client_tb.create({
        data: {
            name: req.name,
            email: req.email,
            job: req.job,
            rate: req.rate,
            isActive:req.isActive !== undefined ? req.isActive : true,
        },
    });
    return newClients
}

export const getClients = async () => {
    const allClient = await prisma.client_tb.findMany({
    })
    return allClient;
}

export const updateClients = async (id, data) => {
    const updatedClient = await prisma.client_tb.update({
        where: { id },
        data
    })
    return updatedClient
}

export const deleteClients = async (id) => {
    const deletedClient = await prisma.client_tb.delete({
        where: { id },
        data
    })
    return deletedClient
}

export const searchClients = async (name) => {
    const searchClients = await prisma.client_tb.findMany({
        where: { 
            name: {
                contains : name
            },
        }, 
    });
    return searchClients
}