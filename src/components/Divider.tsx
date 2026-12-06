/** A thin ornamental divider: line — mustard dot — line. */
export default function Divider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-olive/40 sm:w-24" />
      <span className="h-1.5 w-1.5 rounded-full bg-mustard" />
      <span className="h-px w-16 bg-olive/40 sm:w-24" />
    </div>
  );
}
