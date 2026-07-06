import { Router } from 'express';
import { getMahasiswa, createMahasiswa, updateMahasiswa, deleteMahasiswa } from '../controllers/mahasiswa.controller';
import upload from '../middlewares/upload.middleware';
import { authMiddleware } from '../middlewares/auth.middleware';
import { allowRoles } from '../middlewares/role.middleware';

const router = Router();

// Melindungi semua endpoint mahasiswa di bawah ini
router.use(authMiddleware as any);

router.get('/', allowRoles('admin', 'operator', 'viewer') as any, getMahasiswa);
router.post('/', allowRoles('admin', 'operator') as any, upload.single('foto'), createMahasiswa);
router.put('/:id', allowRoles('admin', 'operator') as any, upload.single('foto'), updateMahasiswa);
router.delete('/:id', allowRoles('admin') as any, deleteMahasiswa);

export default router;
