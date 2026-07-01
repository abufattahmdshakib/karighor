import BookingsList from "./components/BookingsList";

export const metadata = {
  title: "Bookings",
  description: "View your daily schedule and completed services log",
};

export default function BookingsPage() {
  return <BookingsList />;
}
