import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import { userRegisterSchema, userLoginSchema } from '../utils/validation.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-123-very-secure';

export const register = async (req, res) => {
  try {
    const validatedData = userRegisterSchema.parse(req.body);

    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const user = await prisma.user.create({
      data: {
        ...validatedData,
        password: hashedPassword,
      },
    });

    return res.status(201).json({ 
        id: user.id, 
        email: user.email, 
        name: user.name, 
        role: user.role 
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const validatedData = userLoginSchema.parse(req.body);

    const user = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (!user || user.status !== 'ACTIVE') {
      return res.status(401).json({ message: 'Invalid credentials or inactive user' });
    }

    const isMatch = await bcrypt.compare(validatedData.password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.json({ 
        token, 
        user: { 
            id: user.id, 
            email: user.email, 
            name: user.name, 
            role: user.role 
        } 
    });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const updateStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        const user = await prisma.user.update({
            where: { id },
            data: { status }
        });
        return res.json(user);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
