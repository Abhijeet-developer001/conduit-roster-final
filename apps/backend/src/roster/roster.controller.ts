import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { InjectMikroORM } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/core';
import { RosterService } from './roster.service';
import { RosterUser } from './roster.interface';

@Controller('roster')
export class RosterController {
  constructor(private readonly service: RosterService) {}

  @Get()
  @ApiOkResponse({ type: [Object] })
  async getRoster(@InjectMikroORM() em: MikroORM): Promise<{ roster: RosterUser[] }> {
    return { roster: await this.service.getRoster(em.em) };
  }
}
