"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMachine = exports.updateMachine = exports.createMachine = exports.getMachineById = exports.getMachines = void 0;
const prisma_1 = __importDefault(require("../utils/prisma"));
const getMachines = async (req, res) => {
    try {
        const { companyId, category } = req.query;
        const where = {};
        if (companyId)
            where.companyId = companyId;
        if (category)
            where.category = category;
        const machines = await prisma_1.default.machine.findMany({
            where,
            include: {
                company: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                _count: {
                    select: {
                        faultRequests: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json(machines);
    }
    catch (error) {
        console.error('Get machines error:', error);
        res.status(500).json({ error: 'Failed to fetch machines' });
    }
};
exports.getMachines = getMachines;
const getMachineById = async (req, res) => {
    try {
        const { id } = req.params;
        const machine = await prisma_1.default.machine.findUnique({
            where: { id },
            include: {
                company: true,
                faultRequests: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
        if (!machine) {
            return res.status(404).json({ error: 'Machine not found' });
        }
        res.json(machine);
    }
    catch (error) {
        console.error('Get machine error:', error);
        res.status(500).json({ error: 'Failed to fetch machine' });
    }
};
exports.getMachineById = getMachineById;
const createMachine = async (req, res) => {
    try {
        const { companyId, modelName, category, serialNumber, description } = req.body;
        if (!companyId || !modelName || !category || !serialNumber) {
            return res.status(400).json({
                error: 'Company ID, model name, category, and serial number are required',
            });
        }
        const machine = await prisma_1.default.machine.create({
            data: {
                companyId,
                modelName,
                category,
                serialNumber,
                description,
            },
            include: {
                company: true,
            },
        });
        res.status(201).json(machine);
    }
    catch (error) {
        console.error('Create machine error:', error);
        res.status(500).json({ error: 'Failed to create machine' });
    }
};
exports.createMachine = createMachine;
const updateMachine = async (req, res) => {
    try {
        const { id } = req.params;
        const { modelName, category, serialNumber, description } = req.body;
        const machine = await prisma_1.default.machine.update({
            where: { id },
            data: {
                modelName,
                category,
                serialNumber,
                description,
            },
            include: {
                company: true,
            },
        });
        res.json(machine);
    }
    catch (error) {
        console.error('Update machine error:', error);
        res.status(500).json({ error: 'Failed to update machine' });
    }
};
exports.updateMachine = updateMachine;
const deleteMachine = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma_1.default.machine.delete({
            where: { id },
        });
        res.json({ message: 'Machine deleted successfully' });
    }
    catch (error) {
        console.error('Delete machine error:', error);
        res.status(500).json({ error: 'Failed to delete machine' });
    }
};
exports.deleteMachine = deleteMachine;
