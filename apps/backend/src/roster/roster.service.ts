import { Injectable } from '@nestjs/common';
import { EntityManager, QueryBuilder } from '@mikro-orm/core';
import { User } from '../user/user.entity';
import { Article } from '../article/article.entity';
import { RosterUser } from './roster.interface';

@Injectable()
export class RosterService {
  async getRoster(em: EntityManager): Promise<RosterUser[]> {
    const qb = em.createQueryBuilder(User, 'u')
      .leftJoin(Article, 'a', 'a.author.id = u.id')
      .groupBy('u.id')
      .select(['u.username', 'COUNT(a.id) as totalArticles', 'SUM(a.favoritesCount) as totalFavorites', 'MIN(a.createdAt) as firstArticleDate'])
      .orderBy({ totalArticles: 'DESC' });

    const results: any[] = await qb.execute('get');
    return results.map(r => ({
      username: r.username,
      profileUrl: `/profile/${r.username}`,
      totalArticles: Number(r.totalArticles) || 0,
      totalFavorites: Number(r.totalFavorites) || 0,
      firstArticleDate: r.firstArticleDate || '',
    }));
  }
}
