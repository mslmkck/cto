import { Router } from 'express';
import { getMachines, getMachineById, createMachine, updateMachine, deleteMachine } from '../controllers/machine.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getMachines);
router.get('/:id', getMachineById);
router.post('/', authorize('COMPANY_ADMIN'), createMachine);
router.put('/:id', authorize('COMPANY_ADMIN'), updateMachine);
router.delete('/:id', authorize('COMPANY_ADMIN'), deleteMachine);

export default router;
