let games = [];

const files = [
    "data/A.json",
    "data/F.json",
    "data/N.json",
    "data/P.json",
    "data/S.json",
    "data/し.json",
    "data/そ.json",
    "data/に.json",
    "data/ほ.json"
    
];

Promise.all(
    files.map(file =>
        fetch(file).then(res => res.json())
    )
)
.then(dataArrays => {
    games = dataArrays.flat();
    display([]);
});

const search = document.getElementById("search");

search.addEventListener("input", () => {

    const keyword = search.value.toLowerCase();

    if (keyword.trim() === "") {
        display([]);
        return;
    }

    const result = games
    .filter(game => {

        const titleMatch =
            game.title
                .toLowerCase()
                .includes(keyword);

        const aliasMatch =
            game.aliases &&
            game.aliases.some(alias =>
                alias
                    .toLowerCase()
                    .includes(keyword)
            );

    return titleMatch || aliasMatch;
})
    .sort((a, b) => {

        const aTitle = a.title.toLowerCase();
        const bTitle = b.title.toLowerCase();

        const aStarts = aTitle.startsWith(keyword);
        const bStarts = bTitle.startsWith(keyword);

        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;

        return aTitle.localeCompare(bTitle);
    })
    .slice(0, 10);

    display(result);
});

function display(list) {

    const results =
        document.getElementById("results");

    results.innerHTML = "";

    list.forEach(game => {

        results.innerHTML += `
        <a class="result-card"
           href="game.html?id=${game.id}">

            <img
                class="result-icon"
                src="${game.icon}"
                alt="${game.title}"
            >

            <div class="result-title">
                ${game.title}
            </div>

        </a>
        `;
    });
}

const form =
document.getElementById("searchForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const keyword = search.value.toLowerCase().trim();

    if (!keyword) return;

    const result = games
        .filter(game => {

            const titleMatch =
                game.title
                    .toLowerCase()
                    .includes(keyword);

            const aliasMatch =
                game.aliases &&
                game.aliases.some(alias =>
                    alias
                        .toLowerCase()
                        .includes(keyword)
                );

            return titleMatch || aliasMatch;
        })
        .sort((a, b) => {

            const aTitle = a.title.toLowerCase();
            const bTitle = b.title.toLowerCase();

            const aStarts = aTitle.startsWith(keyword);
            const bStarts = bTitle.startsWith(keyword);

            if (aStarts && !bStarts) return -1;
            if (!aStarts && bStarts) return 1;

            return aTitle.localeCompare(bTitle);
        });

    if (result.length > 0) {

        window.location.href =
            `game.html?id=${result[0].id}`;

    }

});