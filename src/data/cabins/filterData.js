export const filter = [
  { label: "All", value: "all" },
  { label: "With Discount", value: "with-discount" },
  { label: "Without Discount", value: "without-discount" },
];

export const sortBy = [
  { value: "name-asc", label: "Sort By name ( A-Z )" },
  { value: "name-desc", label: "Sort By name ( Z-A )" },
  { value: "regularPrice-asc", label: "Sort By price ( Low first )" },
  { value: "regularPrice-desc", label: "Sort By price ( High first )" },
  { value: "maxCapacity-asc", label: "Sort By Capaity ( Low first )" },
  { value: "maxCapacity-desc", label: "Sort By Capaity ( High first )" },
];

export const bookingFilter = [
  { value: "all", label: "All" },
  { value: "checked-out", label: "Checked out" },
  { value: "checked-in", label: "Checked in" },
  { value: "unconfirmed", label: "Unconfirmed" },
];
export const bookingSortBy = [
  { value: "startDate-desc", label: "Sort by date (recent first)" },
  { value: "startDate-asc", label: "Sort by date (earlier first)" },
  {
    value: "totalPrice-desc",
    label: "Sort by amount (high first)",
  },
  { value: "totalPrice-asc", label: "Sort by amount (low first)" },
];
