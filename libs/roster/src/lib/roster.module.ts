import { Module } from '@nestjs/common';
import { HttpClientModule } from '@angular/common/http';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { RosterService } from './roster.service';
import { RosterController } from './roster.controller';
import { User } from '../user/user.entity';

@Module({
  imports: [MikroOrmModule.forFeature([User]), HttpClientModule],
  controllers: [RosterController],
  providers: [RosterService],
})
export class RosterModule {}
