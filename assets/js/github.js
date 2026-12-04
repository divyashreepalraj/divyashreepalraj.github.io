const githubUsername = "divyashreepalraj";
const githubApi = "https://api.github.com/users/" + githubUsername;
const githubProfile = "https://github.com/" + githubUsername;

async function fetchGithubData(path = "") {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    try {
        const response = await fetch(githubApi + path, { signal: controller.signal });
        if (!response.ok) {
            throw new Error("GitHub returned " + response.status);
        }
        return await response.json();
    } finally {
        clearTimeout(timeout);
    }
}

async function loadGithubProfile() {
    const profile = await fetchGithubData();
    if (!profile?.login || ![profile.public_repos, profile.followers, profile.following].every(Number.isInteger)) {
        throw new Error("Unexpected GitHub profile response");
    }

    const avatar = document.getElementById("github-avatar");
    if (profile.avatar_url) {
        const fallbackAvatar = avatar.getAttribute("src");
        avatar.addEventListener("error", () => {
            avatar.src = fallbackAvatar;
        }, { once: true });
        avatar.src = profile.avatar_url;
    }

    document.getElementById("github-name").textContent = profile.name || profile.login;
    const bio = document.getElementById("github-bio");
    bio.textContent = profile.bio || "";
    bio.hidden = !profile.bio;
    document.getElementById("repo-count").textContent = profile.public_repos;
    document.getElementById("followers").textContent = profile.followers;
    document.getElementById("following").textContent = profile.following;
}

async function loadGithubRepositories() {
    const repos = await fetchGithubData("/repos?sort=updated&per_page=3");
    if (!Array.isArray(repos) || repos.some(repo => !repo?.name)) {
        throw new Error("Unexpected GitHub repositories response");
    }

    const status = document.getElementById("repo-status");
    if (!repos.length) {
        status.textContent = "No public repositories are listed.";
        return;
    }

    const cards = repos.map(repo => {
        const card = document.createElement("div");
        card.className = "repo-card shimmer";

        const details = document.createElement("div");
        details.className = "repo_details";
        const title = document.createElement("h4");
        title.textContent = repo.name;
        const description = document.createElement("p");
        description.textContent = repo.description ?? "No description provided.";
        details.append(title, description);

        const link = document.createElement("a");
        link.href = githubProfile + "/" + encodeURIComponent(repo.name);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Open Repository →";
        card.append(details, link);
        return card;
    });

    document.getElementById("repo-container").replaceChildren(...cards);
    status.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
    const profileStatus = document.getElementById("github-profile-status");
    const repoStatus = document.getElementById("repo-status");
    repoStatus.textContent = "Loading latest repositories…";

    loadGithubProfile().catch(() => {
        profileStatus.textContent = "GitHub stats are temporarily unavailable.";
        profileStatus.hidden = false;
    });

    loadGithubRepositories().catch(() => {
        repoStatus.textContent = "Latest repositories are temporarily unavailable here. View them on GitHub.";
    });
});
