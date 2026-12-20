import type { TimelineEntry } from "@/interfaces";

const Education = ({ data }: { data: TimelineEntry }) => {
  return (
    <>
      {data.educations.map((item, index) => (
        <div
          key={index}
          className="flex flex-col gap-1 border-t border-[var(--hairline)] py-4 first:border-t-0 first:pt-0 last:pb-0"
        >
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h4 className="text-[15px] font-medium leading-[22px] text-primary">
              {data.degree}
            </h4>
            <span className="meta shrink-0 tabular-nums">
              {item.endDate ? `${item.startDate} – ${item.endDate}` : item.startDate}
            </span>
          </div>
          <p className="text-[14px] leading-[20px] text-secondary">{item.institute}</p>
          <p className="text-[13px] leading-[20px] text-muted">{item.location}</p>
        </div>
      ))}
    </>
  );
};

export default Education;
