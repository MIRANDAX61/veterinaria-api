import { prisma } from "../services/prisma.js";
import { Prisma } from "../generated/prisma/client.js";


type RecetaInput = {
    mascota_id: number;
    medicamento_id: number;
};

export const RecetaModel = {
    async getAll() {
        return await prisma.receta.findMany({
            orderBy: [
                { id: "asc" }
            ],
            include: {
                mascota: true,
                medicamentos: {
                    include: {
                        medicamento: true
                    }
                }
            }
        });
    },

    async getById(id: number) {
        return await prisma.receta.findUnique({
            where: { id },
            include: {
                mascota: true,
                medicamentos: {
                    include: {
                        medicamento: true
                    }
                }
            }
        });
    },

       async create(
        mascota_id: number,
        medicamento_id: number 
    ) {
        return await prisma.receta.create({
            data: {
                mascota_id,
                medicamento_id 
            },
            include: {
                mascota: true,
                medicamento: true
            }
        });
    },

    async update(id: number, mascota_id?: number, medicamento_id?: number) {
        return await prisma.receta.update({
            where: { id },
            data: {
                ...(mascota_id !== undefined && { mascota_id }),
                ...(medicamento_id !== undefined && { medicamento_id }),
            },
            include: {
                mascota: true,
                medicamento: true,
            },
        });
    },
   async delete(id: number) {
        return await prisma.receta.delete({
            where: { id },
        });
    }
     };