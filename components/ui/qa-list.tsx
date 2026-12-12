/** Questions and answers shown open, for pages whose FAQ is plain text rather than an accordion. */
export default function QaList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="qa-list">
      {items.map((item) => (
        <div className="qa" key={item.q}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </div>
      ))}
    </div>
  );
}
