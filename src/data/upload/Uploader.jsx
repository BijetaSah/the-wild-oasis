import { useState } from "react";
import { isFuture, isPast, isToday } from "date-fns";
import supabase from "../../services/supabase";
import Button from "../../ui/Button";
import { subtractDates } from "../../utils/helper";

import { bookings } from "./data-bookings";
import { cabins } from "./data-cabins";
import { guests } from "./data-guests";

// const originalSettings = {
//   minBookingLength: 3,
//   maxBookingLength: 30,
//   maxGuestsPerBooking: 10,
//   breakfastPrice: 15,
// };

async function deleteGuests() {
  const { error } = await supabase.from("guest").delete().gt("id", 0);
  if (error) throw error;
}

async function deleteCabins() {
  const { error } = await supabase.from("cabins").delete().gt("id", 0);
  if (error) throw error;
}

async function deleteBookings() {
  const { error } = await supabase.from("bookings").delete().gt("id", 0);
  if (error) throw error;
}

async function createGuests() {
  const { error } = await supabase.from("guest").insert(guests);
  if (error) throw error;
}

async function createCabins() {
  const { error } = await supabase.from("cabins").insert(cabins);
  if (error) throw error;
}

async function createBookings() {
  // Bookings need a guestId and a cabinId. We can't tell Supabase IDs for each object, it will calculate them on its own. So it might be different for different people, especially after multiple uploads. Therefore, we need to first get all guestIds and cabinIds, and then replace the original IDs in the booking data with the actual ones from the DB
  const { data: guestsIds, error: guestsError } = await supabase
    .from("guest")
    .select("id")
    .order("id");
  console.log(guestsIds);
  if (guestsError) throw guestsError;

  // Get cabin IDs
  const { data: cabinsIds, error: cabinsError } = await supabase
    .from("cabins")
    .select("id")
    .order("id");

  if (cabinsError) throw cabinsError;

  if (!guestsIds?.length || !cabinsIds?.length) {
    throw new Error("Please upload guests and cabins first.");
  }

  const allGuestIds = guestsIds.map((guest) => guest.id);
  const allCabinIds = cabinsIds.map((cabin) => cabin.id);

  const finalBookings = bookings.map((booking) => {
    // Here relying on the order of cabins, as they don't have and ID yet
    const cabin = cabins.at(booking.cabinID - 1);
    const numNights = subtractDates(booking.endDate, booking.startDate);
    const cabinPrice = numNights * (cabin.regularPrice - cabin.discount);
    const extraPrice = booking.hasBreakFast
      ? numNights * 15 * booking.numGuests
      : 0; // hardcoded breakfast price
    const totalPrice = cabinPrice + extraPrice;

    let status;
    if (
      isPast(new Date(booking.endDate)) &&
      !isToday(new Date(booking.endDate))
    )
      status = "checked-out";
    if (
      isFuture(new Date(booking.startDate)) ||
      isToday(new Date(booking.startDate))
    )
      status = "unconfirmed";
    if (
      (isFuture(new Date(booking.endDate)) ||
        isToday(new Date(booking.endDate))) &&
      isPast(new Date(booking.startDate)) &&
      !isToday(new Date(booking.startDate))
    )
      status = "checked-in";

    return {
      ...booking,
      numNights,
      cabinPrice,
      extraPrice,
      totalPrice,
      guestID: allGuestIds.at(booking.guestID - 1),
      cabinID: allCabinIds.at(booking.cabinID - 1),
      status,
    };
  });

  console.log(finalBookings);

  const { error } = await supabase.from("bookings").insert(finalBookings);
  if (error) throw error;
}

function Uploader() {
  const [isLoading, setIsLoading] = useState(false);

  async function uploadAll() {
    // setIsLoading(true);
    // // Bookings need to be deleted FIRST
    // await deleteBookings();
    // await deleteGuests();
    // await deleteCabins();

    // // Bookings need to be created LAST
    // await createGuests();
    // await createCabins();
    // await createBookings();

    // setIsLoading(false);
    try {
      setIsLoading(true);
      await deleteBookings();
      await deleteGuests();
      await deleteCabins();

      // Bookings need to be created LAST
      await createGuests();
      await createCabins();
      await createBookings();
      alert("sample data updated successfully! ");
    } catch (err) {
      console.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  async function uploadBookings() {
    // setIsLoading(true);
    // await deleteBookings();
    // await createBookings();
    // setIsLoading(false);
    try {
      setIsLoading(true);
      await deleteBookings();
      await createBookings();
      alert("bookings data updated successfully!");
    } catch (err) {
      console.error(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      style={{
        marginTop: "auto",
        backgroundColor: "#e0e7ff",
        padding: "8px",
        borderRadius: "5px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      <h3>SAMPLE DATA</h3>

      <Button onClick={uploadAll} disabled={isLoading} variations={"primary"}>
        Upload ALL
      </Button>

      <Button
        onClick={uploadBookings}
        disabled={isLoading}
        variations={"secondary"}
      >
        Upload bookings ONLY
      </Button>
    </div>
  );
}

export default Uploader;
