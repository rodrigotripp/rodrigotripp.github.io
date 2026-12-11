export function PageCard({
  children,
  wide = false,
  id,
}: {
  children: React.ReactNode;
  wide?: boolean;
  id?: string;
}) {
  return (
    <section className={`mx-auto w-full p-4 md:p-8 ${wide ? "" : "max-w-3xl"}`}>
      <div id={id} className="card md:p-8">
        {children}
      </div>
    </section>
  );
}
