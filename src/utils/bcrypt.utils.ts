import * as bcrypt from 'bcrypt';
// import 'dotenv/config';

export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, Number(process.env.SALT_ROUNDS));
};

export const comparePassword = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};
