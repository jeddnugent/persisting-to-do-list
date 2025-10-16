import express from "express";
import cors from 'cors';

const app = express();

//In-memory data persistence
let Tasks = [];

//Usage of Cors middleware allows API to receive calls from frontend which the browser will block by deafult
app.use(
	cors({
		origin: "http://localhost:5173"
	})
);

//Express middleware which allows the parsing of JSON objs 
app.use(express.json());

//Error handling helper function to ensure task objs have the correct typing and are not null
function validateTask(task) {
	//Id Error Checking for Int type and null value
	if (!Number.isInteger(task.id) || task.id == null) {
		return 'Invalid ID';
	}

	//Title Error Checking for String type and null value
	if (typeof task.title !== "string" || task.title == null || task.title == "") {
		return 'Invalid Title';
	}

	//Completed Error Checking for Bool type and null value
	if (typeof task.completed !== "boolean" || task.completed == null) {
		return 'Invalid Completed';
	}
}

//Helper function for test cases to make sure I am always using a clean start
export function resetTasks() {
	Tasks = [];
}

//Helper function to populate the array and not have to rely on a different express route to isolate testing
export function pushTask(task) {
	Tasks.push(task);
}

//Helper function for delete route testing to ensure item no longer is within the memeory
export function getTask(id) {
	if (Tasks.findIndex((task) => task.id == id) == -1) {
		return false;
	}
	return true
}

//GET Tasks. Returns a list of tasks.
app.get('/tasks', (req, res) => {
	res.status(200).json(Tasks);
});


//POST Tasks. Adds a new task, accepts JSON
app.post('/tasks', (req, res) => {
	const newTask = req.body;

	//reusable error handling logic
	const error = validateTask(newTask);

	//returning 400 error code if any errors are returned from helper function
	if (error != null) {
		res.status(400).json({ error: error });
		return;
	}

	//Adding task item to in-memory array
	Tasks.push({
		id: newTask.id,
		title: newTask.title,
		completed: newTask.completed
	});

	res.status(201).json({ message: 'New task created successfully.' });
});

//PUT Task. Updates a task (e.g., mark as completed)
app.put('/tasks/:id', (req, res) => {
	const id = Number(req.params.id);

	//Fetches Index of Task with provided ID
	const foundIndex = Tasks.findIndex((task) => task.id == id);

	//Error check to see if a task with the provided ID exists to be updated
	if (foundIndex == -1) {
		res.status(404).json({ error: "Task with provided ID could not be found" })
		return;
	}

	//Assigning new task
	const newTask = req.body;

	//Reusing error handling as post and put both require full task objs
	const error = validateTask(newTask);
	if (error != null) {
		res.status(400).json({ error: error });
		return;
	}

	//Updating Tasks array with updated task obj at the found index
	Tasks[foundIndex] = {
		id: newTask.id,
		title: newTask.title,
		completed: newTask.completed
	}

	res.status(200).json(Tasks[foundIndex])
});

//DELETE Tasks. Deletes a task
app.delete('/tasks/:id', (req, res) => {
	const id = Number(req.params.id);

	//Fetches Index of Task with provided ID
	const foundIndex = Tasks.findIndex((task) => task.id == id);

	//Error check to see if a task with the provided ID exists to be deleted
	if (foundIndex == -1) {
		res.status(404).json({ error: "Task with provided ID could not be found" })
		return;
	}

	//Filter to reassign Tasks array to include everything except the deleted id
	Tasks = Tasks.filter((task) => { return task.id !== id; })

	res.status(204).json({ message: 'Task Deleted' });
});

//Exporting app to allow test cases to be run through supertest as it will do its own port binding
export default app;