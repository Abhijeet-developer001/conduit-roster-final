import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/mysql';   // ✅ use driver‑specific EM for MySQL
import { User } from '../user/user.entity';
import { RosterUser } from './roster.interface';

@Injectable()
export class RosterService {
  constructor(private readonly em: EntityManager) {}

  async getRoster(): Promise<RosterUser[]> {
    try {
      const users = await this.em.find(User, {}, { populate: ['articles'] });
      console.log('Loaded users:', users.length);

      const roster = users.map((u) => {
        const articles = u.articles.getItems();
        const totalArticles = articles.length;
        const totalFavorites = articles.reduce(
          (sum, a) => sum + a.favoritesCount,
          0,
        );
        const firstArticleDate = articles.length
          ? articles
              .sort(
                (a, b) => a.createdAt.getTime() - b.createdAt.getTime(),
              )[0]
              .createdAt.toISOString()
          : '';

        return {
          username: u.username,
          profileUrl: `/profile/${u.username}`,
          totalArticles,
          totalFavorites,
          firstArticleDate,
        };
      });

      roster.sort((a, b) => b.totalArticles - a.totalArticles);
      console.log('Roster results:', roster);
      return roster;           // ✅ plain array (frontend expects this)
    } catch (error) {
      console.error('Roster query error:', error);
      throw error;
    }
  }
}