import { faker } from "@faker-js/faker/.";
import { Prisma, Status } from "@prisma/client";

type JobApplicationData = Prisma.JobApplicationCreateInput;
// enum Status {
// 	NOT_APPLIED,
// 	AWATING_FEEDBACK,
// 	INTERVIEWED,
// 	OFFER_EXTENDED,
// 	OFFER_ACCEPTED,
// 	REJECTED,
// }

export default function generateJobApplicationData(): JobApplicationData {
	return {
		company: faker.company.name(),
		role: faker.commerce.department(),
		notes: faker.lorem.sentence(),
		status: faker.helpers.arrayElements(Object.values(Status)),
		user: {
			email: faker.internet.email(),
			password: faker.internet.password(),
		},
	};
}
