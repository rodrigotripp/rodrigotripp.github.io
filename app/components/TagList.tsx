export function TagList({
  tags,
  className = "mb-2",
}: {
  tags?: string[];
  className?: string;
}) {
  if (!tags?.length) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <span key={tag} className="tag">
          {tag}
        </span>
      ))}
    </div>
  );
}
