// Client-side search for the blog listing pages.
// Lazily fetches /{locale}/blog/search-index.json on first focus/input so the
// initial page load stays zero-overhead while still searching across all posts.

interface BlogSearchEntry {
  slug: string;
  url: string;
  title: string;
  description: string;
  date: string;
}

interface IndexedBlogEntry extends BlogSearchEntry {
  foldedTitle: string;
  foldedBody: string;
}

/** Accent-insensitive match key matching src/scripts/search.ts so Vietnamese
 *  queries without diacritics (e.g. "nhat ban", "duc") match cleanly. */
function foldDiacritics(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, (m) => (m === 'đ' ? 'd' : 'D'))
    .toLowerCase();
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderCard(entry: BlogSearchEntry, publishedTemplate: string): string {
  const published = escapeHtml(publishedTemplate.replace('{date}', entry.date));
  return `
    <li>
      <a
        href="${escapeHtml(entry.url)}"
        class="group block bg-white border border-[#dadce0] hover:border-[#1a73e8] rounded-2xl p-5 sm:p-6 space-y-2 shadow-[0_1px_2px_rgba(60,64,67,0.06)] hover:shadow-[0_4px_8px_3px_rgba(60,64,67,0.15)] transition-all"
      >
        <span class="block text-[11px] uppercase tracking-wider text-[#5f6368] font-medium">
          ${published}
        </span>
        <span class="block font-display text-lg sm:text-xl font-medium text-[#202124] group-hover:text-[#1a73e8]">
          ${escapeHtml(entry.title)}
        </span>
        <span class="block text-sm text-[#5f6368] leading-relaxed">${escapeHtml(entry.description)}</span>
      </a>
    </li>
  `;
}

function initBlogSearch() {
  const root = document.querySelector<HTMLElement>('[data-blog-search]');
  if (!root) return;

  const input = root.querySelector<HTMLInputElement>('#blog-search-input');
  const clearBtn = root.querySelector<HTMLButtonElement>('#blog-search-clear');
  const statusEl = root.querySelector<HTMLElement>('#blog-search-status');
  const resultsEl = document.querySelector<HTMLUListElement>('#blog-search-results');
  const postListEl = document.querySelector<HTMLUListElement>('#blog-post-list');
  const paginationEl = document.querySelector<HTMLElement>('#blog-pagination');

  if (!input || !clearBtn || !statusEl || !resultsEl || !postListEl) return;

  const indexUrl = root.dataset.indexUrl ?? '';
  const publishedTemplate = root.dataset.publishedTemplate ?? 'Published {date}';
  const noResultsTemplate = root.dataset.noResultsTemplate ?? 'No posts match “{query}”.';
  const countOneLabel = root.dataset.countOneLabel ?? '1 matching post';
  const countTemplate = root.dataset.countTemplate ?? '{count} matching posts';
  const errorLabel = root.dataset.errorLabel ?? 'Could not load search index. Please try again.';

  let indexPromise: Promise<IndexedBlogEntry[]> | null = null;
  let requestSeq = 0;

  function loadIndex(): Promise<IndexedBlogEntry[]> {
    if (!indexPromise) {
      indexPromise = fetch(indexUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<BlogSearchEntry[]>;
        })
        .then((entries) =>
          entries.map((entry) => ({
            ...entry,
            foldedTitle: foldDiacritics(entry.title),
            foldedBody: foldDiacritics(
              `${entry.title} ${entry.description} ${entry.slug.replace(/-/g, ' ')}`,
            ),
          })),
        )
        .catch((err) => {
          // Allow retrying on the next input if a transient network error occurred.
          indexPromise = null;
          throw err;
        });
    }
    return indexPromise;
  }

  function syncUrl(query: string) {
    const url = new URL(window.location.href);
    if (query) url.searchParams.set('q', query);
    else url.searchParams.delete('q');
    window.history.replaceState(null, '', url.toString());
  }

  function restoreDefaultList() {
    clearBtn!.classList.add('hidden');
    statusEl!.classList.add('hidden');
    statusEl!.textContent = '';
    resultsEl!.classList.add('hidden');
    resultsEl!.innerHTML = '';
    postListEl!.classList.remove('hidden');
    paginationEl?.classList.remove('hidden');
  }

  async function runSearch(rawQuery: string) {
    const trimmed = rawQuery.trim();
    syncUrl(trimmed);

    if (!trimmed) {
      requestSeq += 1;
      restoreDefaultList();
      return;
    }

    clearBtn!.classList.remove('hidden');
    const currentSeq = ++requestSeq;

    let entries: IndexedBlogEntry[];
    try {
      entries = await loadIndex();
    } catch {
      if (currentSeq !== requestSeq) return;
      postListEl!.classList.add('hidden');
      paginationEl?.classList.add('hidden');
      resultsEl!.classList.add('hidden');
      resultsEl!.innerHTML = '';
      statusEl!.textContent = errorLabel;
      statusEl!.classList.remove('hidden');
      return;
    }

    if (currentSeq !== requestSeq) return;

    const tokens = foldDiacritics(trimmed).split(/\s+/).filter(Boolean);
    const scored: { entry: IndexedBlogEntry; score: number }[] = [];

    for (const entry of entries) {
      if (!tokens.every((token) => entry.foldedBody.includes(token))) continue;
      let score = 0;
      for (const token of tokens) {
        if (entry.foldedTitle.includes(token)) score += 3;
        else score += 1;
      }
      if (entry.foldedTitle.startsWith(tokens[0])) score += 2;
      scored.push({ entry, score });
    }

    // Higher relevance first; ties preserve the newest-first order from the index.
    scored.sort((a, b) => b.score - a.score);

    postListEl!.classList.add('hidden');
    paginationEl?.classList.add('hidden');

    if (scored.length === 0) {
      statusEl!.textContent = noResultsTemplate.replace('{query}', trimmed);
      statusEl!.classList.remove('hidden');
      resultsEl!.innerHTML = '';
      resultsEl!.classList.add('hidden');
      return;
    }

    statusEl!.textContent =
      scored.length === 1
        ? countOneLabel
        : countTemplate.replace('{count}', String(scored.length));
    statusEl!.classList.remove('hidden');
    resultsEl!.innerHTML = scored
      .map(({ entry }) => renderCard(entry, publishedTemplate))
      .join('');
    resultsEl!.classList.remove('hidden');
  }

  input.addEventListener('focus', () => {
    void loadIndex().catch(() => {
      // Errors are surfaced when the user actually submits/types a query.
    });
  });

  input.addEventListener('input', () => {
    void runSearch(input.value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && input.value) {
      event.preventDefault();
      input.value = '';
      void runSearch('');
    }
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    void runSearch('');
    input.focus();
  });

  const initialQuery = new URLSearchParams(window.location.search).get('q')?.trim() ?? '';
  if (initialQuery) {
    input.value = initialQuery;
    void runSearch(initialQuery);
  }
}

initBlogSearch();
