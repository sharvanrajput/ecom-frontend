import Link from "next/link";

export default function OrdersPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16 sm:py-24">
      <div className="max-w-md text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
          Your account
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
          Your orders
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          You have no orders yet. Once you place an order, you can find it here.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
        >
          Browse collections
        </Link>
      </div>
    </main>
  );
}
