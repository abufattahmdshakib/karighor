import { Suspense } from "react";
import BookingDetails from "./components/BookingDetails";

export const metadata = {
  title: "Booking Details",
  description: "View specific booking assignment details",
};

export default async function Page({ params }) {
  const resolvedParams = await params;
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-sm font-semibold text-gray-400">
          Loading booking details...
        </div>
      }
    >
      <BookingDetails slug={resolvedParams.slug} />
    </Suspense>
  );
}
