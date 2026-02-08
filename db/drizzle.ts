import { drizzle } from 'drizzle-orm/postgres-js';

const db = drizzle(process.env.DATABASE_URL as string);

// const result = await db.execute('select 1');

export async function hehe(){
}