import { Suspense } from "react";
import SuccessService from "./components/SuccessService";

export const metadata = {
  title: "Service Completed",
  description: "Earning successfully recorded and added to profile totals",
};

export default async function Page({ params }) {
  const resolvedParams = await params;
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-sm font-semibold text-gray-400">
          Loading success screen...
        </div>
      }
    >
      <SuccessService slug={resolvedParams.slug} />
    </Suspense>
  );
}
