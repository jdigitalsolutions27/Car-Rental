import { Skeleton } from "@/components/ui/skeleton";

export default function FleetLoading() {
  return (
    <div className="container-width py-12">
      <Skeleton className="h-10 w-1/2" />
      <Skeleton className="mt-3 h-6 w-2/3" />
      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  );
}
