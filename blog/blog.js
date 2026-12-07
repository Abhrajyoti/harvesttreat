const postList = document.querySelector("#postList");
const postSlug = new URLSearchParams(window.location.search).get("post");
const escapeHtml = (value = "") => value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character]);
const formatBody = (body = "") => body.split(/\n{2,}/).map((paragraph) => "<p>" + escapeHtml(paragraph).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") + "</p>").join("");

fetch(new URL("../content/blog-posts.json", document.baseURI))
  .then((response) => response.ok ? response.json() : { posts: [] })
  .then(({ posts = [] }) => {
    const post = posts.find((entry) => entry.slug === postSlug);
    document.title = post ? post.title + " | Harvest Treats" : "Journal | Harvest Treats";
    if (postSlug && post) {
      postList.innerHTML = '<article class="journal-article">' + (post.cover ? '<img src="' + post.cover + '" alt="">' : "") + '<p class="eyebrow">' + escapeHtml(post.date || "") + "</p><h1>" + escapeHtml(post.title) + '</h1><div class="article-body">' + formatBody(post.body) + '</div><a class="text-link" href="/blog/">← All articles</a></article>';
      return;
    }
    if (!posts.length) {
      postList.innerHTML = '<p class="empty-posts">New Harvest Treats stories are coming soon.</p>';
      return;
    }
    postList.innerHTML = posts.slice().sort((a, b) => String(b.date).localeCompare(String(a.date))).map((entry) => '<article class="post-card">' + (entry.cover ? '<img src="' + entry.cover + '" alt="">' : "") + '<div><p class="eyebrow">' + escapeHtml(entry.date || "") + '</p><h2><a href="?post=' + encodeURIComponent(entry.slug) + '">' + escapeHtml(entry.title) + '</a></h2><p>' + escapeHtml(entry.excerpt || "") + '</p><a class="text-link" href="?post=' + encodeURIComponent(entry.slug) + '">Read article →</a></div></article>').join("");
  })
  .catch(() => { postList.innerHTML = '<p class="empty-posts">The journal is temporarily unavailable.</p>'; });
