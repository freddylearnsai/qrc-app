export default function DashboardLoading() {
  return (
    <div className="flex flex-col gap-lg px-md py-md animate-pulse">
      <div className="bg-surface-white rounded-lg h-56 shadow-card" />
      <div className="grid grid-cols-2 gap-md">
        <div className="bg-surface-white rounded-lg h-24 shadow-card" />
        <div className="bg-surface-white rounded-lg h-24 shadow-card" />
      </div>
      <div className="flex flex-col gap-sm">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-surface-white rounded-lg h-20 shadow-card" />
        ))}
      </div>
    </div>
  );
}
