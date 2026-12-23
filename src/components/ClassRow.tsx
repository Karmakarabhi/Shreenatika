import { WhatsAppIcon } from "@/components/WhatsAppLink";
import type { ClassOffering } from "@/data/academy";
import { whatsappLink } from "@/lib/whatsapp";

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** "9:00 AM - 10:30 AM" reads as "9 – 10:30 AM" when both ends share a half of the day. */
function shortTime(time: string) {
  const [start, end] = time.replaceAll(":00", "").split(" - ");
  if (!start || !end) return time;
  return `${start.slice(-2) === end.slice(-2) ? start.slice(0, -3) : start} – ${end}`;
}

/** One class in the weekly timetable, for burgundy surfaces. Opens WhatsApp with its name. */
export function ClassRow({ course }: { course: ClassOffering }) {
  const [days = "", time = ""] = course.schedule.split(" | ");
  const isWeekly = week.some((day) => days.includes(day));

  return (
    <a
      href={whatsappLink(`Hello Shreenatika, I would like to enquire about ${course.title}.`)}
      target="_blank"
      rel="noreferrer"
      className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory md:grid-cols-[1fr_24rem_auto] md:gap-x-10 md:py-6"
    >
      <span>
        <h3 className="text-[25px] leading-tight transition-colors group-hover:text-zari-light md:text-[30px]">
          {course.title}
        </h3>
        <span className="mt-1 block text-ivory/75">{course.ageGroup}</span>
      </span>

      <span className="col-span-2 row-start-2 flex items-center justify-between gap-2 md:col-span-1 md:col-start-2 md:row-start-1">
        {isWeekly ? (
          <>
            <span className="sr-only">{days},</span>
            <span aria-hidden="true" className="flex min-[400px]:gap-1 md:gap-1.5">
              {week.map((day) => (
                <span
                  key={day}
                  className={`flex size-5.5 items-center min-[400px]:size-6 justify-center rounded-full text-xs md:size-8 md:text-sm ${
                    days.includes(day) ? "bg-zari-light font-semibold text-stage" : "text-ivory/45"
                  }`}
                >
                  {day[0]}
                </span>
              ))}
            </span>
            <span className="whitespace-nowrap text-[13px] min-[400px]:text-sm md:text-base">
              {shortTime(time)}
            </span>
          </>
        ) : (
          <span className="text-ivory/85">
            {days}, {time.toLowerCase()}
          </span>
        )}
      </span>

      <span className="col-start-2 row-start-1 flex size-11 items-center justify-center rounded-full border border-ivory/40 transition-[background-color,border-color,color,rotate] duration-500 group-hover:rotate-[360deg] group-hover:border-zari-light group-hover:bg-zari-light group-hover:text-stage group-active:bg-zari-light group-active:text-stage motion-reduce:transition-none md:col-start-3">
        <WhatsAppIcon className="size-5" />
        <span className="sr-only">Enquire on WhatsApp</span>
      </span>
    </a>
  );
}
