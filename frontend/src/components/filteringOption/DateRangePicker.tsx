import React, { useEffect, useState, useRef } from "react";
import "react-day-picker/dist/style.css";
import { DayPicker } from "react-day-picker";
import { isAfter, isBefore, startOfDay, isEqual } from "date-fns";
import { enGB } from "date-fns/locale";
import type { Locale } from "date-fns";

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
    const [pickupDate, setPickupDate] = useState<Date | undefined>(undefined);
    const [dropoffDate, setDropoffDate] = useState<Date | undefined>(undefined);
    const [pickupTime, setPickupTime] = useState("07:00");
    const [dropoffTime, setDropoffTime] = useState("10:30");
    const [bookedRange, setBookedRange] = useState<{ from: Date; to: Date } | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [monthsToShow, setMonthsToShow] = useState(2);
    const calendarRef = useRef<HTMLDivElement>(null);

    // Ref for the calendar container

    // Custom locale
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

    const today = startOfDay(new Date());

    // Responsive adjustment based on screen size
    useEffect(() => {
        function handleResize() {
            setMonthsToShow(window.innerWidth < 768 ? 1 : 2);
        }

        // Set initial value
        handleResize();

        // Add event listener
        window.addEventListener("resize", handleResize);

        // Clean up
        return () => window.removeEventListener("resize", handleResize);
    }, []);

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

    useEffect(() => {
        onChange(pickupDate, dropoffDate, pickupTime, dropoffTime);
    }, [pickupDate, dropoffDate, pickupTime, dropoffTime, onChange]);

    // Function to check if pickup time is before dropoff time
    const isPickupBeforeDropoff = (pTime: string, dTime: string): boolean => {
        return pTime < dTime;
    };

    // Handle pickup time change
    const handlePickupTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newPickupTime = e.target.value;
        setPickupTime(newPickupTime);

        // If same day booking, validate times
        if (pickupDate && dropoffDate && isEqual(pickupDate, dropoffDate)) {
            if (!isPickupBeforeDropoff(newPickupTime, dropoffTime)) {
                setErrorMessage("For same-day bookings, pickup time must be before dropoff time");
                setDropoffDate(undefined);
                setBookedRange(null);
            } else {
                setErrorMessage(null);
            }
        }
    };

    // Handle dropoff time change
    const handleDropoffTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newDropoffTime = e.target.value;
        setDropoffTime(newDropoffTime);

        // If same day booking, validate times
        if (pickupDate && dropoffDate && isEqual(pickupDate, dropoffDate)) {
            if (!isPickupBeforeDropoff(pickupTime, newDropoffTime)) {
                // setErrorMessage("For same-day bookings, pickup time must be before dropoff time");
                setDropoffDate(undefined);
                setBookedRange(null);
            } else {
                // setErrorMessage(null);
            }
        }
    };

    const handleDateClick = (date: Date) => {
        if (isBefore(date, today)) return;

        if (!pickupDate || (pickupDate && dropoffDate)) {
            setPickupDate(date);
            setDropoffDate(undefined);
            setBookedRange(null);
            // setErrorMessage(null);
        } else {
            // Different day selection
            if (isAfter(date, pickupDate)) {
                setDropoffDate(date);
                setBookedRange({ from: pickupDate, to: date });
                // setErrorMessage(null);
            }
            // Same day selection
            else if (isEqual(date, pickupDate)) {
                // Check if pickup time is before dropoff time for same-day booking
                if (isPickupBeforeDropoff(pickupTime, dropoffTime)) {
                    setDropoffDate(date);
                    setBookedRange({ from: pickupDate, to: date });
                    // setErrorMessage(null);
                } else {
                    // setErrorMessage("For same-day bookings, pickup time must be before dropoff time");
                }
            }
            // Selected date is before pickup date
            else {
                setPickupDate(date);
                setDropoffDate(undefined);
                setBookedRange(null);
                // setErrorMessage(null);
            }
        }
    };

    useEffect(() => {
        onChange(pickupDate, dropoffDate, pickupTime, dropoffTime);
    }, [pickupDate, dropoffDate, onChange, dropoffTime, pickupTime]);

    // Only disable the booked range
    const disabledDays = bookedRange
        ? [{ from: bookedRange.from, to: bookedRange.to }]
        : [];

    // Custom modifier for styling past dates
    const modifiers = {
        past: (date: Date) => isBefore(date, today),
        selected: { from: pickupDate, to: dropoffDate },
    };

    const modifiersClassNames = {
        past: "text-gray-300 cursor-not-allowed",
        selected: "bg-black text-white rounded-full",
    };

    return (
        <div
            ref={calendarRef}
            className=" rounded-lg  p-4 max-w-full overflow-auto max-h-[90vh]"
        >
            {/* Close button for mobile */}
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

            <div className="calendar-container mb-4">
                <DayPicker
                    mode="single"
                    selected={pickupDate}
                    onDayClick={handleDateClick}
                    disabled={disabledDays}
                    numberOfMonths={monthsToShow}
                    pagedNavigation
                    fromYear={2023}
                    toYear={2030}
                    modifiers={modifiers}
                    modifiersClassNames={modifiersClassNames}
                    locale={customLocale}
                    weekStartsOn={1}
                    defaultMonth={today}
                    showOutsideDays={true}
                    className="responsive-calendar"
                />
            </div>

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
                <p className="mt-4 text-red-600 font-medium">
                    {errorMessage}
                </p>
            )}

            {/* {bookedRange && !errorMessage && (
        <p className="mt-4 text-green-600 font-semibold booking-summary">
          {isEqual(bookedRange.from, bookedRange.to)
            ? `Booked for ${bookedRange.from.toDateString()} (1 day)`
            : `Booked from ${bookedRange.from.toDateString()} to ${bookedRange.to.toDateString()}`}
        </p>
      )} */}

            {/* Confirm button
      <div className="mt-6 flex justify-end">
        <button
          onClick={onClose}
          className="bg-black text-white py-2 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors"
        >
          Confirm
        </button>
      </div> */}

            {/* Add custom CSS for responsive calendar */}
            {/* <style jsx>{`
        .responsive-calendar {
          margin: 0 auto;
          max-width: 100%;
        }

        @media (max-width: 768px) {
          .responsive-calendar .rdp-months {
            justify-content: center;
          }

          .responsive-calendar .rdp-month {
            margin: 0;
          }
        }
      `}</style> */}
        </div>
    );
};

export default DateRangePicker;