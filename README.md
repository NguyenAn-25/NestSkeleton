# NestSkeleton

NestSkeleton là một template monorepo dành cho backend NestJS với chia sẻ TypeScript types/schema giữa backend và frontend bằng một package riêng.

## Tổng quan

- `app/`: ứng dụng NestJS chính.
- `package/`: package shared types/schema cho cả backend và frontend, được publish hoặc sử dụng trong workspace qua `workspace:*`.
- `pnpm-workspace.yaml`: khai báo workspace monorepo.
- `package.json` ở root: chứa scripts điều phối chung và các script cho app/package.

## Cấu trúc thư mục

```
NestSkeleton/
├── LICENSE
├── README.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.base.json
├── app/
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── app.controller.ts
│       ├── app.service.ts
│       ├── common/
│       ├── core/
│       │   ├── config/
│       │   │   ├── data_source.ts
│       │   │   └── swagger.config.ts
│       │   └── database/
│       │       ├── migrations/
│       │       └── seeders/
│       └── modules/
│           └── example_module/
│               └── example/
│                   ├── example.controller.ts
│                   ├── example.module.ts
│                   ├── example.service.ts
│                   ├── dto/
│                   └── entity/
└── package/
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── auth_module/
            ├── schemas/
            └── types/
```

## Những điểm chính

### Monorepo với `pnpm`

- `pnpm-workspace.yaml` đăng ký hai workspace: `app` và `package`.
- `app/package.json` dùng dependency nội bộ `@NguyenAn-25/shared-types` với giá trị `workspace:*`.
- Root `package.json` định nghĩa các script điều khiển chung cho build, dev, migration, seed.

### `package/` - shared types/schema

Package này dùng để chia sẻ cấu trúc dữ liệu giữa backend và frontend.

- `package/src/auth_module/schemas/ExampleSchema.ts`
  - Định nghĩa `Zod` schemas như `createUserSchema`, `updateUserSchema`, `userResponseSchema`.
- `package/src/auth_module/types/ExampleType.ts`
  - Dùng `z.infer` để sinh các type TypeScript:
    - `CreateUser`
    - `UpdateUser`
    - `UserResponse`
- `package/package.json`
  - `name`: `@NguyenAn-25/shared-types`
  - `scripts.build`: `tsc && tsc-alias`
  - `scripts.publish:pkg`: `pnpm publish --no-git-checks`

### `app/` - NestJS API

- `app/src/main.ts`: khởi tạo Nest application và đăng ký Swagger.
- `app/src/app.module.ts`: import `ConfigModule`, `TypeOrmModule.forRoot(...)`, và module người dùng.
- `app/src/core/config/data_source.ts`: cấu hình TypeORM với PostgreSQL, load biến môi trường bằng `dotenv`.
- `app/src/core/config/swagger.config.ts`: cấu hình Swagger UI tại `/api`, thêm Bearer Auth và Zod validation pipe.

### Example module

- `app/src/modules/example_module/example/example.controller.ts`
  - API `users` với các route `GET /users`, `GET /users/:id`, `POST /users`.
- `app/src/modules/example_module/example/example.service.ts`
  - Mock service với dữ liệu tĩnh.
  - Trả về `UserResponse` từ `@NguyenAn-25/shared-types`.
- `app/src/modules/example_module/example/entity/example.entity.ts`
  - Entity `UserEntity` cho bảng `users`.
  - Có `id`, `username`, `password`, `createdAt`, `updatedAt`.
- `app/src/modules/example_module/example/dto/create.example.dto.ts`
  - Dùng `nestjs-zod` để tạo DTO từ `createUserSchema`.
- `app/src/modules/example_module/example/dto/user.response.dto.ts`
  - Chuyển `userResponseSchema` thành DTO trả về.

### Database / TypeORM

- `app/src/core/config/data_source.ts`:
  - `type: 'postgres'`
  - `entities`: quét file `../../**/*.entity{.ts,.js}`
  - `migrations`: quét file `../database/migrations/*{.ts,.js}`
  - `synchronize: false`
  - `logging: true`
- `app/package.json` chứa script `typeorm` dùng `ts-node` và `typeorm/cli.js`.
- Các script migration của root package:
  - `db:migrate:gen`
  - `db:migrate:create`
  - `db:migrate:run`
  - `db:migrate:revert`

### Seeder

- `app/src/core/database/seeders/run_seed.ts`: entry point chạy seed.
- `app/src/core/database/seeders/user.seeder.ts`:
  - Chèn dữ liệu mẫu `admin` và `user` nếu chưa tồn tại.
  - Dùng `typeorm-extension` để chạy Seeder.
- Root script `db:seed` gọi `pnpm --dir app seed`.

## Cài đặt nhanh

### Yêu cầu

- Node.js
- pnpm
- PostgreSQL

### Lần đầu

```bash
pnpm install
```

### Chạy app ở chế độ phát triển

```bash
pnpm dev:nest
```

### Build backend

```bash
pnpm build:nest
```

### Chạy production

```bash
pnpm start:nest
```

### Chạy test

```bash
pnpm test:nest
pnpm test:nest:watch
pnpm test:nest:cov
pnpm test:nest:e2e
```

## Database

Tạo file `.env` tại `app/` hoặc ở root và định nghĩa biến:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=your_database
PORT=3000
```

Các lệnh database:

```bash
pnpm db:migrate:create -- --name CreateUsers
pnpm db:migrate:gen -- --name CreateUsers
pnpm db:migrate:run
pnpm db:migrate:revert
pnpm db:seed
```

> Lưu ý: `db:migrate:*` và `db:seed` chạy trong thư mục `app` thông qua root script.

## Shared Types cho frontend

- Package `@NguyenAn-25/shared-types` chứa các schema và type dùng chung.
- Backend dùng trực tiếp bằng `workspace:*`.
- Frontend có thể import từ package này khi publish lên registry riêng hoặc dùng workspace nếu share cùng monorepo.

Ví dụ import trong backend:

```ts
import {
  createUserSchema,
  userResponseSchema,
} from "@NguyenAn-25/shared-types";
```

## Cấu hình TypeScript & alias

- `tsconfig.base.json` định nghĩa cài đặt chung cho toàn bộ workspace.
- `app/tsconfig.json` và `package/tsconfig.json` kế thừa base config.
- Alias `@/*` map tới `./src/*` giúp import sạch sẽ.

## Swagger

- Swagger UI được thiết lập tại `http://localhost:3000/api`.
- Môi trường và validation Zod tự động áp dụng cho các DTO.

## Notes

- `app` là backend chính, hiện đang chạy trên NestJS và dùng TypeORM.
- `package` là phần shared type/schema, có thể build và publish nếu cần dùng cho FE.
- Khi muốn mở rộng, thêm module mới trong `app/src/modules` và thêm schema/type mới trong `package/src/auth_module`.

---