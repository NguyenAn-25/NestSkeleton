import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import { UserEntity } from '@/modules/example_module/example/entity/example.entity';

export default class UserSeeder implements Seeder {
    public async run(
        dataSource: DataSource,
        factoryManager: SeederFactoryManager,
    ): Promise<any> {
        const repository = dataSource.getRepository(UserEntity);

        const count = await repository.count();
        if (count > 0) {
            console.log('⚠️  User data already exists. Skipping user seed...');
            return;
        }

        await repository.insert([
            {
                username: 'admin',
                password: 'admin123'
            },
            {
                username: 'user',
                password: 'user123'
            },
        ]);

        console.log('✅ User seeder completed!');
    }
}