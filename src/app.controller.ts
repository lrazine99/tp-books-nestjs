import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PublicEndpoint } from './infrastructure/decorators/public-endpoint.decorator';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @PublicEndpoint()
  getHello(): string {
    return this.appService.getHello();
  }
}
