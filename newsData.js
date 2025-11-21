const newsList = document.querySelector(".news-list");

async function getNews(countryName) {
  try {
    if (!countryName) return null;

    const API = `https://api.worldnewsapi.com/search-news?api-key=b9dda5dec8a74a48899e5369ba9adf9e&text=all&source-countries=${countryName}`;
    const res = await fetch(API);

    const newsData = await res.json();

    return newsData;
  } catch (error) {
    console.log(error);
    return null;
  }
}

function showNews(news) {
  if (!news || !news.news || news.news.length === 0) {
    newsList.innerHTML = `
      <div class="temp">No News Found</div>
    `;
    return;
  }

  function timeAgo(dateString) {
    const published = new Date(dateString);
    const now = new Date();

    const diffMs = now - published; 

    const diffMin = Math.floor(diffMs / 60000);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    if (diffMin < 1) return "Just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHour < 24) return `${diffHour}h ago`;

    return `${diffDay}d ago`;
  }

  const top10 = news.news.slice(0, 10);

  newsList.innerHTML = top10
    .map((item) => {
      return `
        <div class="news-item">
          <div class="news-thumb">
            <img src="${
              item.image || "https://via.placeholder.com/200"
            }" alt="News" class="news-img" data-url="${item.url}"/>
          </div>

          <div class="news-body">
            <div class="n-title">${item.title}</div>
            <div class="n-src">
              ${item.author || "Unknown Source"} · ${timeAgo(item.publish_date)}
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  const image = document.querySelectorAll(".news-img");

  image.forEach((img) => {
    img.addEventListener("click", (e) => {
      const url = e.target.getAttribute("data-url");
      if (url) {
        window.open(url, "_blank");
      }
    });
  });
}
