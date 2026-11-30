const url =
  "https://opensheet.elk.sh/11_IF6m6s-oHl4Mq0xLWJ5NYAfh8S1VJEkzWqzMkv2Lw/birthday";

const list = document.getElementById("ul");

const appendToDom = (element) => {
  if (element.purchased) return;
  let link = `
        <li class="item">
            <a target="_blank" href="${element.url}">${element.display_name}</a>
            <p class="priority">${element.priority ? element.priority : ""}</p>
        </li>`;

  list.insertAdjacentHTML("beforeend", link);
};

fetch(url)
  .then((res) => res.json())
  .then((data) => {
    data.forEach((row) => appendToDom(row));
  });
