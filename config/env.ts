import dotenv from 'dotenv';

dotenv.config();

export const ENV = {
  BASE_URL: process.env.BASE_URL ?? 'http://127.0.0.1:8989',
  USERS: {
    administrator: {
      username: process.env.ADMIN_USER ?? '',
      password: process.env.ADMIN_PASSWORD ?? '',
    },
  },
};