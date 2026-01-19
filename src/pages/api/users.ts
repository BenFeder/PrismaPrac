import type { NextApiRequest, NextApiResponse } from 'next';
import prisma from '../../lib/prisma';
import { createUserSchema, userResponseSchema } from '../../lib/schemas/user';
import { hash } from 'bcrypt-ts-edge';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    if (req.method === 'POST') {
      const parsed = createUserSchema.parse(req.body);
      const hashed = await hash(parsed.password, 10);
      const user = await prisma.user.create({
        data: {
          email: parsed.email,
          name: parsed.name,
          hashedPassword: hashed,
        },
      });
      const out = {
        id: user.id,
        email: user.email,
        name: user.name ?? null,
        createdAt: user.createdAt.toISOString(),
      };
      return res.status(201).json(userResponseSchema.parse(out));
    } else if (req.method === 'GET') {
      const users = await prisma.user.findMany({
        select: { id: true, email: true, name: true, createdAt: true },
      });
      const out = users.map((u) => ({
        id: u.id,
        email: u.email,
        name: u.name ?? null,
        createdAt: u.createdAt.toISOString(),
      }));
      return res.status(200).json(out.map(userResponseSchema.parse));
    } else {
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (err) {
    if (err instanceof Error) {
      return res.status(400).json({ error: err.message });
    }
    return res.status(500).json({ error: 'Unknown error' });
  }
}
