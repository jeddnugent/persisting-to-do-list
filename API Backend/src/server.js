//Seperating App and Server logic to implenet unit testing with Jest Supertest
import app from "./app.js"

const port = 3000;

app.listen(port, () => {
	console.log(`Server running on http://localhost:${port}`);
});