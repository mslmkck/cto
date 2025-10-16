"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCompany = exports.updateCompany = exports.createCompany = exports.getCompanyById = exports.getCompanies = void 0;
const prisma_1 = __importDefault(require("../utils/prisma"));
const getCompanies = async (req, res) => {
    try {
        const companies = await prisma_1.default.company.findMany({
            include: {
                _count: {
                    select: {
                        users: true,
                        machines: true,
                        faultRequests: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json(companies);
    }
    catch (error) {
        console.error('Get companies error:', error);
        res.status(500).json({ error: 'Failed to fetch companies' });
    }
};
exports.getCompanies = getCompanies;
const getCompanyById = async (req, res) => {
    try {
        const { id } = req.params;
        const company = await prisma_1.default.company.findUnique({
            where: { id },
            include: {
                users: {
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        role: true,
                    },
                },
                machines: true,
                _count: {
                    select: {
                        faultRequests: true,
                    },
                },
            },
        });
        if (!company) {
            return res.status(404).json({ error: 'Company not found' });
        }
        res.json(company);
    }
    catch (error) {
        console.error('Get company error:', error);
        res.status(500).json({ error: 'Failed to fetch company' });
    }
};
exports.getCompanyById = getCompanyById;
const createCompany = async (req, res) => {
    try {
        const { name, description, contactEmail, contactPhone, address } = req.body;
        if (!name || !contactEmail) {
            return res.status(400).json({ error: 'Name and contact email are required' });
        }
        const company = await prisma_1.default.company.create({
            data: {
                name,
                description,
                contactEmail,
                contactPhone,
                address,
            },
        });
        res.status(201).json(company);
    }
    catch (error) {
        console.error('Create company error:', error);
        res.status(500).json({ error: 'Failed to create company' });
    }
};
exports.createCompany = createCompany;
const updateCompany = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, contactEmail, contactPhone, address } = req.body;
        const company = await prisma_1.default.company.update({
            where: { id },
            data: {
                name,
                description,
                contactEmail,
                contactPhone,
                address,
            },
        });
        res.json(company);
    }
    catch (error) {
        console.error('Update company error:', error);
        res.status(500).json({ error: 'Failed to update company' });
    }
};
exports.updateCompany = updateCompany;
const deleteCompany = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma_1.default.company.delete({
            where: { id },
        });
        res.json({ message: 'Company deleted successfully' });
    }
    catch (error) {
        console.error('Delete company error:', error);
        res.status(500).json({ error: 'Failed to delete company' });
    }
};
exports.deleteCompany = deleteCompany;
