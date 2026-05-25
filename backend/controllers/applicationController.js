import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const createApplication = async (req, res) => {
  try {
    const { courseId, start_date, payment_method } = req.body;

    const userId = req.user.id; 

    const application = await prisma.application.create({
      data: {
        course: {
          connect: { id: courseId },
        },
        user: {
          connect: { id: userId },
        },
        start_date: new Date(start_date),
        payment_method,
       // userId,
        status: 'В обработке',
      },
    });

    res.json(application);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: 'Ошибка создания заявки' });
  }
};

export const getApplicationsForUser = async (req, res) => {
  try {
    const userId = req.user.id;
    const applications = await prisma.application.findMany({
      where: { userId },
      include: {
        course: true,
      },
      orderBy: {
        id: 'desc',
      },
    });
    res.json(applications);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: 'Ошибка получения заявок' });
  }
};

export const getApplications = async (req, res) => {
  try {
    const { status } = req.query;

    const applications = await prisma.application.findMany({
      where: status ? { status } : {},
      include: {
        course: true,
      },
      orderBy: {
        id: 'desc',
      },
    });

    res.json(applications);
  } catch (e) {
    res.status(500).json({ message: 'Ошибка получения заявок' });
  }
};

export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await prisma.application.update({
      where: { id: Number(id) },
      data: { status },
    });

    res.json(application);
  } catch (e) {
    console.log(e);
    res.status(500).json({ message: 'Ошибка обновления статуса' });
  }
};