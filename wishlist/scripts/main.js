// Read the sheet straight from Google's public gviz endpoint (no third-party proxy).
const url =
  "https://docs.google.com/spreadsheets/d/11_IF6m6s-oHl4Mq0xLWJ5NYAfh8S1VJEkzWqzMkv2Lw/gviz/tq?tqx=out:json&headers=1&sheet=birthday";

const list = document.getElementById("ul");

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const appendToDom = (element) => {
  // BIZ RULE: don't display purchased items
  if (element.purchased) return;
  if (!element.display_name || !element.url) return;
  let link = `
        <li class="item">
            <a target="_blank" rel="noopener" href="${escapeHtml(element.url)}">${escapeHtml(element.display_name)}</a>
            <p class="priority">${element.priority ? escapeHtml(element.priority) : ""}</p>
        </li>`;

  list.insertAdjacentHTML("beforeend", link);
};

// gviz wraps the JSON in google.visualization.Query.setResponse(...); unwrap and
// turn rows into objects keyed by the header labels.
const parseGviz = (text) => {
  const json = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
  const labels = json.table.cols.map((c) => c.label);
  return json.table.rows.map((row) =>
    Object.fromEntries(
      labels.map((label, i) => [label, row.c[i] && row.c[i].v != null ? row.c[i].v : ""])
    )
  );
};

fetch(url)
  .then((res) => res.text())
  .then((text) => parseGviz(text).forEach(appendToDom))
  .catch(() => {
    list.insertAdjacentHTML("beforeend", "<li>Couldn't load the list. Try again later.</li>");
  });
