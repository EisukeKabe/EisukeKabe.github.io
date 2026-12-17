const siteRoot = new URL("../", import.meta.url);
const status = document.querySelector("#catalog-status");
const groups = document.querySelectorAll("[data-catalog]");
const allowedPath = /^content\/(note|quiet-archive|materials\/(?:world-history|japanese-history|geography|politics-economics|ethics)|ai-fiction)\/[a-z0-9]+(?:-[a-z0-9]+)*\/index\.html$/;

function renderList(container, entries) {
  if (entries.length === 0) {
    const message = document.createElement("p");
    message.className = "status";
    message.textContent = "公開済みの項目はありません。";
    container.append(message);
    return;
  }

  const list = document.createElement("ul");
  list.className = "link-list entry-list";

  for (const entry of entries) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "row-link entry-link";
    link.href = new URL(entry.path, siteRoot).href;

    const title = document.createElement("span");
    title.textContent = entry.title;
    const date = document.createElement("time");
    date.dateTime = entry.date;
    date.textContent = entry.date;
    link.append(title, date);

    item.append(link);
    if (entry.path.startsWith("content/materials/")) {
      const details = document.createElement("div");
      details.className = "material-details";
      if (typeof entry.description === "string" && entry.description.trim()) {
        const description = document.createElement("p");
        description.textContent = entry.description;
        details.append(description);
      }
      if (entry.worksheet === entry.path.replace(/index\.html$/, "worksheet.pdf")) {
        const worksheet = document.createElement("a");
        worksheet.href = new URL(entry.worksheet, siteRoot).href;
        worksheet.textContent = "対応プリント（PDF）";
        worksheet.setAttribute("aria-label", `${entry.title}：対応プリント（PDF）`);
        details.append(worksheet);
      }
      if (details.childElementCount) item.append(details);
    }
    list.append(item);
  }

  container.append(list);
}

async function loadCatalog() {
  status.textContent = "一覧を読み込み中です。";

  try {
    const response = await fetch(new URL("data/catalog.json", siteRoot));
    if (!response.ok) throw new Error("Catalog request failed");

    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error("Invalid catalog");

    const paths = new Set();
    const byGroup = new Map();

    for (const entry of entries) {
      const path = typeof entry?.path === "string" && allowedPath.exec(entry.path);
      if (!path || path[0] !== entry.path || paths.has(entry.path)
          || typeof entry.title !== "string" || !entry.title.trim()
          || typeof entry.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)
          || !Number.isFinite(Date.parse(entry.date))
          || new Date(entry.date).toISOString().slice(0, 10) !== entry.date) {
        throw new Error("Invalid catalog entry");
      }

      paths.add(entry.path);
      const group = path[1];
      if (!byGroup.has(group)) byGroup.set(group, []);
      byGroup.get(group).push(entry);
    }

    for (const container of groups) {
      const entries = byGroup.get(container.dataset.catalog) ?? [];
      entries.sort((a, b) => b.date.localeCompare(a.date) ||
        (container.dataset.catalog === "quiet-archive"
          ? b.path.localeCompare(a.path, "en", { numeric: true })
          : a.path.localeCompare(b.path, "en")));
      renderList(container, entries);
    }

    status.textContent = "";
  } catch {
    status.textContent = "一覧を読み込めませんでした。ページを再読み込みしてください。";
  }
}

loadCatalog();
