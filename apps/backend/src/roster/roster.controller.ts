import { Controller, Get, SetMetadata } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { InjectMikroORM } from '@mikro-orm/nestjs';
import { EntityManager } from '@mikro-orm/core';
import { RosterService } from './roster.service';
import { RosterUser } from './roster.interface';

@Controller('roster')
export class RosterController {
  constructor(private readonly service: RosterService) {}

  @SetMetadata('isPublic', true)
  @Get()
  @ApiOkResponse({ description: 'Roster users', type: 'array', items: { type: 'object' } })
  async getRoster(@InjectMikroORM(EntityManager) em: EntityManager): Promise<{ roster: RosterUser[] }> {
    return { roster: await this.service.getRoster(orm.em) };
  }
}
