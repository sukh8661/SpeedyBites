import express from 'express';
import { getRestaurants, searchRestaurants } from '../controllers/restaurantController.js';

const router = express.Router();

router.get('/', getRestaurants);
router.get('/search', searchRestaurants);

export default router;
