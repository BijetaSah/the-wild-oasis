import { useSearchParams } from "react-router-dom";
import Select from "./Select";

function SortBy({ options }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSort = searchParams.get("sortBy") || options.at(0).value;
  console.log(currentSort, "crrentsort in sort by component ");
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
