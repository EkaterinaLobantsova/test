import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const SECRET = process.env.JWT_SECRET;

export const register = async (req, res) => {
  try {
    const { login, password, surname, name, lastname, phone, email } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: { login }
    });
    if (existingUser) {
      return res.status(400).json({ message: 'Пользователь уже существует' });
    }
    const hashedPassword = await bcrypt.hash(password, 5);
console.log({
  login,
  password,
  surname,
  name,
  lastname,
  phone,
  email
});
    const user = await prisma.user.create({
      data: {
        login,
        password: hashedPassword,
        surname,
        name,
        lastname,
        phone,
        email,
        role: 'USER',
      }
    });
    res.json(user);
  } catch (e) {
    console.error('ERROR:', e)
    res.status(500).json({ message: 'Ошибка регистрации' });
  }
};

export const login = async (req, res) => {
  try {
    const { login, password } = req.body;

    if (login === 'Admin' && password === 'KorokNET') {
      const token = jwt.sign(
        { id: 0, role: 'ADMIN' },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      return res.json({ token, role: 'ADMIN' });
    }

    const user = await prisma.user.findUnique({
      where: { login }
    });
    if (!user) {
      return res.status(400).json({ message: 'Пользователь не найден' });
    }
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Неверный пароль' });
    }
    const token = jwt.sign(
      { id: user.id, role: user.role },
      SECRET,
      { expiresIn: '24h' }
    );
    res.json({ token });
  } catch (e) {
    res.status(500).json({ message: 'Ошибка авторизации' });
  }
};
