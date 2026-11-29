// Transição de página suave (fade + deslize) a cada navegação.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-transition">{children}</div>;
}
