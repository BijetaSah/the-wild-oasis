import { filter, sortBy } from "../data/cabins/filterData";
import AddCabins from "../features/cabins/AddCabins";
import CabinsTable from "../features/cabins/CabinsTable";
import Filter from "../ui/Filter";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import SortBy from "../ui/SortBy";
import TableOperations from "../ui/TableOperations";

function Cabins() {
  return (
    <>
      <Row type={"horizontal"}>
        <Heading as={"h1"}>All Cabins</Heading>
        <TableOperations>
          <Filter options={filter} />
          <SortBy options={sortBy} />
        </TableOperations>
      </Row>

      <Row type={"vertical"}>
        <CabinsTable />
        <AddCabins />
      </Row>
    </>
  );
}

export default Cabins;
