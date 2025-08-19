// ✅ Your NewsAPI key
const API_KEY = "4cf09469ada7479f867ad76f750719be";  
const BASE_URL = "https://newsapi.org/v2";

// Fetch top headlines (default)
async function fetchNews() {
  const url = `${BASE_URL}/top-headlines?country=us&apiKey=${API_KEY}`;
  getNews(url);
}

// Fetch by category
function getCategory(category) {
  const url = `${BASE_URL}/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;
  getNews(url);
}

// Fetch by search
function searchNews() {
  const query = document.getElementById("searchInput").value;
  if (!query) return alert("Please enter a search term!");
  const url = `${BASE_URL}/everything?q=${query}&apiKey=${API_KEY}`;
  getNews(url);
}

// Main fetcher
async function getNews(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const data = await response.json();

    if (data.articles && data.articles.length > 0) {
      displayNews(data.articles);
    } else {
      document.getElementById("news-container").innerHTML = "<p>No news available.</p>";
    }
  } catch (error) {
    console.error("Error fetching news:", error);
    document.getElementById("news-container").innerHTML = "<p>Failed to load news. Try again later.</p>";
  }
}

// Render UI
function displayNews(articles) {
  const newsContainer = document.getElementById("news-container");
  newsContainer.innerHTML = "";

  articles.forEach(article => {
    const newsCard = document.createElement("div");
    newsCard.classList.add("news-card");

    newsCard.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/300'}" alt="News Image">
      <h3>${article.title}</h3>
      <p>${article.description || "No description available."}</p>
      <small>Source: ${article.source.name}</small><br>
      <small>Published: ${new Date(article.publishedAt).toLocaleDateString()}</small><br>
      <a href="${article.url}" target="_blank">Read more</a>
    `;

    newsContainer.appendChild(newsCard);
  });
}

// Load default headlines
fetchNews();
