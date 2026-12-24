import { Reveal } from '@/components/tools/Reveal';

function Story({ title, quote, children, className }) {
  return (
    <div className={className}>
      <h3 className="text-[28px] leading-tight font-semibold tracking-[-0.05em]">{title}</h3>
      <p className="mt-5 text-[clamp(22px,2vw,30px)] leading-[1.3] font-medium tracking-[-0.035em]">{quote}</p>
      <div className="mt-5 grid gap-4 text-lg leading-[1.7]">{children}</div>
    </div>
  );
}

export function WrittenDown() {
  return (
    <section className="tp-shell tp-section">
      <h2 className="tp-h2 max-w-[18ch]">The same change, told two ways.</h2>
      <Reveal className="mt-12 grid lg:grid-cols-2">
        <Story
          title="In the hallway"
          quote="“We can add those lights, no problem.”"
          className="border bg-white p-7 text-[#45516b] sm:p-12 lg:border-r-0"
        >
          <p>
            It sounds like a favor. Nobody mentions a price, because everyone is busy and the crew is already on the
            ladder.
          </p>
          <p>
            Six weeks later the lights are on the last invoice for more than you expected. You remember one
            conversation and the contractor remembers another. Both of you are being honest.
          </p>
        </Story>
        <Story
          title="In a change order"
          quote="“Lights under the cabinets: $640, half a day.”"
          className="bg-linear-145 from-[#4a51fb] to-[#6a45ee] p-7 text-white sm:p-12"
        >
          <p>
            You see the price next to what is left in your reserve. You can say yes, ask for a simpler light or leave
            it for later.
          </p>
          <p>
            The answer is saved with the date. When the last invoice comes, the lights are on it for $640, just as you
            both agreed.
          </p>
        </Story>
      </Reveal>
    </section>
  );
}
