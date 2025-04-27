import React, { useEffect, useState, useRef } from "react";
import { DayPicker } from "react-day-picker";
import { isAfter, isBefore, isEqual, startOfDay } from "date-fns";
import { enGB } from "date-fns/locale";
import type { Locale } from "date-fns";
import "react-day-picker/dist/style.css";

interface DateRangePickerProps {
    startDate: Date | undefined;
    endDate: Date | undefined;
    onChange: (startDate: Date | undefined, endDate: Date | undefined, pickupTime: string, dropoffTime: string) => void;
    onClose: () => void;
}

const DateRangePicker: React.FC<DateRangePickerProps> = ({
    onClose,
    onChange,
}) => {
    const [pickupDate, setPickupDate] = useState<Date | undefined>();
    const [dropoffDate, setDropoffDate] = useState<Date | undefined>();
    const [pickupTime, setPickupTime] = useState("07:00");
    const [dropoffTime, setDropoffTime] = useState("10:30");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [monthsToShow, setMonthsToShow] = useState(2);
    const calendarRef = useRef<HTMLDivElement>(null);

    const today = startOfDay(new Date());

    // Custom locale (Shorter days like S M T W T F S)
    const customLocale: Locale = {
        ...enGB,
        localize: {
            ...enGB.localize,
            day: (n: number) => ["S", "M", "T", "W", "T", "F", "S"][n],
        },
    };

    useEffect(() => {
        const handleResize = () => {
            setMonthsToShow(window.innerWidth < 768 ? 1 : 2);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
                onClose();
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [onClose]);

    useEffect(() => {
        onChange(pickupDate, dropoffDate, pickupTime, dropoffTime);
    }, [pickupDate, dropoffDate, pickupTime, dropoffTime, onChange]);


    const isPickupBeforeDropoff = (pickup: string, dropoff: string) => {
        return pickup < dropoff;
    };

    const handlePickupTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newPickupTime = e.target.value;
        setPickupTime(newPickupTime);

        if (pickupDate && dropoffDate && isEqual(pickupDate, dropoffDate)) {
            if (!isPickupBeforeDropoff(newPickupTime, dropoffTime)) {
                setErrorMessage("Pickup time must be before dropoff time");
                setDropoffDate(undefined);
            } else {
                setErrorMessage(null);
            }
        }
    };

    const handleDropoffTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newDropoffTime = e.target.value;
        setDropoffTime(newDropoffTime);

        if (pickupDate && dropoffDate && isEqual(pickupDate, dropoffDate)) {
            if (!isPickupBeforeDropoff(pickupTime, newDropoffTime)) {
                setErrorMessage("Pickup time must be before dropoff time");
                setDropoffDate(undefined);
            } else {
                setErrorMessage(null);
            }
        }
    };

    const handleDateClick = (date: Date) => {
        if (isBefore(date, today)) return;

        if (!pickupDate || (pickupDate && dropoffDate)) {
            setPickupDate(date);
            setDropoffDate(undefined);
            setErrorMessage(null);
        } else {
            if (isAfter(date, pickupDate) || isEqual(date, pickupDate)) {
                if (isEqual(date, pickupDate) && !isPickupBeforeDropoff(pickupTime, dropoffTime)) {
                    setErrorMessage("Pickup time must be before dropoff time");
                } else {
                    setDropoffDate(date);
                    setErrorMessage(null);
                }
            } else {
                setPickupDate(date);
                setDropoffDate(undefined);
                setErrorMessage(null);
            }
        }
    };

    const modifiers = {
        past: (date: Date) => isBefore(date, today),
        selected: { from: pickupDate, to: dropoffDate },
    };

    const modifiersClassNames = {
        past: "text-gray-300 cursor-not-allowed",
        selected: "bg-black text-white rounded-full",
    };

    return (
        <div ref={calendarRef} className="rounded-lg p-4 max-w-full overflow-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Select Dates</h2>
                <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label="Close"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <DayPicker
                mode="range"
                selected={pickupDate && dropoffDate ? { from: pickupDate, to: dropoffDate } : undefined}
                onDayClick={handleDateClick}
                numberOfMonths={monthsToShow}
                pagedNavigation
                fromYear={2023}
                toYear={2030}
                modifiers={modifiers}
                modifiersClassNames={modifiersClassNames}
                locale={customLocale}
                weekStartsOn={1}
                defaultMonth={today}
                showOutsideDays
                className="responsive-calendar"
            />

            <div className="flex flex-col md:flex-row justify-between mt-6 space-y-4 md:space-y-0 md:space-x-4">
                <div className="flex flex-col flex-1">
                    <label className="font-medium mb-1 text-gray-700">Pick-up time</label>
                    <input
                        type="time"
                        value={pickupTime}
                        onChange={handlePickupTimeChange}
                        className="border border-gray-300 rounded-lg px-4 py-3 text-base w-full"
                    />
                </div>
                <div className="flex flex-col flex-1">
                    <label className="font-medium mb-1 text-gray-700">Drop-off time</label>
                    <input
                        type="time"
                        value={dropoffTime}
                        onChange={handleDropoffTimeChange}
                        className="border border-gray-300 rounded-lg px-4 py-3 text-base w-full"
                    />
                </div>
            </div>

            {errorMessage && (
                <p className="mt-4 text-red-600 font-medium">{errorMessage}</p>
            )}
        </div>
    );
};

export default DateRangePicker;