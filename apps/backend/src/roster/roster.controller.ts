import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { RosterService } from './roster.service';
import { RosterUser } from './roster.interface';

@Controller('roster') // ✅ global prefix 'api' handled in main.ts
export class RosterController {
  constructor(private readonly service: RosterService) {}

  @Get()
  @ApiOkResponse({
    schema: { type: 'array', items: { type: 'object' } },
    description: 'Returns a list of roster users',
  })
  async getRoster(): Promise<RosterUser[]> {
    return this.service.getRoster();
  }
}