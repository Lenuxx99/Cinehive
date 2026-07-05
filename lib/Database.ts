import { Pool, QueryResult, QueryResultRow } from "pg";

export class Database {
  private static pool: Pool;

  private constructor() {}

  public static getPool(): Pool {
    if (!Database.pool) {
      Database.pool = new Pool({
        user: process.env.DB_USER,
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT || 5432),
      });
    }

    return Database.pool;
  }

  public static async query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params: any[] = []
  ): Promise<QueryResult<T>> {
    const pool = Database.getPool();
    return pool.query<T>(text, params);
  }
}