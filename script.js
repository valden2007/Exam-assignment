const articles = [
  {
    title: "Title 1",
    content: "1. Lorem ipsum dolor sit amet consectetur adipiscing elit. Consequuntur, nisi iure at assumenda recusandae ullam?"
  },
  {
    title: "Title 2",
    content: "2. Another example article content. This is the second article in the list."
  },
  {
    title: "Title 3",
    content: "3. The third article content. Click next to cycle back to the first article."
  }
];

let currentIndex = 0;
const titleElement = document.getElementById('article-title');
const contentElement = document.getElementById('article-content');
const nextButton = document.getElementById('next-article');
const backButton = document.getElementById('back-article');

function updateArticleContent() {
  titleElement.textContent = articles[currentIndex].title;
  contentElement.textContent = articles[currentIndex].content;
}

nextButton.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % articles.length;
  updateArticleContent();
});

backButton.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + articles.length) % articles.length;
  updateArticleContent();
});