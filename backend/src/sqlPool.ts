import sql from 'mssql'

let pool: sql.ConnectionPool | null = null

export async function createPool(): Promise<sql.ConnectionPool> {
  if (pool && pool.connected) return pool
  const config: sql.config = {
    server: process.env.SQL_SERVER as string,
    database: process.env.SQL_DATABASE as string,
    user: process.env.SQL_USER as string,
    password: process.env.SQL_PASSWORD as string,
    options: {
      encrypt: String(process.env.SQL_ENCRYPT || 'true').toLowerCase() === 'true'
    },
    pool: { max: 10, min: 0, idleTimeoutMillis: 30000 }
  }
  pool = await sql.connect(config)
  return pool
}


