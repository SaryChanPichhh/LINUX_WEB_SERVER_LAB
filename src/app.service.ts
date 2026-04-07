import { Injectable, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
@Injectable()
export class AppService implements OnModuleInit {
  constructor(private dataSource: DataSource) {}
  getHello(): string {
    return 'Hello World From NestJS!';
  }
  onModuleInit() {
    if (this.dataSource.isInitialized) {
      console.log('Database connected');
    } else {
      console.log('Database not connected');
    }
  }
}
