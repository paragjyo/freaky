import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';

export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, name, bio, age, latitude, longitude, tasteTags } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      res.status(400).json({ error: 'User with this email already exists.' });
      return;
    }

    const newUser = await prisma.user.create({
      data: {
        email,
        name,
        bio,
        age,
        latitude,
        longitude,
        // Optionally connect or create taste tags provided in the request
        ...(tasteTags && tasteTags.length > 0 && {
          tasteTags: {
            connectOrCreate: tasteTags.map((tag: string) => ({
              where: { name: tag },
              create: { name: tag },
            })),
          },
        }),
      },
      include: {
        tasteTags: true,
      },
    });

    res.status(201).json(newUser);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Failed to create user profile.' });
  }
};

export const getUserProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        tasteTags: true,
      },
    });

    if (!user) {
      res.status(404).json({ error: 'User not found.' });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Failed to fetch user profile.' });
  }
};
