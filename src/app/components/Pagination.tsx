"use client";

import { MoveLeft, MoveRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get("page")) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);

    params.set("page", pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-between gap-24 mt-8">
      {currentPage > 1 ? (
        <Link href={createPageURL(currentPage - 1)}>
          <MoveLeft className="cursor-pointer" />
        </Link>
      ) : (
        <MoveLeft className="opacity-30" />
      )}

      <span className="text-sm text-gray-600">
        Страница {currentPage} из {totalPages}
      </span>

      {currentPage < totalPages ? (
        <Link href={createPageURL(currentPage + 1)}>
          <MoveRight className="cursor-pointer" />
        </Link>
      ) : (
        <MoveRight className="opacity-30" />
      )}
    </div>
  );
}

export default Pagination;
