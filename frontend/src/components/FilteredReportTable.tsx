import React, { useEffect } from "react";
import mockData from "./mockData.json";

type Props = {
  reportType: "Sales Report" | "Staff Performance";
  location: string;
  startDate: Date | null;
  endDate: Date | null;
  onExport?: (data: any[]) => void;
};

const FilteredReportTable: React.FC<Props> = ({
    reportType,
    location,
    startDate,
    endDate,
    onExport,
}) => {
    const carData = mockData.carRentalData || [];
    const agentData = mockData.supportPerformance || [];

    const isWithinRange = (start: string, end: string) => {
        const s = new Date(start);
        const e = new Date(end);
        const matchStart = !startDate || e >= startDate;
        const matchEnd = !endDate || s <= endDate;
        return matchStart && matchEnd;
    };

    const filteredCarData = carData.filter(
        (item) =>
            (location === "Location" || item.location === location) &&
      isWithinRange(item.periodStart, item.periodEnd)
    );

    const filteredAgentData = agentData.filter((item) =>
        isWithinRange(item.periodStart, item.periodEnd)
    );

    useEffect(() => {
        if (onExport) {
            if (reportType === "Sales Report") {
                onExport(filteredCarData);
            } else {
                onExport(filteredAgentData);
            }
        }
    }, [onExport, reportType, filteredCarData, filteredAgentData]);

    if (reportType === "Sales Report") {
        return (
            <div className="mt-4 px-1 sm:px-2 md:px-4 lg:px-6 max-w-full">
                <h2 className="text-xl font-semibold mb-2">Sales Statistics</h2>
                <div className="w-full overflow-x-auto">
                    <table className="min-w-[720px] w-full border-collapse border text-sm">
                        <thead className="bg-black text-white">
                            <tr>
                                <th className="border px-2 py-1">Report Period Start</th>
                                <th className="border px-2 py-1">Report Period End</th>
                                <th className="border px-2 py-1">Location</th>
                                <th className="border px-2 py-1">Car Model</th>
                                <th className="border px-2 py-1">Car ID</th>
                                <th className="border px-2 py-1">Days Rented</th>
                                <th className="border px-2 py-1">Reservations</th>
                                <th className="border px-2 py-1">Mileage Start</th>
                                <th className="border px-2 py-1">Mileage End</th>
                                <th className="border px-2 py-1">Total KM</th>
                                <th className="border px-2 py-1">Avg KM/Res</th>
                                <th className="border px-2 py-1">Δ Avg KM/Res (%)</th>
                                <th className="border px-2 py-1">Avg Feedback</th>
                                <th className="border px-2 py-1">Min Feedback</th>
                                <th className="border px-2 py-1">Δ Feedback (%)</th>
                                <th className="border px-2 py-1">Revenue (€)</th>
                                <th className="border px-2 py-1">Δ Revenue (%)</th>
                            </tr>
                        </thead>
                        <tbody className="bg-[#FFFBF3]">
                            {filteredCarData.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="border px-2 py-1">{item.periodStart}</td>
                                    <td className="border px-2 py-1">{item.periodEnd}</td>
                                    <td className="border px-2 py-1">{item.location}</td>
                                    <td className="border px-2 py-1">{item.carModel}</td>
                                    <td className="border px-2 py-1">{item.carID}</td>
                                    <td className="border px-2 py-1">{item.daysOfRent}</td>
                                    <td className="border px-2 py-1">{item.reservationsDuringPeriod}</td>
                                    <td className="border px-2 py-1">{item.mileageStart}</td>
                                    <td className="border px-2 py-1">{item.mileageEnd}</td>
                                    <td className="border px-2 py-1">{item.totalMileage}</td>
                                    <td className="border px-2 py-1">{item.averageMileagePerReservation}</td>
                                    <td className="border px-2 py-1">{item.deltaMileagePerReservation}%</td>
                                    <td className="border px-2 py-1">{item.averageFeedback}</td>
                                    <td className="border px-2 py-1">{item.minimumFeedback}</td>
                                    <td className="border px-2 py-1">{item.deltaFeedback}%</td>
                                    <td className="border px-2 py-1">{item.revenue}</td>
                                    <td className="border px-2 py-1">{item.deltaRevenue}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredCarData.length === 0 && (
                    <div className="text-gray-500 text-sm mt-2">No matching data found.</div>
                )}
            </div>
        );
    }

    if (reportType === "Staff Performance") {
        return (
            <div className="mt-4 px-1 sm:px-2 md:px-4 lg:px-6 max-w-full">
                <h2 className="text-xl font-semibold mb-2">Support Agent Performance</h2>
                <div className="w-full overflow-x-auto">
                    <table className="min-w-[720px] w-full border-collapse border text-sm">
                        <thead className="bg-black text-white">
                            <tr>
                                <th className="border px-2 py-1">CarRent Agency</th>
                                <th className="border px-2 py-1">Support Agent</th>
                                <th className="border px-2 py-1">Support Agent Email</th>
                                <th className="border px-2 py-1">Report Period Start</th>
                                <th className="border px-2 py-1">Report Period End</th>
                                <th className="border px-2 py-1">Bookings Processed</th>
                                <th className="border px-2 py-1">Δ Bookings (%)</th>
                                <th className="border px-2 py-1">Avg Feedback</th>
                                <th className="border px-2 py-1">Min Feedback</th>
                                <th className="border px-2 py-1">Δ Feedback (%)</th>
                                <th className="border px-2 py-1">Revenue (€)</th>
                                <th className="border px-2 py-1">Δ Revenue (%)</th>
                            </tr>
                        </thead>
                        <tbody className="bg-[#FFFBF3]">
                            {filteredAgentData.map((item, idx) => (
                                <tr key={idx}>
                                    <td className="border px-2 py-1">{item.agency}</td>
                                    <td className="border px-2 py-1">{item.agentName}</td>
                                    <td className="border px-2 py-1">{item.agentEmail}</td>
                                    <td className="border px-2 py-1">{item.periodStart}</td>
                                    <td className="border px-2 py-1">{item.periodEnd}</td>
                                    <td className="border px-2 py-1">{item.bookingsProcessed}</td>
                                    <td className="border px-2 py-1">{item.deltaBookingsProcessed}%</td>
                                    <td className="border px-2 py-1">{item.averageFeedback}</td>
                                    <td className="border px-2 py-1">{item.minimumFeedback}</td>
                                    <td className="border px-2 py-1">{item.deltaFeedback}%</td>
                                    <td className="border px-2 py-1">{item.revenue}</td>
                                    <td className="border px-2 py-1">{item.deltaRevenue}%</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredAgentData.length === 0 && (
                    <div className="text-gray-500 text-sm mt-2">No matching data found.</div>
                )}
            </div>
        );
    }

    return null;
};

export default FilteredReportTable;

