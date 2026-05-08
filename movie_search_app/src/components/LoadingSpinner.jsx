import { Loader2 } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
      <p className="mt-4 text-slate-400 font-medium animate-pulse">Loading movies...</p>
    </div>
  );
};

export default LoadingSpinner;
