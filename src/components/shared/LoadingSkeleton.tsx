// ============================================
// LoadingSkeleton — Multi-variant Skeleton Loader
// ============================================

interface SkeletonProps {
  variant?: 'card' | 'table' | 'text' | 'avatar' | 'chart' | 'page';
  count?: number;
  className?: string;
}

export default function LoadingSkeleton({ variant = 'text', count = 1, className = '' }: SkeletonProps) {
  const shimmerClass = 'bg-gradient-to-r from-[#111827] via-[#1f2937] to-[#111827] bg-[length:200%_100%] animate-[shimmer_1.5s_infinite]';

  const renderSkeleton = () => {
    switch (variant) {
      case 'card':
        return (
          <div className={`bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5 ${className}`}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg ${shimmerClass}`} />
              <div className={`w-16 h-5 rounded-full ${shimmerClass}`} />
            </div>
            <div className={`w-32 h-8 rounded ${shimmerClass} mb-1`} />
            <div className={`w-20 h-4 rounded ${shimmerClass}`} />
          </div>
        );

      case 'table':
        return (
          <div className={`border border-[#1f2937] rounded-xl overflow-hidden ${className}`}>
            <div className="bg-[#111827] px-4 py-3 flex gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={`h-4 rounded flex-1 ${shimmerClass}`} style={{ maxWidth: `${80 + i * 20}px` }} />
              ))}
            </div>
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className="px-4 py-3 flex gap-4 border-t border-[#1f2937] bg-[#030712]">
                {Array.from({ length: 5 }).map((_, j) => (
                  <div key={j} className={`h-4 rounded flex-1 ${shimmerClass}`} style={{ maxWidth: `${60 + j * 30}px` }} />
                ))}
              </div>
            ))}
          </div>
        );

      case 'text':
        return (
          <div className={className}>
            {Array.from({ length: count }).map((_, i) => (
              <div key={i} className={`h-4 rounded ${shimmerClass} mb-2`} style={{ width: `${70 + Math.random() * 30}%` }} />
            ))}
          </div>
        );

      case 'avatar':
        return <div className={`w-10 h-10 rounded-full ${shimmerClass} ${className}`} />;

      case 'chart':
        return (
          <div className={`bg-[#0a0f1c] border border-[#1f2937] rounded-xl p-5 ${className}`}>
            <div className={`w-40 h-6 rounded ${shimmerClass} mb-4`} />
            <div className={`w-full h-64 rounded-lg ${shimmerClass}`} />
          </div>
        );

      case 'page':
        return (
          <div className={className}>
            <div className="flex items-center justify-between mb-6">
              <div className={`w-48 h-8 rounded ${shimmerClass}`} />
              <div className={`w-32 h-10 rounded-lg ${shimmerClass}`} />
            </div>
            <div className="grid grid-cols-4 gap-4 mb-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <LoadingSkeleton key={i} variant="card" />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <LoadingSkeleton variant="chart" />
              <LoadingSkeleton variant="chart" />
            </div>
          </div>
        );

      default:
        return <div className={`h-4 rounded ${shimmerClass} ${className}`} />;
    }
  };

  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
      {renderSkeleton()}
    </>
  );
}
