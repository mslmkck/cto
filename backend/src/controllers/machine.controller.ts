import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../utils/prisma';

export const getMachines = async (req: AuthRequest, res: Response) => {
  try {
    const { companyId, category } = req.query;

    const where: any = {};
    if (companyId) where.companyId = companyId as string;
    if (category) where.category = category as string;

    const machines = await prisma.machine.findMany({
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
  } catch (error) {
    console.error('Get machines error:', error);
    res.status(500).json({ error: 'Failed to fetch machines' });
  }
};

export const getMachineById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const machine = await prisma.machine.findUnique({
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
  } catch (error) {
    console.error('Get machine error:', error);
    res.status(500).json({ error: 'Failed to fetch machine' });
  }
};

export const createMachine = async (req: AuthRequest, res: Response) => {
  try {
    const { companyId, modelName, category, serialNumber, description } = req.body;

    if (!companyId || !modelName || !category || !serialNumber) {
      return res.status(400).json({
        error: 'Company ID, model name, category, and serial number are required',
      });
    }

    const machine = await prisma.machine.create({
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
  } catch (error) {
    console.error('Create machine error:', error);
    res.status(500).json({ error: 'Failed to create machine' });
  }
};

export const updateMachine = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { modelName, category, serialNumber, description } = req.body;

    const machine = await prisma.machine.update({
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
  } catch (error) {
    console.error('Update machine error:', error);
    res.status(500).json({ error: 'Failed to update machine' });
  }
};

export const deleteMachine = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.machine.delete({
      where: { id },
    });

    res.json({ message: 'Machine deleted successfully' });
  } catch (error) {
    console.error('Delete machine error:', error);
    res.status(500).json({ error: 'Failed to delete machine' });
  }
};
