const articles = [
  {
    title: "Title 1",
    content: "1. Здесь должен был быть текст ,но я лентяй 1.0"
  },
  {
    title: "Title 2",
    content: "2.. Здесь должен был быть текст,но я лентяй 2.0"
  },
  {
    title: "Title 3",
    content: "3. Здесь должен был быть текст ,но я лентяй 3.0"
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
