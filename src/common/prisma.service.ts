/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '../generated/prisma/client';

import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor(config: ConfigService) {
    const url = config.get<string>('DATABASE_URL');
    if (!url) throw new Error('DATABASE_URL is missing');

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    const pool = new Pool({ connectionString: url }); // ✅ ใช้ url ที่เช็คแล้ว
    super({ adapter: new PrismaPg(pool) }); // ✅ ส่ง pool ให้ adapter
  }

  async onModuleInit() {
    await this.$connect();
  }
}
