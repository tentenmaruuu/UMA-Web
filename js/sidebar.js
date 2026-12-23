// サイドバーのメニュー。項目の追加や名前の変更はここだけ直す
const pages = [
  { href: "index.html", label: "トップ" },
  { href: "land.html", label: "陸のUMA" },
  { href: "water.html", label: "水中のUMA" },
  { href: "sky.html", label: "空のUMA" },
  { href: "sightings.html", label: "コラム" },
];

// 今開いているページのファイル名（URLが / で終わるときはトップ扱い）
const currentPage = location.pathname.split("/").pop() || "index.html";

document.querySelector(".nav-list").innerHTML = pages
  .map(({ href, label }) => {
    const current = href === currentPage ? ' aria-current="page"' : "";
    return `<li><a href="${href}"${current}>${label}</a></li>`;
  })
  .join("");
