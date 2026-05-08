const input = document.getElementById("search");
const autocomplete = document.getElementById("autocomplete");
const repoList = document.getElementById("repo-list");

function debounce(fn, delay) {
    let timeout;

    return function () {
        clearTimeout(timeout);

        timeout = setTimeout(() => {
            fn();
        }, delay);
    };
}

async function fetchRepos(query) {
    const response = await fetch(
        `https://api.github.com/search/repositories?q=${query}&per_page=5`
    );

    const data = await response.json();

    return data.items;
}

async function showRepos() {
    const query = input.value.trim();

    autocomplete.innerHTML = "";

    if (query === "") {
        return;
    }

    const repos = await fetchRepos(query);

    repos.forEach((repo) => {
        const li = document.createElement("li");
        li.textContent = repo.name;

        li.addEventListener("click", function () {
            addRepo(repo);

            input.value = "";
            autocomplete.innerHTML = "";
        });

        autocomplete.appendChild(li);
    });
}

function addRepo(repo) {
    const div = document.createElement("div");
    div.classList.add("repo-item");

    div.innerHTML = `
        <div>
            Name: ${repo.name}<br>
            Owner: ${repo.owner.login}<br>
            Stars: ${repo.stargazers_count}
        </div>
        <button class="delete-btn">X</button>
    `;

    const button = div.querySelector("button");

    button.addEventListener("click", function () {
        div.remove();
    });

    repoList.appendChild(div);
}

const searchRepos = debounce(showRepos, 500);

input.addEventListener("input", searchRepos);