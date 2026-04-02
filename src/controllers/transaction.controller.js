import prisma from '../lib/prisma.js';
import { transactionSchema } from '../utils/validation.js';

export const createTransaction = async (req, res) => {
  try {
    const validatedData = transactionSchema.parse(req.body);

    const transaction = await prisma.transaction.create({
      data: {
        ...validatedData,
        userId: req.user.userId,
      },
    });

    return res.status(201).json(transaction);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getTransactions = async (req, res) => {
  const { type, category, startDate, endDate } = req.query;

  try {
    const where = {
      userId: req.user.role === 'ADMIN' ? undefined : req.user.userId,
    };

    if (type) where.type = type;
    if (category) where.category = category;
    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    const transactions = await prisma.transaction.findMany({
      where,
      orderBy: { date: 'desc' },
    });

    return res.json(transactions);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateTransaction = async (req, res) => {
  const { id } = req.params;

  try {
    const validatedData = transactionSchema.partial().parse(req.body);

    const checkTransaction = await prisma.transaction.findFirst({
      where: { id, userId: req.user.userId }
    });

    if (!checkTransaction && req.user.role !== 'ADMIN') {
      return res.status(404).json({ message: "Transaction not found or unauthorized" });
    }

    const transaction = await prisma.transaction.update({
      where: { id },
      data: validatedData,
    });

    return res.json(transaction);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const deleteTransaction = async (req, res) => {
  const { id } = req.params;

  try {
    const checkTransaction = await prisma.transaction.findFirst({
      where: { id, userId: req.user.userId }
    });

    if (!checkTransaction && req.user.role !== 'ADMIN') {
      return res.status(404).json({ message: "Transaction not found or unauthorized" });
    }

    await prisma.transaction.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.role === 'ADMIN' ? undefined : req.user.userId;
    const where = userId ? { userId } : {};

    const transactions = await prisma.transaction.findMany({ where });

    const totalIncome = transactions
      .filter((t) => t.type === 'INCOME')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0);

    const categoryWise = transactions.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

    return res.json({
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      categoryWiseTotals: categoryWise,
      recentActivity: transactions.slice(0, 5),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
