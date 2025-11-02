import { Controller, Get, SetMetadata } from '@nestjs/common';
import { ApiOkResponse } from '@nestjs/swagger';
import { SetMetadata } from '@nestjs/common';
import { InjectMikroORM } from '@mikro-orm/nestjs';
import { MikroORM } from '@mikro-orm/core';
import { RosterService } from './roster.service';
import { RosterUser } from './roster.interface';
import { Public } from '../user/auth.middleware'; // If not available, use SetMetadata

@Controller('roster')
export class RosterController {
  constructor(private readonly service: RosterService) {}

  @SetMetadata('isPublic', true) // Use this if Public decorator is not available
  @Get()
  @ApiOkResponse({ description: 'Array of Roster users', type: Array })
  async getRoster(@InjectMikroORM() orm: MikroORM): Promise<{ roster: RosterUser[] }> {
    return { roster: await this.service.getRoster(orm.em) };
  }
}
