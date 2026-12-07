import { PrismaClient } from "@prisma/client";
import {
	generateJobApplicationData,
	generateUsersData,
} from "../generate-job-application-data";

const prisma = new PrismaClient();

async function main() {
	await prisma.user.createMany({
		data: generateUsersData(),
	});
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prisma.$disconnect;
		process.exit(1);
	});
