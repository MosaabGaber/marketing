export function DemoTag({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-block rounded-md border border-dashed px-3 py-1 text-sm ${
        dark ? "border-mist/60 text-mist" : "border-muted/50 text-muted"
      }`}
    >
      محتوى تجريبي
    </span>
  );
}
