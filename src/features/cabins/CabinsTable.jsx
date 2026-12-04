import { useQuery } from "@tanstack/react-query";

import { getCabins } from "../../services/apiCabins";
import Spinner from "../../ui/Spinner";
import CabinRow from "./CabinRow";
import Table from "../../ui/Table";
import { useSearchParams } from "react-router-dom";
import { filter } from "../../data/cabins/filterData";
import Empty from "../../ui/Empty";

function CabinsTable() {
  const { data: cabins, isLoading } = useQuery({
    queryKey: ["cabins"],
    queryFn: getCabins,
  });

  const [searchParams] = useSearchParams();
  const currentFilter = searchParams.get("discount") || filter.at(0).value;
  const currentSort = searchParams.get("sortBy") || "";
  if (isLoading) return <Spinner />;
  if (!cabins.length) return <Empty resourceName={"Cabins"} />;
  // let filterTableData;
  // switch (currentFilter) {
  //   case "all":
  //     filterTableData = cabins;
  //     break;

  //   case "discount":
  //     filterTableData = cabins.filter((cabin) => cabin.discount > 0);
  //     break;

  //   case "without-discount":
  //     filterTableData = cabins.filter((cabin) => cabin.discount === 0);
  //     break;
  //   default:
  //     filterTableData = cabins;
  // }
  // console.log(filterTableData, "filter data ");

  const filterFunction = {
    all: (cabins) => cabins,
    "with-discount": (cabins) => cabins?.filter((cabin) => cabin.discount > 0),
    "without-discount": (cabins) =>
      cabins?.filter((cabin) => cabin.discount === 0),
  };
  const filterData = (filterFunction[currentFilter] ?? filterFunction.all)(
    cabins,
  );
  const sortedTableData = [...filterData].sort((a, b) => {
    const [field, direction] = currentSort.split("-");
    const modifier = direction === "asc" ? 1 : -1;
    if (field === "name") {
      return a[field].localeCompare(b[field]) * modifier;
    }
    return (a[field] - b[field]) * modifier;
  });

  return (
    <Table role="table" columns={"0.6fr 1.8fr 2.2fr 1fr 1fr 1fr"}>
      <Table.Header role="row">
        <div></div>
        <div>Cabin</div>
        <div>capacity</div>
        <div>price</div>
        <div>discount</div>
        <div></div>
      </Table.Header>
      <Table.Body
        data={sortedTableData}
        render={(data) => {
          return data?.map((cabin) => (
            <CabinRow key={cabin.id} cabin={cabin} />
          ));
        }}
      ></Table.Body>
    </Table>
  );
}

export default CabinsTable;
