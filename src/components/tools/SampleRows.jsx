import { cn } from '@/lib/utils';

const TONES = ['bg-[#def6eb] text-[#166651]', 'bg-[#e8eaff] text-[#3b40dd]', 'bg-[#eef0f6] text-[#46526f]'];

/** White card with sample records. `rows`: [[label, value], ...] */
export function SampleRows({ title, rows, className }) {
  return (
    <div className={cn('border bg-white text-foreground', className)}>
      {title && (
        <div className="border-b bg-[#f6f8fd] px-5 py-3.5 text-[15px] font-semibold tracking-tight">{title}</div>
      )}
      <dl>
        {rows.map(([label, value], index) => (
          <div key={label} className="flex items-center justify-between gap-4 border-b px-5 py-4 last:border-b-0">
            <dt className="text-[15px]">{label}</dt>
            <dd className={cn('shrink-0 px-3 py-1.5 text-right text-sm font-medium', TONES[index % TONES.length])}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
