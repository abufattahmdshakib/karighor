import { Suspense } from "react";
import CompleteService from "../components/CompleteService";

export const metadata = {
  title: "Complete Service",
  description: "Verify assignment summary parameters and record final service notes",
};

export default async function Page({ params }) {
  const resolvedParams = await params;
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-sm font-semibold text-gray-400">
          Loading completion sheet...
        </div>
      }
    >
      <CompleteService slug={resolvedParams.slug} />
    </Suspense>
  );
}
