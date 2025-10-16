import { Router } from 'express';
import { getCompanies, getCompanyById, createCompany, updateCompany, deleteCompany } from '../controllers/company.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getCompanies);
router.get('/:id', getCompanyById);
router.post('/', authorize('COMPANY_ADMIN'), createCompany);
router.put('/:id', authorize('COMPANY_ADMIN'), updateCompany);
router.delete('/:id', authorize('COMPANY_ADMIN'), deleteCompany);

export default router;
