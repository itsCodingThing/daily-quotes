import { Octokit } from "octokit";

export const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

export async function findQuotesJsonGist() {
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
		throw new Error("unable to file gist");
	}

	return { ...gist, raw_url: gist.files["quotes.json"].raw_url ?? "" };
}
