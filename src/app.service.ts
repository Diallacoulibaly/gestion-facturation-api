import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getCustom(): string {
    return 'Hrllo custom world';
  }
  postMessage(name: string): string {
    return `message posté ${name}`;
  }
}
