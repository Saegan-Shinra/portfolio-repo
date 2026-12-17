const githubStatus = document.querySelector("#github-status");
const githubDetails = document.querySelector("#github-details");
const githubRefresh = document.querySelector("#github-refresh");

async function loadGithubProfile() {
	githubStatus.textContent = "Loading GitHub profile...";
	githubDetails.hidden = true;
	githubRefresh.disabled = true;

	try {
		const response = await fetch("https://api.github.com/users/Saegan-Shinra");
		if (!response.ok) {
			throw new Error("GitHub request failed.");
		}

		const profile = await response.json();
		if (!Number.isInteger(profile.public_repos) || !Number.isInteger(profile.followers)) {
			throw new Error("GitHub returned unexpected data.");
		}

		githubDetails.textContent = "Public repositories: " + profile.public_repos +
			" | Followers: " + profile.followers;
		githubDetails.hidden = false;
		githubStatus.textContent = "GitHub profile updated.";
	} catch (error) {
		githubStatus.textContent = "The GitHub profile could not load. Please try again.";
	} finally {
		githubRefresh.disabled = false;
	}
}

githubRefresh.addEventListener("click", loadGithubProfile);
loadGithubProfile();
