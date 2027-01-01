import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Clock } from 'lucide-react';

interface TimeSlotOption {
  value: string;
  label: string;
}

interface CustomTimeSlotPickerProps {
  id?: string;
  value: string;
  options: TimeSlotOption[];
  onChange: (value: string) => void;
  ariaLabel?: string;
}

export const CustomTimeSlotPicker: React.FC<CustomTimeSlotPickerProps> = ({
  id,
  value,
  options,
  onChange,
  ariaLabel,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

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

  const activeOption = options.find(opt => opt.value === value) || options[0];

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        onClick={() => setIsOpen(prev => !prev)}
        className={`w-full min-h-[42px] px-3.5 py-2.5 rounded-lg border bg-[#141210] text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
          isOpen
            ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
            : 'border-[#3B3224] hover:border-[#D4AF37]/70'
        }`}
      >
        <span className="truncate text-[#F7F1E5] font-medium">
          {activeOption?.label || value}
        </span>
        <span className="flex items-center gap-1.5 flex-shrink-0">
          <Clock className="w-4 h-4 text-[#E5C158]" />
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#A89984] transition-transform ${
              isOpen ? 'rotate-180 text-[#E5C158]' : ''
            }`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={ariaLabel || 'Select Call Time Slot'}
          className="absolute top-full right-0 left-0 sm:left-auto sm:min-w-[300px] mt-2 z-50 rounded-2xl border border-[#D4AF37]/50 bg-[#181511] p-2 shadow-[0_20px_45px_rgba(0,0,0,0.85)] text-[#F7F1E5] max-h-64 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#D4AF37_#11100E] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-[#11100E] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D4AF37]/60"
        >
          <div className="space-y-1">
            {options.map(opt => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer tabular-nums ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#141210]'
                      : 'text-[#F7F1E5] hover:bg-[#241F17] hover:text-[#E5C158]'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
