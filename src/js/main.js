import "../css/styles.css";
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const form = document.querySelector("#search-form");
const input = document.querySelector('input[name="searchQuery"]');
const gallery = document.querySelector("#gallery");
const loader = document.querySelector("#loader");

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;

let lightbox;

function showLoader() {
  loader.classList.remove("is-hidden");
}

function hideLoader() {
  loader.classList.add("is-hidden");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const query = input.value.trim();
  if (!query) return;

  gallery.innerHTML = "";
  showLoader();
  input.value = "";

  fetch(`${BASE_URL}?key=${API_KEY}&q=${query}&image_type=photo&orientation=horizontal&safesearch=true`)
    .then((response) => response.json())
    .then((data) => {
      hideLoader();

      if (!data.hits || data.hits.length === 0) {
        iziToast.error({
          message: "Sorry, there are no images matching your search query!",
          position: "topRight",
        });
        return;
      }

      const markup = data.hits
        .map(
          (resim) => `
        <li>
          <a href="${resim.largeImageURL}">
            <img src="${resim.webformatURL}" alt="${resim.tags}" />
          </a>
          <div class="info">
            <p>
              <span class="info-label">Likes</span>
              <span class="info-value">${resim.likes}</span>
            </p>
            <p>
              <span class="info-label">Views</span>
              <span class="info-value">${resim.views}</span>
            </p>
            <p>
              <span class="info-label">Comments</span>
              <span class="info-value">${resim.comments}</span>
            </p>
            <p>
              <span class="info-label">Downloads</span>
              <span class="info-value">${resim.downloads}</span>
            </p>
          </div>
        </li>`
        )
        .join("");

      gallery.innerHTML = markup;

      if (!lightbox) {
        lightbox = new SimpleLightbox("#gallery a", {
          captionsData: "alt",
          captionDelay: 250,
        });
      } else {
        lightbox.refresh();
      }
    })
    .catch((error) => {
      hideLoader();
      iziToast.error({ message: error.message, position: "topRight" });
    });
});