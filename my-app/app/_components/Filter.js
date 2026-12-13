"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";

function Filter() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const activeFilter = searchParams.get("capacity") ?? "all";

  console.log("searchParams", searchParams);
  const handleFilterChange = (filter) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("capacity", filter);

    // /cabins?capacity=small will be the same as `${pathname}?${params.toString()}` here pathname is /cabins and params.toString() is capacity=small;
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };
  return (
    <div className="border border-primary-800 flex">
      <Button
        filter={"all"}
        handleFilterChange={handleFilterChange}
        activeFilter={activeFilter}
      >
        All Cabins
      </Button>

      <Button
        filter={"small"}
        handleFilterChange={handleFilterChange}
        activeFilter={activeFilter}
      >
        1&mdash;3 Guests
      </Button>
      <Button
        filter={"medium"}
        handleFilterChange={handleFilterChange}
        activeFilter={activeFilter}
      >
        4&mdash;7 Guests
      </Button>
      <Button
        filter={"large"}
        handleFilterChange={handleFilterChange}
        activeFilter={activeFilter}
      >
        8&mdash;12 Guests
      </Button>
    </div>
  );
}
function Button({ filter, handleFilterChange, activeFilter, children }) {
  return (
    <button
      className={`py-2 px-4 hover:bg-primary-900 transition-colors ${
        activeFilter === filter ? "bg-primary-900 text-primary-50" : ""
      }`}
      onClick={() => handleFilterChange(filter)}
    >
      {children}
    </button>
  );
}
export default Filter;
