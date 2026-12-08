import { PrismaClient } from "@prisma/client";
import { error } from "console";
import { errorMonitor } from "events";
import express from "express";

const app = express();
const port = 3000;
const prisma = new PrismaClient();

app.get("/", (req, res) => {
	res.send("Hello World!");
});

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
