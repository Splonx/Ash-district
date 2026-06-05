"use client";

export function FormMessage({ state }: { state: any }) {
  if (!state?.error && !state?.success) return null;
  return (
    <div className={`rounded-md p-3 text-sm ${state.error ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"}`}>
      {state.error || state.success}
    </div>
  );
}
