import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import prisma from '../utils/prisma';

export const getFaultRequests = async (req: AuthRequest, res: Response) => {
  try {
    const { companyId, status, userId, machineId } = req.query;

    const where: any = {};
    if (companyId) where.companyId = companyId as string;
    if (status) where.status = status as string;
    if (userId) where.userId = userId as string;
    if (machineId) where.machineId = machineId as string;

    const faultRequests = await prisma.faultRequest.findMany({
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
  } catch (error) {
    console.error('Get fault requests error:', error);
    res.status(500).json({ error: 'Failed to fetch fault requests' });
  }
};

export const getFaultRequestById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const faultRequest = await prisma.faultRequest.findUnique({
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
  } catch (error) {
    console.error('Get fault request error:', error);
    res.status(500).json({ error: 'Failed to fetch fault request' });
  }
};

export const createFaultRequest = async (req: AuthRequest, res: Response) => {
  try {
    const { machineId, companyId, title, description, priority } = req.body;

    if (!machineId || !companyId || !title || !description) {
      return res.status(400).json({
        error: 'Machine ID, company ID, title, and description are required',
      });
    }

    const faultRequest = await prisma.faultRequest.create({
      data: {
        userId: req.user!.userId,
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

    await prisma.notification.create({
      data: {
        userId: req.user!.userId,
        message: `New fault request created: ${title}`,
      },
    });

    res.status(201).json(faultRequest);
  } catch (error) {
    console.error('Create fault request error:', error);
    res.status(500).json({ error: 'Failed to create fault request' });
  }
};

export const updateFaultRequest = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, assignedTo } = req.body;

    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (status) {
      updateData.status = status;
      if (status === 'COMPLETED') {
        updateData.completedAt = new Date();
      }
    }
    if (priority) updateData.priority = priority;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;

    const faultRequest = await prisma.faultRequest.update({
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
      await prisma.notification.create({
        data: {
          userId: assignedTo,
          message: `You have been assigned to fault request: ${faultRequest.title}`,
        },
      });
    }

    res.json(faultRequest);
  } catch (error) {
    console.error('Update fault request error:', error);
    res.status(500).json({ error: 'Failed to update fault request' });
  }
};

export const deleteFaultRequest = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.faultRequest.delete({
      where: { id },
    });

    res.json({ message: 'Fault request deleted successfully' });
  } catch (error) {
    console.error('Delete fault request error:', error);
    res.status(500).json({ error: 'Failed to delete fault request' });
  }
};

export const uploadMedia = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const faultRequest = await prisma.faultRequest.findUnique({
      where: { id },
    });

    if (!faultRequest) {
      return res.status(404).json({ error: 'Fault request not found' });
    }

    const mediaRecords = await Promise.all(
      files.map((file) => {
        const fileType = file.mimetype.startsWith('image') ? 'IMAGE' : 'VIDEO';
        return prisma.faultMedia.create({
          data: {
            faultRequestId: id,
            filePath: file.path,
            fileType,
            fileSize: file.size,
          },
        });
      })
    );

    res.status(201).json(mediaRecords);
  } catch (error) {
    console.error('Upload media error:', error);
    res.status(500).json({ error: 'Failed to upload media' });
  }
};
