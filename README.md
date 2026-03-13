# PRUB API

This repository contains a simple Express.js REST API using Sequelize and Zod for validation.

## 🚀 Dependencies

The project relies on the following packages defined in `package.json`:

- **express**: Web framework for Node.js
- **cors**: Middleware for Cross-Origin Resource Sharing
- **dotenv**: Loads environment variables from a `.env` file
- **pg** & **pg-hstore**: PostgreSQL client and serializer for Sequelize
- **sequelize**: ORM for PostgreSQL (and other SQL databases)
- **uuid**: Generates unique identifiers
- **zod**: Validation library for DTOs
- **nodemon** *(dev dependency)*: Restarts server automatically during development

> All versions are locked as per `package.json`.

## 🛠️ Installation

1. **Clone the repo**
   ```bash
   git clone <repository-url>
   cd prub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   # PRUB API

   Minimal Express.js REST API using Sequelize for data and Zod for validation.

   ## Quick Start

   Prerequisites: Node.js (16+), npm, a PostgreSQL database (or update DB settings).

   1. Clone and install

   ```bash
   git clone <repository-url>
   cd prub
   npm install
   ```

   2. Configure environment

   - Create a `.env` file in the project root and set at least `PORT` and `DATABASE_URL`.

   3. Run

   ```bash
   npm start
   ```

   ## What this repo contains

   - `src/config` — DB connection and route wiring
   - `src/controllers` — HTTP handlers
   - `src/services` — business logic and DB access
   - `src/dto` — Zod schemas used for request validation
   - `src/routes` — Express routers
   - `src/schemas` — Sequelize models and associations

   ## Main Endpoints (overview)

   - Users
     - `GET /users` — list users
     - `POST /users` — create user (validated by `createUser.dto.js`)
     - `PUT /users/:id` — update user (validated by `updateUser.dto.js`)

   - Requisiciones
     - `POST /requisiciones` — create requisition (validated by `createRequisicion.dto.js`)
     - `PUT /requisiciones/:id/estado` — update requisition state (validated by `updateState.js`)

   - Products
     - Routes exist in `src/routes/productRoutes.js` (may be enabled/extended)

   See the route files in `src/routes` for full paths and supported methods.

   ## Validation

   Request validation is handled with Zod DTOs under `src/dto`. The `src/middleware/validate.js` middleware runs DTO checks before controller logic.

   ## Development notes

   - Models & associations: `src/schemas`
   - Use `nodemon` for development restarts (if in dev dependencies)
   - Keep business logic in `src/services` to simplify testing and reuse

   ## Contributing

   Feel free to open issues or PRs. Suggest improvements to structure, add tests, or document endpoints clearly.

   ---

   Updated README: setup, structure, and endpoint overview.
