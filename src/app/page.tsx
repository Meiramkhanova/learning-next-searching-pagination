import { Suspense } from "react";
import Search from "./components/Search";
import InvoicesTable from "./components/InvoicesTable";

export default async function Home(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || " ";
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <div className="h-screen flex w-full items-center justify-center">
      <div className="wrapper flex flex-col gap-8">
        <Search placeholder="Search invoices..." />

        <Suspense key={query + currentPage} fallback={<div>Fallback</div>}>
          <InvoicesTable query={query} currentPage={currentPage} />
        </Suspense>
        <div className="mt-5 flex w-full justify-center">
          {/* <Pagination totalPages={totalPages} /> */}
        </div>
      </div>
    </div>
  );
}
