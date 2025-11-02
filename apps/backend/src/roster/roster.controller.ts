import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { InjectMikroORM } from '@mikro-orm/nestjs';
import { MikroORM } from '@mikro-orm/core';
import { RosterService } from './roster.service';
import { RosterUser } from './roster.interface';
import { Public } from '../user/auth.middleware';

@Controller('roster')
export class RosterController {
  constructor(private readonly service: RosterService) {}

  @Public()
  @Get()
  @ApiOkResponse({ type: RosterUser, isArray: true })
  async getRoster(@InjectMikroORM() orm: MikroORM): Promise<{ roster: RosterUser[] }> {
    return { roster: await this.service.getRoster(orm.em) };
  }
}
