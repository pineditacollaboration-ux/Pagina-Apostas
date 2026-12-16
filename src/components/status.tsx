export function Status({ connected }: { connected: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 border border-border bg-card px-3 py-1.5 font-display text-xs uppercase tracking-widest">
      <span className={`h-2 w-2 rounded-full ${connected ? "bg-success" : "bg-muted-foreground"}`} /> {connected ? "Bot en línea" : "Bot desconectado"}
    </span>
  );
}
