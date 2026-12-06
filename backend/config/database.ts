import Env from '@ioc:Adonis/Core/Env'
import { DatabaseConfig } from '@ioc:Adonis/Lucid/Database'

function buildPgConnection() {
  const databaseUrl = Env.get('DATABASE_URL')
  const forceSsl = Env.get('DB_SSL') === 'true'

  if (databaseUrl) {
    const parsed = new URL(databaseUrl)
    const isExternalRender = parsed.hostname.endsWith('.render.com')
    const requiresSsl =
      forceSsl ||
      isExternalRender ||
      parsed.searchParams.get('sslmode') === 'require'

    return {
      host: parsed.hostname,
      port: Number(parsed.port || 5432),
      user: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password),
      database: parsed.pathname.replace(/^\//, ''),
      ...(requiresSsl ? { ssl: { rejectUnauthorized: false } } : {}),
    }
  }

  return {
    host: Env.get('PG_HOST', '127.0.0.1'),
    port: Number(Env.get('PG_PORT', 5432)),
    user: Env.get('PG_USER', 'postgres'),
    password: Env.get('PG_PASSWORD', ''),
    database: Env.get('PG_DB_NAME', 'club_eporikk'),
    ...(forceSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  }
}

const databaseConfig: DatabaseConfig = {
  connection: Env.get('DB_CONNECTION') || (Env.get('DATABASE_URL') ? 'pg' : 'mysql'),

  connections: {
    pg: {
      client: 'pg',
      connection: buildPgConnection(),
      migrations: {
        naturalSort: true,
      },
      seeders: {
        paths: ['./database/seeders'],
      },
    },
    mysql: {
      client: 'mysql2',
      connection: {
        host: Env.get('MYSQL_HOST') || Env.get('MYSQLHOST', '127.0.0.1'),
        port: Number(Env.get('MYSQL_PORT') || Env.get('MYSQLPORT', 3306)),
        user: Env.get('MYSQL_USER') || Env.get('MYSQLUSER', 'root'),
        password: Env.get('MYSQL_PASSWORD') || Env.get('MYSQLPASSWORD', ''),
        database: Env.get('MYSQL_DB') || Env.get('MYSQLDATABASE', 'club_eporikk'),
      },
      migrations: {
        naturalSort: true,
      },
      seeders: {
        paths: ['./database/seeders'],
      },
    },
  },
}

export default databaseConfig
