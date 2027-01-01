export interface Step {
  /** Shown as written, for example "01". Left out, the steps number themselves. */
  num?: string;
  title: string;
  desc: string;
}

export default function Steps({ steps, cols }: { steps: Step[]; cols?: boolean }) {
  return (
    <ol className={`steps${cols ? " steps--cols" : ""}`}>
      {steps.map((step, i) => (
        <li className="step" key={step.title}>
          <span className="step-num" aria-hidden="true">{step.num ?? String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
