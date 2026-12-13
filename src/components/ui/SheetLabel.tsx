/** Label kop gambar: nomor lembar + nama bagian + garis. */
export function SheetLabel({ no, children }: { no: string; children: React.ReactNode }) {
  return (
    <p className="sheet">
      <span className="sheet__no">{no}</span>
      <span>{children}</span>
      <span className="sheet__rule" data-reveal="rule" aria-hidden />
    </p>
  );
}
