const API_URL = "https://jsonplaceholder.typicode.com/posts";
const LIMIT = 10; // show the first 10 matching posts

const grid = document.querySelector("#postsGrid");
const statusBox = document.querySelector("#status");
const searchInput = document.querySelector("#search");

let allPosts = [];

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function showLoading() {
  statusBox.className = "state-msg";
  statusBox.hidden = false;
  statusBox.replaceChildren();

  const spinner = document.createElement("div");
  spinner.className = "spinner";
  spinner.setAttribute("aria-hidden", "true");

  const text = document.createElement("p");
  text.textContent = "Loading...";

  statusBox.append(spinner, text);
}

function showError(message) {
  statusBox.className = "error-box";
  statusBox.hidden = false;
  statusBox.replaceChildren();

  const heading = document.createElement("strong");
  heading.textContent = "Sorry, the posts could not be loaded. Please try again.";

  const text = document.createElement("p");
  text.textContent = message;

  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "Try again";
  retry.addEventListener("click", loadPosts);

  statusBox.append(heading, text, retry);
}

function showMessage(message) {
  statusBox.className = "state-msg";
  statusBox.hidden = false;
  statusBox.textContent = message;
}

function render(posts) {
  if (posts.length === 0) {
    grid.replaceChildren();
    showMessage("No posts match your search.");
    return;
  }

  statusBox.hidden = true;

  const cards = posts.slice(0, LIMIT).map((post) => {
    const card = document.createElement("article");
    card.className = "notice";

    const title = document.createElement("h3");
    title.textContent = capitalize(post.title);

    const meta = document.createElement("p");
    meta.className = "meta";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = `User ${post.userId}`;
    meta.append(tag);

    const body = document.createElement("p");
    body.textContent = capitalize(post.body);

    const posted = document.createElement("p");
    posted.className = "posted";
    posted.textContent = `Post #${post.id}`;

    card.append(title, meta, body, posted);
    return card;
  });

  grid.replaceChildren(...cards);
}

async function loadPosts() {
  grid.replaceChildren();
  showLoading();

  try {
    const res = await fetch(API_URL);

    // fetch does not fail on a 404 or 500 by itself, so check res.ok
    if (!res.ok) throw new Error(`Server answered ${res.status}`);

    allPosts = await res.json();
    render(allPosts);
  } catch (err) {
    console.error(err);
    showError(err.message);
  }
}

searchInput.addEventListener("input", () => {
  if (allPosts.length === 0) return; // nothing loaded yet
  const q = searchInput.value.trim().toLowerCase();
  render(allPosts.filter((p) => p.title.toLowerCase().includes(q)));
});

loadPosts();
