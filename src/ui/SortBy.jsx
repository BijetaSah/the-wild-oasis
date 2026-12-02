import { useSearchParams } from "react-router-dom";
import Select from "./Select";
import { sortBy } from "../data/cabins/filterData";

function SortBy({ options }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSort = searchParams.get("sortBy") || sortBy.at(0).value;
  function handleChange(e) {
    searchParams.set("sortBy", e.target.value);
    setSearchParams(searchParams);
  }

  return (
    <Select
      options={options}
      value={currentSort}
      type={"white"}
      onChange={handleChange}
    ></Select>
  );
}
export default SortBy;
