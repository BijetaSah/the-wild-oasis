import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useFetchBookings() {
  const [searchParams] = useSearchParams();
  const filterValue = searchParams.get("status");

  const sortByRaw = searchParams.get("sortBy") || " startDate-desc";

  const [sortbyValue, direction] = sortByRaw.split("-");

  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", filter: filterValue, mode: "eq" };

  const sortBy = { field: sortbyValue, direction };

  const currentPage = searchParams.get("page");

  const {
    data: { data: bookingsData, count } = {},
    isLoading,
    error,
  } = useQuery({
    queryKey: ["bookings", filterValue, sortBy, currentPage],
    queryFn: () => getBookings(filter, sortBy, currentPage),
  });

  return { bookingsData, count, isLoading, error };
}
