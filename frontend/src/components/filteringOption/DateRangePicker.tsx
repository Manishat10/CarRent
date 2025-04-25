import React, { useEffect, useState, useRef } from "react";
import "react-day-picker/dist/style.css";
import "./DateRangePicker.css";
import "./my-datepicker.css";
import { DayPicker } from "react-day-picker";
import { isAfter, isBefore, startOfDay, isEqual } from "date-fns";
import { enGB } from "date-fns/locale";
import type { Locale } from "date-fns";

interface DateRangePickerProps {
    startDate: Date | undefined;
    endDate: Date | undefined;
    onChange: (startDate: Date | undefined, endDate: Date | undefined) => void;
    onClose: () => void;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({
    // startDate,
    // endDate,
    onClose,
    onChange
}) => {
    const [pickupDate, setPickupDate] = useState<Date | undefined>(undefined);
    const [dropoffDate, setDropoffDate] = useState<Date | undefined>(undefined);
    const [pickupTime, setPickupTime] = useState("07:00");  // 24-hour format for time input
    const [dropoffTime, setDropoffTime] = useState("10:30"); // 24-hour format for time input
    const [bookedRange, setBookedRange] = useState<{ from: Date; to: Date } | null>(null);

    // Ref for the calendar container
    const calendarRef = useRef<HTMLDivElement>(null);

    // Create a custom locale based on enGB with proper TypeScript typing
    const customLocale: Locale = {
        ...enGB,
        localize: {
            ...enGB.localize,
            day: (dayOfWeek: number): string => {
                const days = ["S", "M", "T", "W", "T", "F", "S"];
                return days[dayOfWeek];
            }
        }
    };

    // Get today's date at the start of the day
    const today = startOfDay(new Date());

    // Handle clicks outside the calendar
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
                onClose();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [onClose]);

    const handleDateClick = (date: Date) => {
        if (isBefore(date, today)) {
            return; // Ignore past dates
        }

        if (bookedRange && date >= bookedRange.from && date <= bookedRange.to) return;

        if (!pickupDate || (pickupDate && dropoffDate)) {
            setPickupDate(date);
            setDropoffDate(undefined);
        } else {
            // Allow same day selection (pickup date = dropoff date)
            if (isAfter(date, pickupDate) || isEqual(date, pickupDate)) {
                setDropoffDate(date);
                setBookedRange({ from: pickupDate, to: date });
            } else {
                setPickupDate(date);
                setDropoffDate(undefined);
            }
        }
    };

    useEffect(() => {
        onChange(pickupDate, dropoffDate);
    }, [pickupDate, dropoffDate, onChange]);

    // Only disable the booked range
    const disabledDays = bookedRange
        ? [{ from: bookedRange.from, to: bookedRange.to }]
        : [];

    // Custom modifier for styling past dates
    const modifiers = {
        past: (date: Date) => isBefore(date, today),
        selected: pickupDate,
        booked: (date: Date) => bookedRange ?
            (date >= bookedRange.from && date <= bookedRange.to) : false
    };

    // Custom modifier styles
    const modifiersClassNames = {
        past: "text-gray-300 cursor-not-allowed",
        selected: "bg-black text-white rounded-full",
        booked: "bg-gray-300 text-gray-600 rounded-full"
    };

    return (
        <div ref={calendarRef} className="">
            <div className="mb-4">
                <DayPicker
                    mode="single"
                    selected={pickupDate}
                    onDayClick={handleDateClick}
                    disabled={disabledDays}
                    numberOfMonths={2}
                    pagedNavigation
                    fromYear={2023}
                    toYear={2030}
                    modifiers={modifiers}
                    modifiersClassNames={modifiersClassNames}
                    locale={customLocale}
                    weekStartsOn={1} // Start week on Monday
                    defaultMonth={today}
                    showOutsideDays={true}
                />
            </div>

            <div className="flex justify-between mt-6 space-x-4">
                <div className="flex flex-col flex-1">
                    <label className="font-medium mb-1 text-gray-700">Pick-up time</label>
                    <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        disabled={!!bookedRange}
                        className="border border-gray-300 rounded-lg px-4 py-3 text-base w-full"
                    />
                </div>
                <div className="flex flex-col flex-1">
                    <label className="font-medium mb-1 text-gray-700">Drop-off time</label>
                    <input
                        type="time"
                        value={dropoffTime}
                        onChange={(e) => setDropoffTime(e.target.value)}
                        disabled={!!bookedRange}
                        className="border border-gray-300 rounded-lg px-4 py-3 text-base w-full"
                    />
                </div>
            </div>

            {/* {bookedRange && (
        <p className="mt-4 text-green-600 font-semibold booking-summary">
          {isEqual(bookedRange.from, bookedRange.to)
            ? `Booked for ${bookedRange.from.toDateString()} (1 day)`
            : `Booked from ${bookedRange.from.toDateString()} to ${bookedRange.to.toDateString()}`}
        </p>
      )} */}
        </div>
    );
};

export default DateRangePicker;