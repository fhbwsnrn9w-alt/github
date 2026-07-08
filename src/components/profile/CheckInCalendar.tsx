import { cn } from '@/lib/utils';

interface CheckInCalendarProps {
  streakDays: number;
}

export default function CheckInCalendar({ streakDays }: CheckInCalendarProps) {
  const today = new Date();
  const days: { date: number; isToday: boolean; checked: boolean }[] = [];

  for (let i = 13; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push({
      date: d.getDate(),
      isToday: i === 0,
      checked: i <= streakDays && i >= 0,
    });
  }

  return (
    <div className="bg-white rounded-2xl shadow-soft p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-forest">近两周打卡</h3>
        <span className="text-xs text-stone/50">连续 {streakDays} 天</span>
      </div>
      <div className="grid grid-cols-7 gap-2">
        {['日', '一', '二', '三', '四', '五', '六'].map((d) => (
          <div key={d} className="text-center text-[10px] text-stone/40 font-medium">{d}</div>
        ))}
        {days.map((day, i) => (
          <div
            key={i}
            className={cn(
              'aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-colors',
              day.isToday
                ? 'ring-2 ring-coral ring-offset-1'
                : '',
              day.checked
                ? 'bg-sage text-white'
                : 'bg-mist text-stone/30'
            )}
          >
            {day.date}
          </div>
        ))}
      </div>
    </div>
  );
}
