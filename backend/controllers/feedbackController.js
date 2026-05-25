import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const createFeedback = async (req, res) => {
  try {
    const { text } = req.body;
    const userId = req.user?.id;
    const feedback = await prisma.feedback.create({
      data: {
        text,
        userId,
      },
    });

    res.json(feedback);
  } catch (e) {
    res.status(500).json({ message: 'Ошибка создания отзыва'});
  }
};

export const getFeedbacks = async (req, res) => {
  try {
    const userId = req.user.id;
    const feedbacks = await prisma.feedback.findMany({
      where: { userId },
      orderBy: {
        id: 'desc',
      },
    });
    res.json(feedbacks);
  } catch (error) {
    console.log(error);
    res.status(500).json({message: 'Ошибка получения отзывов'});
  }
};

// export const getApplications = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const applications = await prisma.application.findMany({
//       where: { userId },
//     });
//     res.json(applications);
//   } catch (e) {
//     res.status(500).json({ message: 'Ошибка' });
//   }
// };