export async function fetchFilteredInvoices(
  query: string,
  currentPage: number
) {
  const limit = 10; // сколько записей на странице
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
