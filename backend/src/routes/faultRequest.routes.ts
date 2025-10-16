import { Router } from 'express';
import {
  getFaultRequests,
  getFaultRequestById,
  createFaultRequest,
  updateFaultRequest,
  deleteFaultRequest,
  uploadMedia,
} from '../controllers/faultRequest.controller';
import { authenticate, authorize } from '../middleware/auth';
import { upload } from '../middleware/upload';

const router = Router();

router.use(authenticate);

router.get('/', getFaultRequests);
router.get('/:id', getFaultRequestById);
router.post('/', createFaultRequest);
router.put('/:id', updateFaultRequest);
router.delete('/:id', deleteFaultRequest);
router.post('/:id/media', upload.array('files', 5), uploadMedia);

export default router;
