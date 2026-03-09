# AI DevOps Debug Platform

A Node.js + Express + Jest + Mongo-like service layer project structure.

## Folder Structure

```
ai-devops-debug-platform
│
├── src
│   ├── app.js
│   │
│   ├── controllers
│   │     ├── authController.js
│   │     ├── userController.js
│   │     └── orderController.js
│   │
│   ├── services
│   │     ├── authService.js
│   │     ├── userService.js
│   │     └── orderService.js
│   │
│   ├── database
│   │     └── db.js
│   │
│   ├── middleware
│   │     ├── authMiddleware.js
│   │     └── errorHandler.js
│   │
│   └── utils
│         ├── validator.js
│         ├── logger.js
│         └── password.js
│
├── tests
│   ├── auth.test.js
│   ├── user.test.js
│   └── order.test.js
│
├── package.json
├── README.md
└── .github
      └── workflows
            └── ai-debug.yml
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run tests:
   ```bash
   npm test
   ```

3. Start dev server:
   ```bash
   npm run dev
   ```
