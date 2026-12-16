export function DataMessage({ connected, empty }: { connected: boolean; empty: string }) {
  return <div role="status" className="data-message">{connected ? empty : "No se pudo conectar con el bot. Los datos se actualizarán al recuperar la conexión."}</div>;
}
