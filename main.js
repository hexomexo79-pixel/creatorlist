// Picks a page based on the #hash in the URL.

function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const isHome = !h || h === "home";
  document.body.classList.toggle("home", isHome);
  document.getElementById("nav-list").className = isHome ? "" : "on";

  if (isHome) {
    homePage();
  } else if (h === "list") {
    listPage();
  } else {
    const c = all.find(x => x.slug === h && x.hasPage);
    if (c) profilePage(c);
    else app.innerHTML = `<p>That creator doesn't have a page yet. <a class="name plain" href="#list">Back to list</a></p>`;
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => {
  hideTip();
  route();
});

route();
