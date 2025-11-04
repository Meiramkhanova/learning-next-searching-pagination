export async function fetchFilteredInvoices(
  query: string,
  currentPage: number
) {
  const limit = 6; // сколько записей на странице
  const start = (currentPage - 1) * limit;

  let url = `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${limit}`;

  // JSONPlaceholder не поддерживает настоящий поиск, поэтому имитируем через client-side фильтр
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch invoices");

  const data = await res.json();

  // если есть поисковый запрос — фильтруем по title
  const filtered = query
    ? data.filter((item: any) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    : data;

  return filtered;
}

export async function fetchInvoicesPages(query: string) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!res.ok) throw new Error("Failed to fetch total invoices");

  const data = await res.json();

  // JSONPlaceholder не умеет фильтровать на сервере, поэтому фильтруем вручную
  const filtered = query
    ? data.filter((item: any) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    : data;

  // определяем количество страниц
  const limit = 6;
  const totalPages = Math.ceil(filtered.length / limit);

  return totalPages;
}
