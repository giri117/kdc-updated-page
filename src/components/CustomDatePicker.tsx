import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Language } from '../data/translations';

interface CustomDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (value: string) => void;
  min?: string; // YYYY-MM-DD
  currentLang: Language;
  placeholder?: string;
  required?: boolean;
  id?: string;
  align?: 'left' | 'right';
}

const LOCALE_MAP: Record<Language, string> = {
  en: 'en-IN',
  te: 'te-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  ml: 'ml-IN',
  kn: 'kn-IN',
};

const LABELS: Record<
  Language,
  {
    placeholder: string;
    today: string;
    clear: string;
    weekdays: string[];
    months: string[];
    shortMonths: string[];
  }
> = {
  en: {
    placeholder: 'Select a date',
    today: 'Today',
    clear: 'Clear',
    weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    shortMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
  te: {
    placeholder: 'తేదీని ఎంచుకోండి',
    today: 'ఈరోజు',
    clear: 'క్లియర్',
    weekdays: ['ఆది', 'సోమ', 'మంగళ', 'బుధ', 'గురు', 'శుక్ర', 'శని'],
    months: [
      'జనవరి',
      'ఫిబ్రవరి',
      'మార్చి',
      'ఏప్రిల్',
      'మే',
      'జూన్',
      'జులై',
      'ఆగస్టు',
      'సెప్టెంబర్',
      'అక్టోబర్',
      'నవంబర్',
      'డిసెంబర్',
    ],
    shortMonths: ['జన', 'ఫిబ్ర', 'మార్చి', 'ఏప్రి', 'మే', 'జూన్', 'జులై', 'ఆగ', 'సెప్టె', 'అక్టో', 'నవం', 'డిసెం'],
  },
  hi: {
    placeholder: 'तारीख चुनें',
    today: 'आज',
    clear: 'साफ़ करें',
    weekdays: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
    months: [
      'जनवरी',
      'फ़रवरी',
      'मार्च',
      'अप्रैल',
      'मई',
      'जून',
      'जुलाई',
      'अगस्त',
      'सितंबर',
      'अक्टूबर',
      'नवंबर',
      'दिसंबर',
    ],
    shortMonths: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
  },
  ta: {
    placeholder: 'தேதியைத் தேர்ந்தெடுக்கவும்',
    today: 'இன்று',
    clear: 'அழி',
    weekdays: ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச'],
    months: [
      'ஜனவரி',
      'பிப்ரவரி',
      'மார்ச்',
      'ஏப்ரல்',
      'மே',
      'ஜூன்',
      'ஜூலை',
      'ஆகஸ்ட்',
      'செப்டம்பர்',
      'அக்டோபர்',
      'நவம்பர்',
      'டிசம்பர்',
    ],
    shortMonths: ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச'],
  },
  ml: {
    placeholder: 'തീയതി തിരഞ്ഞെടുക്കുക',
    today: 'ഇന്ന്',
    clear: 'മായ്ക്കുക',
    weekdays: ['ഞാ', 'തി', 'ചൊ', 'ബു', 'വ്യാ', 'വെ', 'ശ'],
    months: [
      'ജനുവരി',
      'ഫെബ്രുവരി',
      'മാർച്ച്',
      'ഏപ്രിൽ',
      'മേയ്',
      'ജൂൺ',
      'ജൂലൈ',
      'ഓഗസ്റ്റ്',
      'സെപ്റ്റംബർ',
      'ഒക്ടോബർ',
      'നവംബർ',
      'ഡിസംബർ',
    ],
    shortMonths: ['ജനു', 'ഫെബ്രു', 'മാർ', 'ഏപ്രി', 'മേയ്', 'ജൂൺ', 'ജൂലൈ', 'ഓഗ', 'സെപ്', 'ഒക്ടോ', 'നവം', 'ഡിസം'],
  },
  kn: {
    placeholder: 'ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    today: 'ಇಂದು',
    clear: 'ತೆರವುಗೊಳಿಸಿ',
    weekdays: ['ಭಾ', 'ಸೋ', 'ಮಂ', 'ಬು', 'ಗು', 'ಶು', 'ಶ'],
    months: [
      'ಜನವರಿ',
      'ಫೆಬ್ರವರಿ',
      'ಮಾರ್ಚ್',
      'ಏಪ್ರಿಲ್',
      'ಮೇ',
      'ಜೂನ್',
      'ಜುಲೈ',
      'ಆಗಸ್ಟ್',
      'ಸೆಪ್ಟೆಂಬರ್',
      'ಅಕ್ಟೋಬರ್',
      'ನವೆಂಬರ್',
      'ಡಿಸೆಂಬರ್',
    ],
    shortMonths: ['ಜನ', 'ಫೆಬ್ರ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿ', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗ', 'ಸೆಪ್ಟೆಂ', 'ಅಕ್ಟೋ', 'ನವೆಂ', 'ಡಿಸೆಂ'],
  },
};

function parseDateString(dateStr: string): Date | null {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function toDateString(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  value,
  onChange,
  min,
  currentLang,
  placeholder,
  required,
  id,
  align = 'left',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'days' | 'months' | 'years'>('days');
  const containerRef = useRef<HTMLDivElement>(null);

  const today = new Date();
  const todayStr = toDateString(today.getFullYear(), today.getMonth(), today.getDate());
  const selectedDate = parseDateString(value);
  const minDateObj = parseDateString(min || '');
  const minYearVal = minDateObj ? minDateObj.getFullYear() : null;
  const minMonthVal = minDateObj ? minDateObj.getMonth() : null;

  const initialViewDate = selectedDate || minDateObj || today;
  const [viewYear, setViewYear] = useState(initialViewDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialViewDate.getMonth());

  useEffect(() => {
    const parsed = parseDateString(value);
    if (parsed) {
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
  }, [value]);

  useEffect(() => {
    if (!isOpen) {
      setViewMode('days');
      return;
    }

    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const l = LABELS[currentLang];

  const yearPageStart =
    minYearVal !== null
      ? minYearVal + Math.max(0, Math.floor((viewYear - minYearVal) / 6)) * 6
      : viewYear - 2;
  const yearGrid = Array.from({ length: 6 }, (_, idx) => yearPageStart + idx);

  const isPrevDisabled =
    minYearVal !== null &&
    minMonthVal !== null &&
    (viewMode === 'days'
      ? viewYear < minYearVal || (viewYear === minYearVal && viewMonth <= minMonthVal)
      : viewMode === 'months'
      ? viewYear <= minYearVal
      : yearPageStart <= minYearVal);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();

  const handlePrevNav = () => {
    if (isPrevDisabled) return;

    if (viewMode === 'years') {
      const targetYear =
        minYearVal !== null ? Math.max(minYearVal, yearPageStart - 6) : viewYear - 6;
      setViewYear(targetYear);
      return;
    }
    if (viewMode === 'months') {
      const targetYear = minYearVal !== null ? Math.max(minYearVal, viewYear - 1) : viewYear - 1;
      setViewYear(targetYear);
      if (minYearVal !== null && minMonthVal !== null && targetYear === minYearVal && viewMonth < minMonthVal) {
        setViewMonth(minMonthVal);
      }
      return;
    }

    let nextY = viewYear;
    let nextM = viewMonth - 1;
    if (nextM < 0) {
      nextM = 11;
      nextY -= 1;
    }
    if (
      minYearVal !== null &&
      minMonthVal !== null &&
      (nextY < minYearVal || (nextY === minYearVal && nextM < minMonthVal))
    ) {
      return;
    }
    setViewYear(nextY);
    setViewMonth(nextM);
  };

  const handleNextNav = () => {
    if (viewMode === 'years') {
      setViewYear(yearPageStart + 6);
      return;
    }
    if (viewMode === 'months') {
      setViewYear(y => y + 1);
      return;
    }
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
  };

  const handleSelectDay = (dateStr: string) => {
    if (min && dateStr < min) return;
    onChange(dateStr);
    setIsOpen(false);
  };

  const handleSelectToday = () => {
    if (min && todayStr < min) return;
    onChange(todayStr);
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setViewMode('days');
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    setIsOpen(false);
  };

  const formattedDisplay = selectedDate
    ? selectedDate.toLocaleDateString(LOCALE_MAP[currentLang], {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '';

  const cells: { day: number; dateStr: string; isCurrentMonth: boolean }[] = [];

  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const dayNum = daysInPrevMonth - i;
    const prevMonth = viewMonth === 0 ? 11 : viewMonth - 1;
    const prevYear = viewMonth === 0 ? viewYear - 1 : viewYear;
    cells.push({
      day: dayNum,
      dateStr: toDateString(prevYear, prevMonth, dayNum),
      isCurrentMonth: false,
    });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      dateStr: toDateString(viewYear, viewMonth, d),
      isCurrentMonth: true,
    });
  }

  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const nextMonth = viewMonth === 11 ? 0 : viewMonth + 1;
    const nextYear = viewMonth === 11 ? viewYear + 1 : viewYear;
    cells.push({
      day: d,
      dateStr: toDateString(nextYear, nextMonth, d),
      isCurrentMonth: false,
    });
  }

  const isTodayDisabled = Boolean(min && todayStr < min);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Trigger Button */}
      <button
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-required={required}
        onClick={() => setIsOpen(prev => !prev)}
        className={`w-full min-h-[42px] px-3.5 py-2.5 rounded-lg border bg-[#141210] text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
          isOpen
            ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
            : 'border-[#3B3224] hover:border-[#D4AF37]/70'
        }`}
      >
        <span
          className={`truncate ${
            formattedDisplay ? 'text-[#F7F1E5] font-medium' : 'text-[#7D705E]'
          }`}
        >
          {formattedDisplay || placeholder || l.placeholder}
        </span>

        <span className="flex items-center gap-1.5 flex-shrink-0">
          {value && !required && (
            <span
              role="button"
              tabIndex={0}
              aria-label={l.clear}
              onClick={handleClear}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleClear(e as unknown as React.MouseEvent);
                }
              }}
              className="p-0.5 rounded hover:bg-[#2A241B] text-[#A89984] hover:text-[#F7F1E5] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </span>
          )}
          <Calendar className="w-4 h-4 text-[#E5C158] cursor-pointer" />
        </span>
      </button>

      {/* Custom Interactive Calendar Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Calendar"
          className={`absolute top-full mt-2 z-50 w-72 sm:w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#D4AF37]/50 bg-[#181511] p-3.5 shadow-[0_20px_45px_rgba(0,0,0,0.8)] text-[#F7F1E5] select-none cursor-default ${
            align === 'right' ? 'left-0 sm:left-auto sm:right-0' : 'left-0'
          }`}
        >
          {/* Header: Prev (disabled for past) / Clickable Month & Year / Next */}
          <div className="flex items-center justify-between gap-1.5 pb-2.5 mb-2.5 border-b border-[#2E271C]">
            <button
              type="button"
              disabled={isPrevDisabled}
              onClick={handlePrevNav}
              aria-label="Previous"
              className={`p-1.5 rounded-lg border transition-colors ${
                isPrevDisabled
                  ? 'bg-[#1A1713] text-[#554A3C] border-[#2B241B] opacity-40 cursor-not-allowed'
                  : 'bg-[#241F18] hover:bg-[#332B1E] text-[#E5C158] border-[#3B3224] hover:border-[#D4AF37]/60 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setViewMode(m => (m === 'months' ? 'days' : 'months'))}
                className={`px-2.5 py-1 rounded-md text-xs font-bold border transition-colors cursor-pointer ${
                  viewMode === 'months'
                    ? 'bg-[#D4AF37] text-[#141210] border-[#D4AF37]'
                    : 'bg-[#241F18] hover:bg-[#2E271E] text-[#F7F1E5] border-[#3B3224] hover:border-[#D4AF37]/60'
                }`}
              >
                {l.months[viewMonth]}
              </button>

              <button
                type="button"
                onClick={() => setViewMode(m => (m === 'years' ? 'days' : 'years'))}
                className={`px-2.5 py-1 rounded-md text-xs font-bold border tabular-nums transition-colors cursor-pointer ${
                  viewMode === 'years'
                    ? 'bg-[#D4AF37] text-[#141210] border-[#D4AF37]'
                    : 'bg-[#241F18] hover:bg-[#2E271E] text-[#E5C158] border-[#3B3224] hover:border-[#D4AF37]/60'
                }`}
              >
                {viewYear}
              </button>
            </div>

            <button
              type="button"
              onClick={handleNextNav}
              aria-label="Next"
              className="p-1.5 rounded-lg bg-[#241F18] hover:bg-[#332B1E] text-[#E5C158] border border-[#3B3224] hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {viewMode === 'days' && (
            <>
              {/* Weekday Headers */}
              <div className="grid grid-cols-7 gap-1 mb-1">
                {l.weekdays.map(wd => (
                  <div
                    key={wd}
                    className="text-center text-[10px] font-bold uppercase tracking-wider text-[#A89984] py-1"
                  >
                    {wd}
                  </div>
                ))}
              </div>

              {/* Calendar Day Cells */}
              <div className="grid grid-cols-7 gap-1">
                {cells.map(cell => {
                  const isDisabled = Boolean(min && cell.dateStr < min);
                  const isSelected = value === cell.dateStr;
                  const isToday = cell.dateStr === todayStr;

                  return (
                    <button
                      key={cell.dateStr}
                      type="button"
                      disabled={isDisabled}
                      onClick={() => handleSelectDay(cell.dateStr)}
                      className={`h-8 w-full rounded-lg text-xs font-semibold flex items-center justify-center transition-all tabular-nums ${
                        isDisabled
                          ? 'text-[#554A3C] opacity-40 cursor-not-allowed'
                          : isSelected
                          ? 'bg-[#D4AF37] text-[#141210] font-bold shadow-[0_0_12px_rgba(212,175,55,0.45)] cursor-pointer'
                          : isToday
                          ? 'border border-[#D4AF37]/70 bg-[#262016] text-[#E5C158] hover:bg-[#D4AF37]/25 cursor-pointer'
                          : cell.isCurrentMonth
                          ? 'text-[#F7F1E5] hover:bg-[#2C251A] hover:text-[#E5C158] cursor-pointer'
                          : 'text-[#867966] hover:bg-[#241F17] hover:text-[#D4C8B6] cursor-pointer'
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {viewMode === 'months' && (
            <div className="grid grid-cols-3 gap-2 py-2">
              {l.shortMonths.map((shortM, idx) => {
                const isPastMonth =
                  minYearVal !== null &&
                  minMonthVal !== null &&
                  (viewYear < minYearVal || (viewYear === minYearVal && idx < minMonthVal));
                const isActiveMonth = idx === viewMonth;

                return (
                  <button
                    key={shortM}
                    type="button"
                    disabled={isPastMonth}
                    onClick={() => {
                      if (isPastMonth) return;
                      setViewMonth(idx);
                      setViewMode('days');
                    }}
                    className={`py-2.5 rounded-lg text-xs font-bold transition-colors ${
                      isPastMonth
                        ? 'text-[#554A3C] opacity-40 cursor-not-allowed'
                        : isActiveMonth
                        ? 'bg-[#D4AF37] text-[#141210] cursor-pointer'
                        : 'bg-[#241F18] text-[#F7F1E5] hover:bg-[#332B1E] hover:text-[#E5C158] cursor-pointer'
                    }`}
                  >
                    {shortM}
                  </button>
                );
              })}
            </div>
          )}

          {viewMode === 'years' && (
            <div className="grid grid-cols-3 gap-2 py-2">
              {yearGrid.map(yr => {
                const isPastYear = minYearVal !== null && yr < minYearVal;
                const isActiveYear = yr === viewYear;

                return (
                  <button
                    key={yr}
                    type="button"
                    disabled={isPastYear}
                    onClick={() => {
                      if (isPastYear) return;
                      setViewYear(yr);
                      if (
                        minYearVal !== null &&
                        minMonthVal !== null &&
                        yr === minYearVal &&
                        viewMonth < minMonthVal
                      ) {
                        setViewMonth(minMonthVal);
                      }
                      setViewMode('months');
                    }}
                    className={`py-2.5 rounded-lg text-xs font-bold tabular-nums transition-colors ${
                      isPastYear
                        ? 'text-[#554A3C] opacity-40 cursor-not-allowed'
                        : isActiveYear
                        ? 'bg-[#D4AF37] text-[#141210] cursor-pointer'
                        : 'bg-[#241F18] text-[#F7F1E5] hover:bg-[#332B1E] hover:text-[#E5C158] cursor-pointer'
                    }`}
                  >
                    {yr}
                  </button>
                );
              })}
            </div>
          )}

          {/* Footer Quick Actions */}
          <div className="mt-3 pt-2.5 border-t border-[#2E271C] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleClear}
              className="px-2.5 py-1 rounded-md text-[11px] font-semibold text-[#A89984] hover:text-[#F7F1E5] hover:bg-[#241F18] transition-colors cursor-pointer"
            >
              {l.clear}
            </button>

            <button
              type="button"
              disabled={isTodayDisabled}
              onClick={handleSelectToday}
              className={`px-3 py-1 rounded-md text-[11px] font-bold transition-colors ${
                isTodayDisabled
                  ? 'text-[#6A5F50] cursor-not-allowed'
                  : 'bg-[#28221A] text-[#E5C158] border border-[#D4AF37]/40 hover:bg-[#D4AF37] hover:text-[#141210] cursor-pointer'
              }`}
            >
              {l.today}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
