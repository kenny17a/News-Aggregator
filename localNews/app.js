const API_KEY = "e00ba9ec60b04764850d89147a236ec1"; // <-- replace with your free NewsAPI key
let page = 1;
let lastQuery = { q: "", category: "" };

const newsContainer = document.getElementById("newsContainer");
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const searchBtn = document.getElementById("searchBtn");
const loadMoreBtn = document.getElementById("loadMoreBtn");

// Fetch Nigeria news using 'everything' endpoint
async function fetchNigeriaNews(query = "", category = "", page = 1) {
	const url = new URL("https://newsapi.org/v2/everything");

	// Base query always includes 'Nigeria' to limit results
	let qString = "Nigeria";
	if (query) qString += ` ${query}`;
	if (category) qString += ` ${category}`;

	url.searchParams.set("q", qString);
	url.searchParams.set("page", page);
	url.searchParams.set("pageSize", 12);

	const res = await fetch(url, {
		headers: { "X-Api-Key": API_KEY },
	});

	const data = await res.json();
	return data.articles || [];
}

// Render articles
function renderNews(articles, append = false) {
	if (!append) newsContainer.innerHTML = "";

	articles.forEach((news) => {
		const card = document.createElement("div");
		card.className = "card";

		card.innerHTML = `
      <img src="${news.urlToImage || "https://via.placeholder.com/300"}" alt="">
      <div class="card-content">
        <h3>${news.title}</h3>
        <p>${news.description || ""}</p>
        <button onclick="window.open('${
					news.url
				}', '_blank')">Read More</button>
      </div>
    `;

		newsContainer.appendChild(card);
	});
}

// Load news
async function loadNews(append = false) {
	const articles = await fetchNigeriaNews(
		lastQuery.q,
		lastQuery.category,
		page
	);
	renderNews(articles, append);
}

// Event: Search
searchBtn.addEventListener("click", () => {
	lastQuery = {
		q: searchInput.value.trim(),
		category: categorySelect.value,
	};
	page = 1;
	loadNews();
});

// Event: Category change
categorySelect.addEventListener("change", () => {
	lastQuery.category = categorySelect.value;
	page = 1;
	loadNews();
});

// Event: Load More
loadMoreBtn.addEventListener("click", () => {
	page++;
	loadNews(true);
});

// Initial load
loadNews();
