my-backend-repo/                   # Root repository Backend
├── pnpm-workspace.yaml            # Khai báo workspace
├── package.json                   # Root package.json (private: true)
│
├── packages/
│   └── shared/                    # Package chứa Types/Schemas để share
│       ├── src/
│       │   ├── schemas/           # Zod Schemas (auth.schema.ts,...)
│       │   ├── types/             # Types z.infer (auth.type.ts,...)
│       │   └── index.ts           # Export tất cả
│       ├── dist/                  # Code JS/d.ts sinh ra sau khi build
│       ├── package.json           # Name: "@my-org/math-shared" (hoặc tên package em muốn)
│       └── tsconfig.json
│
└── apps/
    └── backend/                   # Ứng dụng NestJS chính
        ├── src/
        │   ├── modules/
        │   │   └── auth/
        │   │       ├── dto/       # Extend Zod Schema từ shared
        │   │       └── ...
        │   ├── main.ts
        │   └── app.module.ts
        ├── package.json           # Dependency: "@my-org/math-shared": "workspace:*"
        └── tsconfig.json