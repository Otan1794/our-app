# To-Do List App

A simple to-do list application built with Node.js and Express.

## Features

- Add new tasks
- View all tasks
- Delete tasks
- Basic styling

## Installation

1. Make sure you have Node.js installed (version 14 or higher).
2. Clone or download this repository.
3. Navigate to the project directory.
4. Run `npm install` to install dependencies.

## Running the App

1. Run `npm start` to start the server.
2. Open your browser and go to `http://localhost:3000`.

## Development

For development with auto-restart, run `npm run dev` (requires nodemon).

## API Endpoints

- `GET /api/todos` - Get all todos
- `POST /api/todos` - Add a new todo (body: { "text": "task" })
- `PUT /api/todos/:id` - Update a todo (body: { "completed": true })
- `DELETE /api/todos/:id` - Delete a todo

## Future Enhancements

- Add database persistence
- User authentication
- Google Maps integration
- Budget tracker