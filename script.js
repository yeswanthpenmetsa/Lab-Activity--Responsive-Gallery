// JavaScript source code
const galleryData = [
  { url: "https://picsum.photos/id/1015/400/300", caption: "Mountain View", favorite: true },
  { url: "https://picsum.photos/id/1021/400/300", caption: "Cityscape", favorite: false },
  { url: "https://picsum.photos/id/1033/400/300", caption: "Forest Path", favorite: true },
  { url: "https://picsum.photos/id/1040/400/300", caption: "Ocean Blue", favorite: false },
  { url: "https://picsum.photos/id/1062/400/300", caption: "Golden Sunset", favorite: true },
  { url: "https://picsum.photos/id/1056/400/300", caption: "Foggy Hills", favorite: false }
];

const gallery = document.getElementById("gallery");
const toggleBtn = document.getElementById("toggleTheme");
const filterBtn = document.getElementById("filterFavorites");

let showFavoritesOnly = false;

// Render Gallery Function
function renderGallery(data) {
  gallery.innerHTML = ""; // Clear gallery

  const filteredData = showFavoritesOnly ? data.filter(img => img.favorite) : data;

  filteredData.forEach(photo => {
    const item = document.createElement("div");
    item.className = "gallery-item";

    item.innerHTML = `
      <img src="${photo.url}" alt="${photo.caption}">
      <div class="caption">${photo.caption}</div>
    `;

    gallery.appendChild(item);
  });
}

// Toggle Light/Dark Theme
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});

// Filter Favorites
filterBtn.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;
  filterBtn.textContent = showFavoritesOnly ? "Show All" : "Show Favorites Only";
  renderGallery(galleryData);
});

// Initial render
renderGallery(galleryData);

