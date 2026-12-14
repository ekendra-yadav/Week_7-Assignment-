# To-Do List REST API

A REST API for creating, viewing, updating, filtering, and deleting tasks. Built with Node.js, Express, Mongoose, and a local MongoDB Community Server.

## Requirements

- Node.js 18 or newer (use a current LTS release)
- MongoDB Community Server running locally
- MongoDB Compass (optional graphical database viewer)
- VS Code
- Postman or a VS Code REST Client extension

## 1. Start MongoDB

Install MongoDB Community Server for your operating system and start the MongoDB service. Open MongoDB Compass and connect using:

`mongodb://127.0.0.1:27017`

Compass is a graphical client. The MongoDB server must be running separately for the API to connect.

## 2. Configure the project

Open this folder in VS Code. In the terminal, run:

```bash
npm install
```

Copy `.env.example` to a new file named `.env`. Keep the default local connection string unless your MongoDB server uses a different port:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_list_db
NODE_ENV=development
```

Do not commit `.env` to GitHub. It is excluded by `.gitignore`.

## 3. Run the API

Development mode (automatic restart when files change):

```bash
npm run dev
```

Normal mode:

```bash
npm start
```

The API starts at `http://localhost:5000`. A successful startup prints a MongoDB connection message and the server URL. Visit `http://localhost:5000/` to check the API health response.

## 4. Database proof in Compass

After creating a task through Postman, refresh Compass. Expand `todo_list_db`, then `tasks`. The saved document should show `title`, `description`, `isCompleted`, `dueDate`, `_id`, `createdAt`, and `updatedAt`. Mongoose uses MongoDB's `_id` as the resource identifier.

## 5. Endpoints

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?completed=true` | List completed tasks |
| GET | `/api/tasks?completed=false` | List incomplete tasks |
| GET | `/api/tasks/:id` | Retrieve one task |
| PUT | `/api/tasks/:id` | Replace editable task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example POST body

```json
{
  "title": "Finish assignment",
  "description": "Test all required endpoints",
  "isCompleted": false,
  "dueDate": "2026-12-20T10:00:00.000Z"
}
```

The title is required, trimmed, and limited to 100 characters. `description` is optional. `isCompleted` defaults to `false`, and `dueDate` is optional. Mongoose automatically creates `createdAt` and `updatedAt`.

## 6. Status codes and validation

- `201 Created`: task created.
- `200 OK`: successful read or update.
- `204 No Content`: successful deletion; response body is intentionally empty.
- `400 Bad Request`: invalid JSON, missing/invalid title, unsupported fields, invalid date/boolean, or malformed ObjectId.
- `404 Not Found`: valid ID with no matching task, or unknown route.
- `500 Internal Server Error`: unexpected server or database error.

PUT is implemented as a full replacement of the editable task representation. Therefore, include `title` in every PUT body. Omitted optional fields are reset to their defaults. The controller validates input before updating the document.

## 7. Postman collection

Import `postman/Todo-List-API.postman_collection.json` into Postman. The collection uses `baseUrl` and `taskId` variables. Run **Create task** first; its test script saves the returned task ID into the collection variable. Then run the read, update, and delete requests. The collection includes validation and not-found examples as well.

## 8. GitHub publication

1. Create a public repository on GitHub, for example `todo-list-rest-api`.
2. In the VS Code terminal, initialize Git and commit the project:

```bash
git init
git add .
git commit -m "Build To-Do List REST API"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/todo-list-rest-api.git
git push -u origin main
```

3. Replace `YOUR_USERNAME` with your GitHub username.
4. Confirm the repository visibility is **Public** and open the repository URL in a private/incognito browser window to verify public access.
5. Do not upload `.env` or `node_modules`.

## 9. Operational walkthrough video (3–5 minutes)

Suggested sequence:
- 0:00–0:30: show project structure and explain the stack.
- 0:30–1:00: show MongoDB running and the Compass connection.
- 1:00–1:40: start the API and create a task in Postman.
- 1:40–2:20: retrieve all tasks, filter completed tasks, and retrieve one task.
- 2:20–3:00: update the task and show the updated document in Compass.
- 3:00–3:30: delete the task and show the 204 response.
- 3:30–4:00: demonstrate missing-title validation and a 404 response.
- 4:00–4:30: briefly show the README and public GitHub repository.

Record your actual screen and actual API responses. Do not present placeholder screenshots as test evidence.