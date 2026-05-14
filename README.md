# TypeScript Express Starter

An opinionated Express.js + TypeScript starter template for building scalable backends. It comes with Prisma and Knex for database workflows, JWT authentication, and Jest for writing and running test cases—perfect for quickly bootstrapping production-ready APIs.

> **Note**: This codebase is 100% human-written with no AI-generated code.

## Features

- **TypeScript**: Strongly typed JavaScript for better development experience and maintainability.
- **Express.js**: Fast, unopinionated web framework for Node.js.
- **Database Support**:
  - **Prisma**: ORM for PostgreSQL with auto-generated client and migrations.
  - **Knex.js**: SQL query builder for MySQL with connection pooling.
- **Authentication**: JWT-based auth with middleware for read/write access control.
- **Logging**: Winston for structured logging with file and console transports.
- **Testing**: Jest for unit and integration tests with Supertest for API testing.
- **Environment Management**: dotenv for configuration.
- **Linting & Formatting**: ESLint and Prettier for code quality.
- **Development Tools**: Nodemon for hot reloading, ts-node for TypeScript execution.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL database (for Prisma)
- MySQL database (for Knex)
- Git

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/typescript-express-starter.git
   cd typescript-express-starter
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy .envExample to .env
   - Fill in your database credentials and other configs:
     ```env
     DB_HOST=localhost
     DB_USER=your_mysql_user
     DB_PASSWORD=your_mysql_password
     DB_NAME=your_mysql_db
     DB_PORT=3306
     TZ=UTC

     DATABASE_URL="postgresql://username:password@localhost:5432/your_postgres_db"

     JWT_SECRET=your_jwt_secret
     MODE=development
     ```

## Database Setup

### Prisma (PostgreSQL)
1. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

2. Run migrations:
   ```bash
   npx prisma migrate dev
   ```

3. (Optional) Seed the database:
   ```bash
   npx prisma db seed
   ```

### Knex (MySQL)
- Knex uses the connection details from .env and is configured in knex.ts.
- Ensure your MySQL database exists; Knex will handle connections but not schema creation (use migrations if needed).

## Running the Application

### Development
```bash
npm run dev
```
- Starts the server with hot reloading on `http://localhost:8002` (configurable via env).

### Production
```bash
npm run build
npm start
```
- Builds TypeScript to dist and runs the compiled code.

### Testing
```bash
npm test
```
- Runs Jest tests in test directory.

## Project Structure

```
typescript-express-starter/
├── src/
│   ├── app.ts                 # Main Express app setup
│   ├── server.ts              # Server entry point
│   ├── @core/                 # Core utilities
│   │   ├── enum/              # Enums (e.g., API versions, roles)
│   │   ├── helpers/           # Utility functions (Prisma, Knex, logging, etc.)
│   │   ├── libs/              # Libraries (e.g., security services)
│   │   └── services/          # Services (e.g., LoggingService, ResponseService)
│   └── app/                   # Application logic
│       ├── router.ts          # Main router
│       ├── middlewares/       # Auth and access control middlewares
│       └── modules/           # Feature modules (auth, home, role, user)
├── prisma/
│   ├── schema.prisma          # Prisma schema with models
│   └── seed.mjs               # Database seeding script
├── test/                      # Jest test files
├── types/                     # Custom type definitions
├── generated/                 # Auto-generated Prisma client
├── logs/                      # Log files
├── public/                    # Static assets
├── dist/                      # Compiled output
├── package.json               # Dependencies and scripts
├── tsconfig.json              # TypeScript configuration
├── jest.config.js             # Jest configuration
└── README.md                  # This file
```

## API Endpoints

The app includes sample modules for authentication, user management, roles, and home. Key endpoints:

- `GET /` - Home route
- `POST /auth/login` - User login
- `GET /user` - Get users (protected)
- `POST /role` - Create role (protected)

Use tools like Postman or curl to test. Authentication requires a JWT token in the `Authorization` header.

## Database Models

- **sys_module**: System modules for access control.
- **roles**: User roles.
- **module_role_map**: Mapping between modules and roles with read/write permissions.
- **users**: User accounts linked to roles.

## Contributing

1. Fork the repo.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit changes: `git commit -m 'Add some feature'`.
4. Push to branch: `git push origin feature/your-feature`.
5. Open a pull request.

## License

ISC License - see LICENSE for details.

## Support

For issues or questions, open an issue on GitHub or contact the maintainer at rv.prodeveloper@gmail.com.
