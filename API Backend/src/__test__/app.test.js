import request from 'supertest';
import app from '../app.js';
import { resetTasks, pushTask, getTask } from '../app.js';


describe('Testing GET /tasks route', () => {
	beforeEach(() => {
		const task1 = {
			id: 1,
			title: "Test",
			completed: false
		}
		const task2 = {
			id: 2,
			title: "Test2",
			completed: true
		}
		pushTask(task1)
		pushTask(task2)
		return;
	});

	afterEach(() => {
		return resetTasks()
	});

	it('should return a JSON obj with all the test values', async () => {
		const response = await request(app).get("/tasks")
		expect(response.headers['content-type']).toEqual(expect.stringContaining("json"))
	});

	it('should return exactly 1 task which is in a JSON array and cotains the property title', async () => {
		const response = await request(app).get('/tasks');

		expect(response.statusCode).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
		expect(response.body.length).toBe(2);
		expect(response.body[0]).toHaveProperty('id');
		expect(response.body[0]).toHaveProperty('title');
		expect(response.body[0]).toHaveProperty('completed');
	});

})

describe('Testing POST /tasks route ', () => {
	it('should return a 201 status code when correct JSON obj is being passed through', async () => {
		const response = await request(app).post("/tasks").send({
			id: 1,
			title: "Test",
			completed: false
		})
		expect(response.statusCode).toBe(201)
	});

	it('should return 400 error code when any of the expected JSON fields are missing', async () => {
		const bodyData = [
			{ id: 1, title: "Test" },
			{ title: "Test", completed: false },
			{ id: 1, completed: false },
			{ id: 1, title: "", completed: false },
		]

		for (const body of bodyData) {
			const response = await request(app).post("/tasks").send({ body })
			expect(response.statusCode).toBe(400)
		}
	});

	it('should return staus code 400 error when any of the expected JSON fields are incorrectly typed', async () => {
		const bodyData = [
			{ id: "1", title: "Test", completed: false },
			{ id: 1, title: 5, completed: false },
			{ id: 1, title: "Test", completed: "not complete" },
		]

		for (const body of bodyData) {
			const response = await request(app).post("/tasks").send({ body })
			expect(response.statusCode).toBe(400)
		}
	});
})

describe('Testing PUT /tasks/:id route', () => {
	beforeEach(() => {
		const task = {
			id: 1,
			title: "Test",
			completed: false
		}
		return pushTask(task)
	});

	afterEach(() => {
		return resetTasks()
	});

	it('should retun status code 404 when an id is provided that does not exist in memeory', async () => {
		const response = await request(app).put("/tasks/5").send({
			id: 1,
			title: "Test",
			completed: false
		})
		expect(response.statusCode).toBe(404)
	});

	it('should return status code 200 and complete JSON Task obj when the correct data is sent through for updating to an existing record', async () => {
		const response = await request(app).put(`/tasks/1`).send({
			id: 1,
			title: "Test",
			completed: true
		})
		expect(response.statusCode).toBe(200)
		expect(response.headers['content-type']).toEqual(expect.stringContaining("json"))
		expect(response.body).toHaveProperty('id');
		expect(response.body).toHaveProperty('title');
		expect(response.body).toHaveProperty('completed');
	});

	it('should return 400 error code when any of the expected JSON fields are missing', async () => {
		const bodyData = [
			{ id: 1, title: "Test" },
			{ title: "Test", completed: false },
			{ id: 1, completed: false },
		]

		for (const body of bodyData) {
			const response = await request(app).put("/tasks/1").send({ body })
			expect(response.statusCode).toBe(400)
		}
	});

	it('should return staus code 400 error when any of the expected JSON fields are incorrectly typed', async () => {
		const bodyData = [
			{ id: "1", title: "Test", completed: false },
			{ id: 1, title: 5, completed: false },
			{ id: 1, title: "Test", completed: "not complete" },
		]

		for (const body of bodyData) {
			const response = await request(app).put("/tasks/1").send({ body })
			expect(response.statusCode).toBe(400)
		}
	});

	it('should return an updated Task which matches the given JSON obj', async () => {
		const expectedResponse = {
			id: 1,
			title: "Updated Task",
			completed: true
		};

		const response = await request(app).put("/tasks/1").send(expectedResponse)
		expect(response.statusCode).toBe(200);
		expect(response.body).toEqual(expectedResponse);

	});
})

describe('Testing DELETE /tasks/:id route', () => {
	beforeEach(() => {
		const task = {
			id: 1,
			title: "Test",
			completed: false
		}
		return pushTask(task)
	});

	afterEach(() => {
		return resetTasks()
	});

	it('should return a 404 status code if the ID provided is not of type number ', async () => {
		const response = await request(app).delete("/tasks/number");
		expect(response.statusCode).toBe(404);
	});

	it('should return a status code of 404 if the provided ID does not exist in memeory', async () => {
		const response = await request(app).delete("/tasks/5");
		expect(response.statusCode).toBe(404);
	});

	it('should return a staus code of 204 if the provided ID exits', async () => {
		const response = await request(app).delete("/tasks/1");
		expect(response.statusCode).toBe(204);
		expect(getTask(1) == false);
	});
})






