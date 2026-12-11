const searchForm = document.querySelector('#docs-search');
const queryField = document.querySelector('#docs-query');
const searchResults = document.querySelector('#docs-search-results');
const searchStatus = document.querySelector('#docs-search-status');
const articles = [...document.querySelectorAll('.docs-overview a')];

let indexRequest;
let currentSearch = 0;

async function indexArticle({ href }) {
  const response = await fetch(href);
  if (!response.ok) throw new Error('Article unavailable');
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  const main = page.querySelector('main');
  const title = main.querySelector('h1').textContent;
  let section = { title, heading: '', url: href, text: '' };
  const sections = [section];
  for (const node of main.children) {
    if (node.matches('h2[id]')) {
      section = { title, heading: node.textContent, url: href + '#' + node.id, text: '' };
      sections.push(section);
    } else if (node.matches('p, ul, ol, pre, table')) {
      section.text += ' ' + node.textContent.replace(/\s+/g, ' ').trim();
    }
  }
  return sections;
}

searchForm.hidden = false;
searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const request = ++currentSearch;
  const query = queryField.value.trim().toLowerCase();
  searchResults.replaceChildren();
  searchStatus.textContent = query ? 'Searching…' : 'Enter a word or phrase.';
  if (!query) return;
  try {
    indexRequest ??= Promise.all(articles.map(indexArticle));
    const sections = (await indexRequest).flat();
    if (request !== currentSearch) return;
    const matches = sections.filter(({ title, heading, text }) =>
      [title, heading, text].some((value) => value.toLowerCase().includes(query)));
    searchStatus.textContent = matches.length ? `${matches.length} matching sections` : 'No matching sections.';
    for (const { title, heading, text, url } of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = url;
      link.textContent = heading ? title + ' · ' + heading : title;
      item.append(link);
      if (text) {
        const excerpt = document.createElement('p');
        const start = Math.max(0, text.toLowerCase().indexOf(query) - 45);
        const end = start + 165;
        excerpt.textContent = (start ? '…' : '') + text.slice(start, end).trim() + (end < text.length ? '…' : '');
        item.append(excerpt);
      }
      searchResults.append(item);
    }
  } catch {
    indexRequest = undefined;
    if (request === currentSearch) searchStatus.textContent = 'Search could not load the articles. Try again or browse the topics below.';
  }
});
