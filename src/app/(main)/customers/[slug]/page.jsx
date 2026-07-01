import { Suspense } from "react";
import CustomerProfile from "./components/CustomerProfile";

export const metadata = {
  title: "Customer Profile Details",
  description: "View specific customer service ratings history and total spend stats",
};

export default async function Page({ params }) {
  const resolvedParams = await params;
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-sm font-semibold text-gray-400">
          Loading customer profile...
        </div>
      }
    >
      <CustomerProfile slug={resolvedParams.slug} />
    </Suspense>
  );
}
