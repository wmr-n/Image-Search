const apiKey = "jYmPpfvVKLntgYvfbWd5GPFKJw4DvI9qRAHwK97S_EM";

const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');
const resultsDiv = document.getElementById('results');
const showMoreBtn = document.getElementById('show-more-btn');

let currentPage = 1;
let keyword = '';

async function searchImages() {
    keyword = searchInput.value;
    const apiUrl = `https://api.unsplash.com/search/photos?query=${keyword}&page=${currentPage}&client_id=${apiKey}&per_page=12`;

    const response = await fetch(apiUrl);
    const data = await response.json();

    if (currentPage === 1) {
        resultsDiv.innerHTML = '';
        showMoreBtn.style.display = 'none';
    };

    const results = data.results;

    results.map(image => {
        const imgElement = document.createElement('img');
        imgElement.src = image.urls.small;
        const imgLink = document.createElement('a');
        imgLink.href = image.links.html;
        imgLink.target = '_blank';

        imgLink.appendChild(imgElement);
        resultsDiv.appendChild(imgLink);
    });
    showMoreBtn.style.display = 'block';
}

searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentPage = 1;
    resultsDiv.innerHTML = '';
    searchImages();
});

showMoreBtn.addEventListener('click', () => {
    currentPage++;
    searchImages();
    showMoreBtn.style.display = 'none';
});