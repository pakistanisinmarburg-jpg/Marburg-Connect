import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from 'date-fns';
import { ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const tagColors = {
  social: 'bg-pink-100 text-pink-700',
  sports: 'bg-emerald-100 text-emerald-700',
  cultural: 'bg-purple-100 text-purple-700',
  academic: 'bg-blue-100 text-blue-700',
  workshop: 'bg-amber-100 text-amber-700',
  party: 'bg-red-100 text-red-700',
  other: 'bg-gray-100 text-gray-700',
};

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const { data: events } = useQuery({
    queryKey: ['events-calendar'],
    queryFn: () => base44.entities.Event.list('-date', 100),
    initialData: [],
  });

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const startDay = monthStart.getDay();
  const blanks = Array(startDay).fill(null);

  const hasEvent = (date) => events.some((e) => e.date && isSameDay(new Date(e.date), date));
  const dayEvents = events.filter((e) => e.date && isSameDay(new Date(e.date), selectedDate));

  return (
    <div>
      <div className="sticky top-0 z-40 bg-card/90 backdrop-blur-xl border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 rounded-full hover:bg-muted">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base font-bold">{format(currentMonth, 'MMMM yyyy')}</h1>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 rounded-full hover:bg-muted">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
            <div key={d} className="text-center text-[10px] font-semibold text-muted-foreground py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {blanks.map((_, i) => <div key={`b-${i}`} />)}
          {days.map((day) => {
            const isSelected = isSameDay(day, selectedDate);
            const isCurrent = isToday(day);
            const has = hasEvent(day);
            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center text-sm transition-all ${
                  isSelected
                    ? 'bg-primary text-primary-foreground font-bold'
                    : isCurrent
                      ? 'bg-accent font-semibold'
                      : isSameMonth(day, currentMonth)
                        ? 'hover:bg-muted'
                        : 'text-muted-foreground/40'
                }`}
              >
                {format(day, 'd')}
                {has && !isSelected && <div className="w-1 h-1 rounded-full bg-primary mt-0.5" />}
              </button>
            );
          })}
        </div>

        <div className="mt-5">
          <h2 className="text-sm font-bold mb-3">Events on {format(selectedDate, 'MMM d, yyyy')}</h2>
          {dayEvents.length === 0 ? (
            <p className="text-xs text-muted-foreground py-4 text-center">No events on this day</p>
          ) : (
            <div className="space-y-3">
              {dayEvents.map((event) => (
                <div key={event.id} className="bg-card rounded-2xl border border-border p-4">
                  <div className="flex items-center gap-2 mb-1">
                    {event.tag && <Badge className={`text-[10px] ${tagColors[event.tag]}`}>{event.tag}</Badge>}
                  </div>
                  <h3 className="text-sm font-bold">{event.title}</h3>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    {event.time && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{event.time}</span>}
                    {event.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{event.location}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}