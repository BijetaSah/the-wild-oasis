import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router-dom";

export function useFetchBookings() {
  const [searchParams] = useSearchParams();
  const filterValue = searchParams.get("status");

  const filter =
    !filterValue || filterValue === "all"
      ? null
      : { field: "status", filter: filterValue, mode: "eq" };
  console.log(filter, "filter in hook");
  const { data: bookingsData, isLoading } = useQuery({
    queryKey: ["bookings", filterValue],
    queryFn: () => getBookings(filter),
  });
  return { bookingsData, isLoading };
}
