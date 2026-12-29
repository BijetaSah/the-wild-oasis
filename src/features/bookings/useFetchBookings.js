import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/contants";

export function useFetchBookings() {
  const [searchParams] = useSearchParams();
  const filterValue = searchParams.get("status");

  const queryClient = useQueryClient();

  const sortByRaw = searchParams.get("sortBy") || " startDate-desc";

  const [sortbyValue, direction] = sortByRaw.split("-");

  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", filter: filterValue, mode: "eq" };

  const sortBy = { field: sortbyValue, direction };

  const currentPage = Number(searchParams.get("page"));

  const {
    data: { data: bookingsData, count } = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings", filterValue, sortBy, currentPage],
    queryFn: () => getBookings(filter, sortBy, currentPage),
  });
  const totalPageCount = Math.ceil(count / PAGE_SIZE);

  // PREFETCH
  if (currentPage < totalPageCount)
    queryClient.prefetchQuery({
      queryKey: ["bookings", filterValue, sortBy, currentPage + 1],
      queryFn: () => getBookings(filter, sortBy, currentPage + 1),
    });

  if (currentPage > 1)
    queryClient.prefetchQuery({
      queryKey: ["bookings", filterValue, sortBy, currentPage - 1],
      queryFn: () => getBookings(filter, sortBy, currentPage - 1),
    });

  return { bookingsData, count, isLoading, error };
}
