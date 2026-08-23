import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('system')
@Controller('health')
export class AppController {
  @Get()
  @ApiOperation({ summary: 'Verifica que la API este disponible' })
  getHealth(): { status: string; service: string } {
    return { service: 'coffe-api', status: 'ok' };
  }
}
