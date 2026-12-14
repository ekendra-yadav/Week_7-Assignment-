# To-Do List REST API — Project Report

> **Important:** This is a report draft with screenshot placeholders. Replace all bracketed student/course details, add your public GitHub URL, and insert screenshots from your own running application before submission.

## Cover Page
**To-Do List REST API**  
Design and Implementation of a RESTful Task Management Service  
Student Name: [Your Full Name]  
Course: [Course Name and Code]  
Instructor: [Instructor Name]  
Institution: [Institution Name]  
Submission Date: [Month Day, 2026]  
GitHub Repository: [Insert public repository URL]

## Introduction
Task management applications help people organize responsibilities by recording work, tracking progress, and setting due dates. A collaborative To-Do List application needs a reliable server-side interface so that different clients can create, retrieve, update, and remove task records through a consistent set of requests. This project develops the backend REST API for such an application. It focuses on resource-based routing, validation, HTTP status codes, middleware, and persistent database storage.

The API is implemented with Node.js and Express.js, while MongoDB stores task documents and Mongoose defines and validates the data model. MongoDB Compass is used as a graphical tool to inspect the local database. The project is designed as a backend service rather than a complete front-end application. This keeps the implementation focused on the assignment requirements while allowing tools such as Postman to act as API clients.

The main objective is to provide a functional collection of endpoints for task resources. The service accepts valid JSON input, rejects invalid task data, returns useful status codes, and preserves records in MongoDB between server restarts. It also supports filtering tasks by completion state and provides consistent error responses when a task or route cannot be found.

Node.js provides the JavaScript runtime for the server, and Express.js organizes request handling through routes and middleware. Mongoose maps JavaScript objects to MongoDB documents and applies schema-level rules. The use of resource nouns and HTTP methods keeps the interface predictable. Bogner et al. (2023) reported that violating REST API design rules negatively affected participants’ ability to understand API examples in most of the rules they tested. This supports using consistent paths and method semantics in this project.

[Figure 1 placeholder: Project folder structure in VS Code.]

## System Design and Database Model
The API follows a layered structure. The route module maps HTTP methods and URL paths to controller functions. The controller validates request data and coordinates database operations through the Task model. The model defines the fields and constraints for each task. Shared middleware handles unknown routes and unexpected errors. This separation makes each part easier to read and maintain than placing all application logic in a single server file.

Each task document contains a MongoDB-generated ObjectId, a required title, an optional description, a completion flag, an optional due date, and automatic creation and update timestamps. The title is trimmed and limited to 100 characters. The isCompleted field defaults to false, while description defaults to an empty string and dueDate defaults to null. Mongoose timestamps automatically maintain createdAt and updatedAt values.

| Method and route | Purpose | Success response |
|---|---|---|
| POST /api/tasks | Create a task | 201 Created |
| GET /api/tasks | List tasks; optional completed filter | 200 OK |
| GET /api/tasks/:id | Retrieve one task | 200 OK |
| PUT /api/tasks/:id | Replace editable task fields | 200 OK |
| DELETE /api/tasks/:id | Remove a task | 204 No Content |

The API uses plural resource naming for the task collection. POST creates a new resource, GET retrieves representations, PUT replaces the editable task representation, and DELETE removes a resource. A completed query parameter filters the collection without creating a separate endpoint. Bogner et al. (2023) found that REST design-rule violations reduced understandability for 11 of the 12 rules in their experiment, reinforcing the value of conventional resource paths and HTTP method usage.

[Figure 2 placeholder: Task schema and route implementation.]

## Implementation Details
The server uses express.json() to parse incoming JSON request bodies. The task controller checks that the body is an object, the title is present where required, and the title is a non-empty string after trimming. It also checks the maximum title length, description type, Boolean completion value, date format, and unsupported fields. Invalid input receives a 400 Bad Request response with a concise message and validation details. MongoDB identifiers are checked before database lookups so malformed IDs are not treated as missing records.

