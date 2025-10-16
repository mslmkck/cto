"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadMedia = exports.deleteFaultRequest = exports.updateFaultRequest = exports.createFaultRequest = exports.getFaultRequestById = exports.getFaultRequests = void 0;
const prisma_1 = __importDefault(require("../utils/prisma"));
const getFaultRequests = async (req, res) => {
    try {
        const { companyId, status, userId, machineId } = req.query;
        const where = {};
        if (companyId)
            where.companyId = companyId;
        if (status)
            where.status = status;
        if (userId)
            where.userId = userId;
        if (machineId)
            where.machineId = machineId;
        const faultRequests = await prisma_1.default.faultRequest.findMany({
            where,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                machine: {
                    select: {
                        id: true,
                        modelName: true,
                        category: true,
                        serialNumber: true,
                    },
                },
                company: {
                    select: {
                        id: true,
                        name: true,
                    },
                },
                assignedTech: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                media: true,
            },
            orderBy: { createdAt: 'desc' },
        });
        res.json(faultRequests);
    }
    catch (error) {
        console.error('Get fault requests error:', error);
        res.status(500).json({ error: 'Failed to fetch fault requests' });
    }
};
exports.getFaultRequests = getFaultRequests;
const getFaultRequestById = async (req, res) => {
    try {
        const { id } = req.params;
        const faultRequest = await prisma_1.default.faultRequest.findUnique({
            where: { id },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                machine: true,
                company: true,
                assignedTech: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                media: true,
            },
        });
        if (!faultRequest) {
            return res.status(404).json({ error: 'Fault request not found' });
        }
        res.json(faultRequest);
    }
    catch (error) {
        console.error('Get fault request error:', error);
        res.status(500).json({ error: 'Failed to fetch fault request' });
    }
};
exports.getFaultRequestById = getFaultRequestById;
const createFaultRequest = async (req, res) => {
    try {
        const { machineId, companyId, title, description, priority } = req.body;
        if (!machineId || !companyId || !title || !description) {
            return res.status(400).json({
                error: 'Machine ID, company ID, title, and description are required',
            });
        }
        const faultRequest = await prisma_1.default.faultRequest.create({
            data: {
                userId: req.user.userId,
                machineId,
                companyId,
                title,
                description,
                priority: priority || 'MEDIUM',
            },
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                machine: true,
                company: true,
            },
        });
        await prisma_1.default.notification.create({
            data: {
                userId: req.user.userId,
                message: `New fault request created: ${title}`,
            },
        });
        res.status(201).json(faultRequest);
    }
    catch (error) {
        console.error('Create fault request error:', error);
        res.status(500).json({ error: 'Failed to create fault request' });
    }
};
exports.createFaultRequest = createFaultRequest;
const updateFaultRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, status, priority, assignedTo } = req.body;
        const updateData = {};
        if (title)
            updateData.title = title;
        if (description)
            updateData.description = description;
        if (status) {
            updateData.status = status;
            if (status === 'COMPLETED') {
                updateData.completedAt = new Date();
            }
        }
        if (priority)
            updateData.priority = priority;
        if (assignedTo !== undefined)
            updateData.assignedTo = assignedTo;
        const faultRequest = await prisma_1.default.faultRequest.update({
            where: { id },
            data: updateData,
            include: {
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                machine: true,
                company: true,
                assignedTech: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
                media: true,
            },
        });
        if (assignedTo && assignedTo !== faultRequest.assignedTo) {
            await prisma_1.default.notification.create({
                data: {
                    userId: assignedTo,
                    message: `You have been assigned to fault request: ${faultRequest.title}`,
                },
            });
        }
        res.json(faultRequest);
    }
    catch (error) {
        console.error('Update fault request error:', error);
        res.status(500).json({ error: 'Failed to update fault request' });
    }
};
exports.updateFaultRequest = updateFaultRequest;
const deleteFaultRequest = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma_1.default.faultRequest.delete({
            where: { id },
        });
        res.json({ message: 'Fault request deleted successfully' });
    }
    catch (error) {
        console.error('Delete fault request error:', error);
        res.status(500).json({ error: 'Failed to delete fault request' });
    }
};
exports.deleteFaultRequest = deleteFaultRequest;
const uploadMedia = async (req, res) => {
    try {
        const { id } = req.params;
        const files = req.files;
        if (!files || files.length === 0) {
            return res.status(400).json({ error: 'No files uploaded' });
        }
        const faultRequest = await prisma_1.default.faultRequest.findUnique({
            where: { id },
        });
        if (!faultRequest) {
            return res.status(404).json({ error: 'Fault request not found' });
        }
        const mediaRecords = await Promise.all(files.map((file) => {
            const fileType = file.mimetype.startsWith('image') ? 'IMAGE' : 'VIDEO';
            return prisma_1.default.faultMedia.create({
                data: {
                    faultRequestId: id,
                    filePath: file.path,
                    fileType,
                    fileSize: file.size,
                },
            });
        }));
        res.status(201).json(mediaRecords);
    }
    catch (error) {
        console.error('Upload media error:', error);
        res.status(500).json({ error: 'Failed to upload media' });
    }
};
exports.uploadMedia = uploadMedia;
