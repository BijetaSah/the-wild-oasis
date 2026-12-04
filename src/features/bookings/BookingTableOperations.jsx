import SortBy from "../../ui/SortBy";
import Filter from "../../ui/Filter";
import TableOperations from "../../ui/TableOperations";
import { bookingFilter, bookingSortBy } from "../../data/cabins/filterData";

function BookingTableOperations() {
  return (
    <TableOperations>
      <Filter options={bookingFilter} filterValue={"status"} />
      <SortBy options={bookingSortBy} />
    </TableOperations>
  );
}

export default BookingTableOperations;
