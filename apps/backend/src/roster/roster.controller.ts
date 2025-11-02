import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { InjectMikroORM } from '@mikro-orm/nestjs';
import { MikroORM } from '@mikro-orm/core';
import { RosterService } from './roster.service';
import { RosterUser } from './roster.interface';

@Controller('roster')
export class RosterController {
  constructor(private readonly service: RosterService) {}

  @Get()
  @ApiOkResponse({
    schema: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          username: { type: 'string' },
          profileUrl: { type: 'string' },
          totalArticles: { type: 'number' },
          totalFavorites: { type: 'number' },
          firstArticleDate: { type: 'string' },
        },
      },
    },
  })
  async getRoster(@InjectMikroORM() em: EntityManager): Promise<{ roster: RosterUser[] }> {
    return { roster: await this.service.getRoster(em.em) };
  }
}
