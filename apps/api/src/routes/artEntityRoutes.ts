import { Router } from 'express';
import { createArtEntity, getArtEntity } from '../controllers/artEntityController';

const router = Router();

// POST /api/art
router.post('/', createArtEntity);

// GET /api/art/:id
router.get('/:id', getArtEntity);

export default router;
