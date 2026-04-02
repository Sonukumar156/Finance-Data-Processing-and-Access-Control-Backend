import { Router } from 'express';
import { register, login, updateStatus } from '../controllers/auth.controller.js';
import {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getDashboardSummary,
} from '../controllers/transaction.controller.js';
import { authenticate, authorize } from '../middlewares/auth.middleware.js';

const router = Router();

// Public routes
router.post('/auth/register', register);
router.post('/auth/login', login);

// Admin only routes
router.patch('/users/:id/status', authenticate, authorize(['ADMIN']), updateStatus);

// Authenticated routes - Transactions
router.get('/transactions', authenticate, getTransactions);
router.post('/transactions', authenticate, authorize(['ADMIN', 'ANALYST']), createTransaction);
router.patch('/transactions/:id', authenticate, authorize(['ADMIN']), updateTransaction);
router.delete('/transactions/:id', authenticate, authorize(['ADMIN']), deleteTransaction);

// Dashboard routes
router.get('/dashboard/summary', authenticate, getDashboardSummary);

export default router;