The application connects to the local MongoDB instance using the MONGODB_URI environment variable. The default connection string targets the local server at 127.0.0.1 on port 27017 and uses the todo_list_db database. When a task is created, Mongoose writes a document to the tasks collection. The GET operations read stored documents, and the update and delete operations modify or remove the document identified by its ObjectId. Because the data is stored in MongoDB, it remains available after the Node.js process is stopped and restarted.

The PUT operation is implemented as a complete replacement of the editable task fields. Therefore, a valid PUT request must include a title. If optional fields are omitted, the controller resets them to their defaults. The update operation enables Mongoose validators and returns the updated document. A valid ID that does not match a stored task receives a 404 Not Found response.

A not-found middleware returns a JSON 404 response for unknown routes. The final error handler catches malformed JSON, Mongoose validation errors, casting errors, and unexpected runtime or database failures. It logs technical details on the server but returns a generic 500 Internal Server Error message to the client. This avoids exposing stack traces or internal implementation details through the API.

[Figure 3 placeholder: Express server, controller validation, and error middleware.]

## Testing Approach and Results
The supplied Postman collection contains requests for creating a task, retrieving all tasks, filtering completed tasks, retrieving one task, updating a task, and deleting a task. It also includes a missing-title request and a request for a non-existent task. The Create task request stores the returned MongoDB ObjectId in a collection variable so later requests can reuse the same resource identifier. The collection is intended to be run against the locally running server.

The expected behavior is that a valid create request returns 201 and a task object; list and individual read requests return 200; a valid update returns 200 with the updated task; and a successful delete returns 204 with an empty response body. Invalid task input should return 400, while a valid but unknown task identifier should return 404. Unexpected server or database failures should return a generic 500 response. These are expected outcomes defined by the implementation and should be confirmed by running the requests on the student's computer.

The MongoDB Compass check provides a second view of persistence. After a task is created, the database and tasks collection can be opened in Compass to inspect the saved document and its timestamps. After an update, the document should show the changed values. After deletion, the corresponding document should no longer appear. Golmohammadi et al. (2023) reviewed research on RESTful API testing and described the challenges of testing network-facing services that depend on external components such as databases. This project therefore combines endpoint-level Postman checks with direct database inspection.

[Figure 4 placeholder: Postman POST request with 201 Created response.]  
[Figure 5 placeholder: MongoDB Compass showing a saved task document.]  
[Figure 6 placeholder: Postman update/delete and validation/not-found responses.]

The complete source project, README, HTTP request file, and Postman collection are organized for publication in a public GitHub repository. The repository URL must be added to the cover page after the student pushes the project and verifies public access. A 3–5 minute screen recording should demonstrate the running API, database connection, all CRUD operations, filtering, validation, error responses, and the corresponding database changes.

## Conclusion
This project provides a backend REST API for a To-Do List application using Express.js, Mongoose, and a local MongoDB database. It implements the required task data model and the main create, read, update, and delete operations. It also supports completion filtering, validates request data, checks resource identifiers, and uses centralized middleware for route and server errors. The Postman collection provides repeatable requests for checking the API, while MongoDB Compass allows the stored task documents to be inspected.

The project meets the core technical goals of the assignment when it is configured and run with a working local MongoDB service. Before submission, the student should execute every Postman request, capture genuine screenshots, record the operational walkthrough, and publish the code to a public GitHub repository. Possible future improvements include user authentication, task ownership, pagination, automated integration tests, and deployment to a hosted environment. These features would be useful for a real collaborative product but are outside the current assignment scope.

## References
Bogner, J., Kotstein, S., & Pfaff, T. (2023). Do RESTful API design rules have an impact on the understandability of Web APIs? *Empirical Software Engineering, 28*, Article 132. https://doi.org/10.1007/s10664-023-10367-y

Golmohammadi, A., Zhang, M., & Arcuri, A. (2023). Testing RESTful APIs: A survey. *ACM Transactions on Software Engineering and Methodology, 33*(1). https://doi.org/10.1145/3617175
