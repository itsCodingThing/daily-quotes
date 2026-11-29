import { faker } from "@faker-js/faker";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";
import { drizzle } from "drizzle-orm/d1";
import { getPlatformProxy } from "wrangler";
import * as authSchema from "@/db/schema/auth";

// check wrangler docs
const proxy = await getPlatformProxy<Env>();

const db = drizzle(proxy.env.db1);
const auth = betterAuth({
	emailAndPassword: {
		enabled: true,
	},
	database: drizzleAdapter(db, {
		provider: "sqlite",
		schema: authSchema,
	}),
});

const admins = Array.from({ length: 5 }).map((_, i) => {
	return {
		index: i,
		email: `admin${i}@email.com`,
		password: `admin${i}@password${i}`,
		name: faker.person.fullName(),
		address: faker.location.postalAddress(),
	};
});

for (const admin of admins) {
	console.log(`creating user ${admin.index}`);
	await auth.api.signUpEmail({
		body: { email: admin.email, password: admin.password, name: admin.name },
	});
	console.log(`created user ${admin.index}`);
}

await proxy.dispose();
