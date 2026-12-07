import { Prisma, Status } from "@prisma/client";
import { faker } from "@faker-js/faker";

type JobApplicationData = Omit<Prisma.JobApplicationCreateInput, "user">;
// enum Status {
// 	NOT_APPLIED,
// 	AWATING_FEEDBACK,
// 	INTERVIEWED,
// 	OFFER_EXTENDED,
// 	OFFER_ACCEPTED,
// 	REJECTED,
// }

export function generateJobApplicationsData(): JobApplicationData[] {
	const jobApplicationsData: JobApplicationData[] = [];
	const length = faker.number.int({ min: 1, max: 5 });
	for (let i = 0; i < length; i++) {
		const jobApplicationData = generateJobApplicationData();
		jobApplicationsData.push(jobApplicationData);
	}

	return jobApplicationsData;
}

export function generateJobApplicationData(): JobApplicationData {
	return {
		company: faker.company.name(),
		role: faker.commerce.department(),
		notes: faker.lorem.sentence(),
		status: faker.helpers.arrayElement(Object.values(Status)),
	};
}

type UserData = Prisma.UserCreateInput;

export function generateUsersData(): UserData[] {
	const usersData: UserData[] = [];
	const length = faker.number.int({ min: 2, max: 4 });
	for (let i = 0; i < length; i++) {
		const userData = generateUserData();
		usersData.push(userData);
	}

	return usersData;
}

export function generateUserData(): UserData {
	return {
		email: faker.internet.email(),
		password: faker.internet.password(),
		jobApplications: {
			create: generateJobApplicationsData(),
		},
	};
}
