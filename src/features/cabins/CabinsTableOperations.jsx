import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";
import TableOperations from "../../ui/TableOperations";

import { filter, sortBy } from "../../data/cabins/filterData";

function CabinsTableOperations() {
  return (
    <TableOperations>
      <Filter options={filter} filterValue={"discount"} />
      <SortBy options={sortBy} />
    </TableOperations>
  );
}
export default CabinsTableOperations;
