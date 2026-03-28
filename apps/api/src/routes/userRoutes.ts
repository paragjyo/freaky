import { Router } from 'express';
import { createUser, getUserProfile } from '../controllers/userController';

const router = Router();

// POST /api/users
router.post('/', createUser);

// GET /api/users/:id
router.get('/:id', getUserProfile);

export default router;
