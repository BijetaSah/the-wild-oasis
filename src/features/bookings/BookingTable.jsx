import Table from "../../ui/Table";
import BookingRow from "./BookingRow";
import { useFetchBookings } from "./useFetchBookings";
import Spinner from "../../ui/Spinner";
import Empty from "../../ui/Empty";
import Pagination from "../../ui/Pagination";

function BookingTable() {
  const { bookingsData, count, isLoading } = useFetchBookings();

  if (isLoading) return <Spinner />;
  if (!bookingsData) return <Empty resourceName={"Bookings"} />;
  return (
    <Table role="table" columns="0.6fr 2fr 2.4fr 1.4fr 1fr 3.2rem">
      <Table.Header>
        <div>Cabins</div>
        <div>Guests</div>
        <div>Dates</div>
        <div>Status</div>
        <div>Amount</div>
      </Table.Header>
      <Table.Body
        data={bookingsData}
        render={(data) =>
          data?.map((booking) => <BookingRow data={booking} key={booking.id} />)
        }
      ></Table.Body>
      <Table.Footer>
        <Pagination count={count} />
      </Table.Footer>
    </Table>
  );
}
export default BookingTable;
