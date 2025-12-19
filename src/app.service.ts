import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class AppService {
    private readonly logger = new Logger(AppService.name)

    constructor(
        @Inject(CACHE_MANAGER) private cacheManager: Cache,
    ) { }

    async getDate() {
        const cacheData = await this.cacheManager.get('users');
        if (cacheData) {
            this.logger.debug('Get data from cache');
            return cacheData;
        }

        const users = await this.retrieveUsersFromDb();
        await this.cacheManager.set('users', users);
        return users;
    }

    async retrieveUsersFromDb() {
        return new Promise((resolve) => {
            setTimeout(() => {
                const users = [
                    { username: 'sunsetforyou', point: 1000 },
                    { username: 'admin', point: 150 },
                    { username: 'user', point: 0 },
                ];
                resolve(users);
            }, 1000);
        });
    }

    getHello(): string {
        return 'Hello World!';
    }
}
