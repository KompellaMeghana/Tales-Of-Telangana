// components/Skeleton.tsx

export const CardSkeleton = () => {
  return (
    <div className="glass-card animate-pulse overflow-hidden flex flex-col cursor-wait">
      <div className="h-48 bg-slate-800/80 w-full relative">
         <div className="absolute top-4 right-4 bg-slate-700/50 w-12 h-6 rounded-full"></div>
         <div className="absolute bottom-4 left-4 bg-slate-700/80 w-20 h-6 rounded-full"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="h-6 bg-slate-700/80 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-slate-800 rounded w-1/2 mb-6"></div>
        <div className="space-y-2 mb-6 flex-grow">
          <div className="h-3 bg-slate-800 rounded w-full"></div>
          <div className="h-3 bg-slate-800 rounded w-5/6"></div>
        </div>
        <div className="h-8 bg-slate-700/50 flex items-center justify-between mt-auto pt-4 border-t border-slate-700/50">
           <div className="h-4 w-1/3 bg-slate-800 rounded"></div>
           <div className="h-4 w-1/4 bg-slate-600 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export const SkeletonsGrid = ({ count = 4 }: { count?: number }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
};
