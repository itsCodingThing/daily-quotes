import { Octokit } from "octokit";
import { retreiveEnv } from "./utils";

const env = await retreiveEnv();

export const octokit = new Octokit({ auth: env.GITHUB_TOKEN });

interface Quote {
	num: string;
	title: string;
	content: string;
}

export async function fetchQuotesJsonGist() {
	const gists = await octokit.rest.gists.list();

	const gist = gists.data.find(({ files }) => {
		if (!files) {
			return false;
		}

		const gist = files["quotes.json"];
		if (!gist) {
			return false;
		}

		return true;
	});

	if (!gist) {
		throw new Error("unable to find gist");
	}

	const raw_url = gist.files["quotes.json"].raw_url;
	if (!raw_url) {
		throw new Error("unable to find raw url");
	}

	const res = await fetch(raw_url);
	const data: Quote[] = await res.json();

	return data;
}
