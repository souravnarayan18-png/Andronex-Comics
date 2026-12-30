const $ = (id) => document.getElementById(id);
let activeComic = null;
let activeChapterIndex = 0;
let readerMode = "images";

function renderLibrary() {
  const query = $("searchInput").value.trim().toLowerCase();
  const status = $("statusFilter").value;
  const comics = window.COMICS.filter(c =>
    (status === "all" || c.status === status) &&
    `${c.title} ${c.genre} ${c.description}`.toLowerCase().includes(query)
  );
  $("comicCount").textContent = `${String(comics.length).padStart(2,"0")} TITLE${comics.length === 1 ? "" : "S"}`;
  $("comicGrid").innerHTML = comics.map(c => `
    <article class="comic-card">
      <div class="comic-cover" ${c.coverImage ? `style="background-image:linear-gradient(0deg,#090b12dd,transparent 80%),url('${escapeAttr(c.coverImage)}');background-size:cover;background-position:center"` : ""}>
        <span class="cover-number">ANDRONEX ORIGINAL · 001</span>
        ${!c.coverImage ? `<span class="cover-art">✦</span>` : ""}
        <div class="cover-title">${escapeHTML(c.coverText || c.title).replace(/\n/g,"<br>")}</div>
      </div>
      <div class="card-body">
        <div class="card-top"><span class="status">${escapeHTML(c.status)}</span><span class="genre">${escapeHTML(c.genre)}</span></div>
        <h3>${escapeHTML(c.title)}</h3>
        <p>${escapeHTML(c.description)}</p>
        <div class="card-footer"><span class="chapter-count">${c.chapters.length} chapter${c.chapters.length === 1 ? "" : "s"}</span><button class="read-link" data-comic="${escapeAttr(c.id)}">View comic ↗</button></div>
      </div>
    </article>`).join("");
  $("emptyState").hidden = comics.length !== 0;
  document.querySelectorAll("[data-comic]").forEach(btn => btn.addEventListener("click", () => openDetails(btn.dataset.comic)));
}
function escapeHTML(value="") { return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])); }
function escapeAttr(value="") { return escapeHTML(value); }
function openDetails(id) {
  activeComic = window.COMICS.find(c => c.id === id);
  if (!activeComic) return;
  $("dialogTitle").textContent = activeComic.title;
  $("dialogDescription").textContent = activeComic.description;
  $("dialogMeta").textContent = `${activeComic.genre} · ${activeComic.status} · ${activeComic.chapters.length} chapter(s)`;
  $("dialogCover").textContent = activeComic.coverText || activeComic.title;
  $("chapterList").innerHTML = activeComic.chapters.map((ch,i) =>
    `<button class="chapter-item" data-chapter="${i}"><span>${escapeHTML(ch.title)}</span><span>READ →</span></button>`
  ).join("");
  document.querySelectorAll("[data-chapter]").forEach(btn => btn.addEventListener("click", () => {
    activeChapterIndex = Number(btn.dataset.chapter);
    $("comicDialog").close();
    openReader("images");
  }));
  $("comicDialog").showModal();
}
function openReader(mode) {
  readerMode = mode;
  $("reader").hidden = false;
  document.querySelector("main").hidden = true;
  document.querySelector(".site-header").hidden = true;
  document.querySelector(".site-footer").hidden = true;
  setReaderMode(mode);
  renderChapter();
  window.scrollTo(0,0);
}
function closeReader() {
  $("reader").hidden = true;
  document.querySelector("main").hidden = false;
  document.querySelector(".site-header").hidden = false;
  document.querySelector(".site-footer").hidden = false;
  window.scrollTo(0,0);
}
function setReaderMode(mode) {
  readerMode = mode;
  $("readerModeImages").classList.toggle("active", mode === "images");
  $("readerModePdf").classList.toggle("active", mode === "pdf");
  renderChapter();
}
function renderChapter() {
  if (!activeComic) return;
  const chapter = activeComic.chapters[activeChapterIndex];
  $("readerComicTitle").textContent = activeComic.title;
  $("readerChapterTitle").textContent = chapter.title;
  $("readerProgress").textContent = `Chapter ${activeChapterIndex+1} of ${activeComic.chapters.length}`;
  const pages = chapter.pages || [];
  if (readerMode === "pdf") {
    $("readerContent").innerHTML = chapter.pdf
      ? `<iframe class="pdf-frame" src="${escapeAttr(chapter.pdf)}#toolbar=1&navpanes=0" title="${escapeAttr(chapter.title)} PDF"></iframe>`
      : `<div class="reader-placeholder"><div><strong>PDF not added yet</strong><p>Add a PDF file and set its path in <code>comics.js</code>.</p></div></div>`;
  } else if (pages.length) {
    $("readerContent").innerHTML = pages.map((src,i) => `<img class="reader-page" src="${escapeAttr(src)}" alt="${escapeAttr(chapter.title)} — page ${i+1}" loading="${i>1?"lazy":"eager"}">`).join("");
  } else {
    $("readerContent").innerHTML = `<div class="reader-placeholder"><div><strong>Comic pages go here.</strong><p>Upload page images into <code>assets/comics/${escapeHTML(activeComic.id)}/${escapeHTML(chapter.id)}/</code>, then list their paths in <code>comics.js</code>. The PDF reader can be used once you add the chapter PDF.</p></div></div>`;
  }
  const atStart = activeChapterIndex === 0;
  const atEnd = activeChapterIndex === activeComic.chapters.length - 1;
  ["prevChapter","bottomPrev"].forEach(id => $(id).disabled = atStart);
  ["nextChapter","bottomNext"].forEach(id => $(id).disabled = atEnd);
}
function changeChapter(delta) {
  if (!activeComic) return;
  const next = activeChapterIndex + delta;
  if (next < 0 || next >= activeComic.chapters.length) return;
  activeChapterIndex = next;
  renderChapter();
  window.scrollTo(0,0);
}
$("searchInput").addEventListener("input", renderLibrary);
$("statusFilter").addEventListener("change", renderLibrary);
$("dialogClose").addEventListener("click", () => $("comicDialog").close());
$("comicDialog").addEventListener("click", e => { if (e.target === $("comicDialog")) $("comicDialog").close(); });
$("readerBack").addEventListener("click", closeReader);
$("readerModeImages").addEventListener("click", () => setReaderMode("images"));
$("readerModePdf").addEventListener("click", () => setReaderMode("pdf"));
$("prevChapter").addEventListener("click", () => changeChapter(-1));
$("bottomPrev").addEventListener("click", () => changeChapter(-1));
$("nextChapter").addEventListener("click", () => changeChapter(1));
$("bottomNext").addEventListener("click", () => changeChapter(1));
$("menuButton").addEventListener("click", () => {
  const nav = document.querySelector(".desktop-nav");
  const open = nav.classList.toggle("open");
  $("menuButton").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".desktop-nav a").forEach(a => a.addEventListener("click", () => document.querySelector(".desktop-nav").classList.remove("open")));
$("year").textContent = new Date().getFullYear();
renderLibrary();
