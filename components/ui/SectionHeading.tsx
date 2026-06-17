export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col mb-16 ${alignClass}`}>
      <span className="inline-flex items-center text-violet-400 text-xs font-semibold tracking-widest uppercase mb-5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 w-fit">
        {eyebrow}
      </span>
      <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
        {title}
      </h2>
      {description && (
        <p className="text-[#8B8BA7] text-lg max-w-2xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
