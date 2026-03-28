import { Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { ArtType } from '@prisma/client';

export const createArtEntity = async (req: Request, res: Response): Promise<void> => {
  try {
    const { artType, title, description, metadata, tasteTags } = req.body;

    if (!artType || !title) {
      res.status(400).json({ error: 'artType and title are required.' });
      return;
    }

    const newArt = await prisma.artEntity.create({
      data: {
        artType: artType as ArtType,
        title,
        description,
        metadata,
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

    res.status(201).json(newArt);
  } catch (error) {
    console.error('Error creating art entity:', error);
    res.status(500).json({ error: 'Failed to create art entity.' });
  }
};

export const getArtEntity = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const art = await prisma.artEntity.findUnique({
      where: { id },
      include: {
        tasteTags: true,
        logs: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    if (!art) {
      res.status(404).json({ error: 'Art entity not found.' });
      return;
    }

    res.status(200).json(art);
  } catch (error) {
    console.error('Error fetching art entity:', error);
    res.status(500).json({ error: 'Failed to fetch art entity.' });
  }
};
