import Button from "./Button";

export default function EmptyState({
  title,
  text,
  to,
  label,
}: {
  title: string;
  text: string;
  to: string;
  label: string;
}) {
  return (
    <div className="grid justify-items-center gap-4 py-20 text-center">
      <h2 className="font-serif text-4xl font-normal">{title}</h2>
      <p className="max-w-[36ch] text-muted">{text}</p>
      <Button to={to} variant="ghost">
        {label}
      </Button>
    </div>
  );
}
