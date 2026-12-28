import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useFetchBookings() {
  const [searchParams] = useSearchParams();
  const filterValue = searchParams.get("status");

  const sortByRaw = searchParams.get("sortBy") || " startDate-desc";
  console.log(sortByRaw);
  const [sortbyValue, direction] = sortByRaw.split("-");

  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", filter: filterValue, mode: "eq" };

  const sortBy = { field: sortbyValue, direction };

  const { data: bookingsData, isLoading } = useQuery({
    queryKey: ["bookings", filterValue, sortBy],
    queryFn: () => getBookings(filter, sortBy),
  });
  return { bookingsData, isLoading };
}
