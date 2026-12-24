/** Small label, large title and optional intro, as on the home page. */
export function SectionHeading({ icon: LabelIcon, label, title, text }) {
  return (
    <div>
      <div className="tp-label">
        {LabelIcon && <LabelIcon className="size-4" aria-hidden="true" />} {label}
      </div>
      <h2 className="tp-h2 mt-5">{title}</h2>
      {text && <p className="tp-lead mt-5">{text}</p>}
    </div>
  );
}
