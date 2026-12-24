import NumberFlow from '@number-flow/react';
import { formatMoney } from '@/lib/format';

const FORMAT = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 };

/** Dollar amount whose digits roll when the value changes. */
export function Money({ value }) {
  return (
    <>
      <span className="sr-only">{formatMoney(value)}</span>
      <NumberFlow aria-hidden="true" value={value} locales="en-US" format={FORMAT} />
    </>
  );
}
