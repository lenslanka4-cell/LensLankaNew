import express from 'express';
import { addUser, deleteUser, getById, getUsers, updateUser } from '../Controllers/userController.js';

const router = express.Router();

router.get('/users', getUsers);
router.get('/users/:id', getById);
router.post('/user', addUser);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

export default router;