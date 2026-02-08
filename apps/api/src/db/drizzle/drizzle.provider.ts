import { drizzle } from 'drizzle-orm/mysql2';
import { createPool } from 'mysql2/promise';
import { ConfigService } from '@nestjs/config';
import * as schema from '../schema';
import { MySql2Database } from 'drizzle-orm/mysql2';

export const DRIZZLE_DB = 'DRIZZLE_DB';

export const drizzleProvider = [
    {
        provide: DRIZZLE_DB,
        inject: [ConfigService],
        useFactory: async (
            configService: ConfigService,
        ): Promise<MySql2Database<typeof schema>> => {
            const pool = createPool({
                uri: configService.get<string>('DATABASE_URL'),
                connectionLimit: 10,
            });

            return drizzle(pool, { schema, mode: 'default' });
        },
    },
];