import { fetchFilteredInvoices } from "@/lib/data";

export default async function InvoicesTable({
  query,
  currentPage,
}: {
  query: string;
  currentPage: number;
}) {
  const invoices = await fetchFilteredInvoices(query, currentPage);

  return (
    <div className="w-full border border-gray-200 rounded-lg p-4">
      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left p-2">ID</th>
            <th className="text-left p-2">Title</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice: any) => (
            <tr key={invoice.id}>
              <td className="p-2">{invoice.id}</td>
              <td className="p-2">{invoice.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
