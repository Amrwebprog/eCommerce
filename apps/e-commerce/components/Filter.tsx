"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const handleFilter = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("sort", value || "all");
    router.push(`${pathName}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="flex items-center justify-end gap-2 text-sm text-gray-500 my-6">
      <span>sort by</span>
      <select
        onChange={(e) => handleFilter(e.target.value)}
        name="sort"
        id="sort"
        className="ring-1 ring-gray-200 shadow-md p-1 rounded-sm"
      >
        <option value="newest">newest</option>
        <option value="oldest">Oldest</option>
        <option value="asc">price: Low to High</option>
        <option value="desc">price: High to Low</option>
      </select>
    </div>
  );
}

export default Filter;
