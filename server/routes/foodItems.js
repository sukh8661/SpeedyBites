import express from 'express';
import { getFoodItems, searchFoodItems } from '../controllers/foodItemController.js';

const router = express.Router();

router.get('/', getFoodItems);
router.get('/search', searchFoodItems);

export default router;
