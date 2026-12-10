import { PrismaClient } from "@prisma/client";
import express from "express";
import jwt from "jsonwebtoken";
import auth, { CustomRequest } from "./auth";
import bcrypt from "bcrypt";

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

		// generate the salt for the password
		const salt = await bcrypt.genSalt(8);

		// create the new user and send a response
		await prisma.user.create({
			data: {
				email,
				password: await bcrypt.hash(password, salt),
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
		if (!email) throw new Error("Email is required");

		const existingUser = await prisma.user.findUnique({
			where: {
				email,
			},
			select: {
				id: true,
				password: true,
			},
		});

		// throw an error if no user was found
		if (!existingUser) throw new Error("No account with that email");

		// compare the two passwords
		const passwordIsValid = await bcrypt.compare(
			password,
			existingUser.password,
		);
		if (!passwordIsValid) throw new Error("Password doesn't match");

		// create JSON Web Token to hold account
		const token = jwt.sign(
			{ id: existingUser.id, email },
			process.env.AUTH_SECRET as string,
		);
		res.status(200).json({
			message: "Successfully logged in",
			token,
		});
	} catch (error) {
		// log the error
		console.log("Error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

// create an endpoint for retrieving all job applications
app.get("/job-applications", auth, async (req: CustomRequest, res) => {
	// get the user information
	const user = req.user;

	try {
		if (!user) throw new Error("Invalid login");

		// query the database for all applications
		const result = await prisma.jobApplication.findMany({
			where: {
				userEmail: user.email,
			},
		});
		console.log("Result");
		console.log(result);

		// send a json result
		res.status(200).json({ jobApplications: result });
	} catch (error) {
		// log the error
		console.log("Error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

// create an endpoint for creating new job applications
app.post("/job-applications", auth, async (req: CustomRequest, res) => {
	// get the user information
	const user = req.user;

	// get the request body
	const body = req.body;
	const { company, role, dateApplied, notes, status } = body;

	try {
		// ensure necessary elements are present
		if (!user?.email) throw new Error("Not logged in");
		if (!company) throw new Error("Company is required");
		if (!role) throw new Error("Role is required");
		if (!status) throw new Error("Status is required");

		const createdApplication = await prisma.jobApplication.create({
			data: {
				company,
				role,
				dateApplied,
				notes,
				status,
				userEmail: user.email,
			},
			select: {
				id: true,
			},
		});

		res.status(200).json({
			message: `Created job application with id ${createdApplication.id}`,
		});
	} catch (error) {
		console.log("error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

// create an endpoint for updating job applications
app.put("/job-applications/:id", auth, async (req: CustomRequest, res) => {
	// get the user information
	const user = req.user;

	// get the request body
	const body = req.body;
	const { company, role, dateApplied, notes, status } = body;
	const id = req.params.id as string;

	try {
		// ensure necessary elements are present
		if (!user?.email) throw new Error("Not logged in");
		if (!id) throw new Error("Id is required");
		if (!company) throw new Error("Company is required");
		if (!role) throw new Error("Role is required");
		if (!status) throw new Error("Status is required");

		await prisma.jobApplication.update({
			where: {
				id,
			},
			data: {
				company,
				role,
				dateApplied,
				notes,
				status,
				userEmail: user.email,
			},
		});

		res.status(200).json({
			message: `Updated job application with id ${id}`,
		});
	} catch (error) {
		console.log("error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

// create an endpoint for deleting job applications
app.delete("/job-applications/:id", auth, async (req: CustomRequest, res) => {
	// get the user information and application id
	const user = req.user;
	const id = req.params.id as string;

	try {
		// ensure necessary elements are present
		if (!user?.email) throw new Error("Not logged in");
		if (!id) throw new Error("Id is required");

		await prisma.jobApplication.delete({
			where: {
				id,
			},
		});

		res.status(200).json({
			message: `Successfully deleted job application with id ${id}`,
		});
	} catch (error) {
		console.log("error");
		console.log(error);
		res.status(400).json({ message: `Error: ${error}` });
	}
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});
