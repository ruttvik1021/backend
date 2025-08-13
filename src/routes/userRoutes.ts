import { Router } from 'express';
import * as userController from '../controllers/userController';

const router = Router();

// User CRUD
router.post('/', userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

// Auth
router.post('/login', userController.login);

export default router;
