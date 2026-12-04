import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";

export function useFetchBookings() {
  const { data: bookingsData, isLoading } = useQuery({
    queryKey: "bookings",
    queryFn: getBookings,
  });
  return { bookingsData, isLoading };
}
