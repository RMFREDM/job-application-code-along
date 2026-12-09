import { PrismaClient } from "@prisma/client";
import express from "express";

const app = express();
app.use(express.json());
const port = 3000;
const prisma = new PrismaClient();

app.get("/", (req, res) => {
	res.send("Hello World!");
});

// create an endpoint for creating new users
app.post("/signup", async (req, res) => {
	try {
		// access the request's body for the email and password
		const body = req.body;
		const { email, password } = body;

		// throw an error if there is no email or password
		if (!email) throw new Error("Email missing");
		if (!password) throw new Error("Password missing");

		// create the new user and send a response
		await prisma.user.create({
			data: {
				email,
				password,
			},
		});
		res.status(200).json({ message: "User successfully created" });
	} catch (error) {
		// log the error
		console.log("Error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

// create an endpoint for signing in
app.post("/login", async (req, res) => {
	try {
		// access the request body
		const body = req.body;
		const { email, password } = body;

		const existingUser = await prisma.user.findUnique({
			where: {
				email,
			},
		});
	} catch (error) {
		// log the error
		console.log("Error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

// create an endpoint for retrieving all job applications
app.get("/job-applications", async (req, res) => {
	try {
		// query the database for all applications
		const result = await prisma.jobApplication.findMany();
		console.log("Result");
		console.log(result);

		// send a json result
		res.status(200).json(result);
	} catch (error) {
		// log the error
		console.log("Error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
