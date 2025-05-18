import { useState } from "react";
import ReportButton from "./ReportButton";
import ReportTypeDropdown from "./ReportTypeDropdown";
import LocationDropdown from "./LocationDropdown";
import PeriodDropdown from "./PeriodDropdown";
import FilteredReportTable from "./FilteredReportTable";
import DownloadDropdown from "./DownloadDropdown";
import Alert from "../hooks/Alertfile";

const AdminDash = () => {
    const [showReport, setShowReport] = useState(false);
    const [reportType, setReportType] = useState<"Sales Report" | "Staff Performance" | "">("");
    const [location, setLocation] = useState("Location");
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [exportData, setExportData] = useState<any[]>([]);
    const [alert, setAlert] = useState<{
        type: "success" | "error";
        message: string;
        sub?: string;
    } | null>(null);

    const handleExport = (data: any[]) => {
        setExportData(data);
    };

    const handleCreateReport = () => {
        const isReportTypeValid = reportType === "Sales Report" || reportType === "Staff Performance";
        const isLocationValid = location !== "Location";
        const isStartDateValid = startDate !== null;
        const isEndDateValid = endDate !== null;

        if (!isReportTypeValid || !isLocationValid || !isStartDateValid || !isEndDateValid) {
            setAlert({
                type: "error",
                message: "Missing Fields",
                sub: "Please select Report Type, Location, and Period before generating the report.",
            });
            return;
        }

        setShowReport(true);
    };

    return (
        <>
            {alert && (
                <div className="fixed top-5 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md">
                    <Alert
                        type={alert.type}
                        message={alert.message}
                        subMessage={alert.sub}
                        onClose={() => setAlert(null)}
                    />
                </div>
            )}

            <div className="p-3 w-full">
                <div className="text-4xl font-semibold">Dashboard</div>
            </div>

            <div className="px-2 sm:px-4 mb-4 w-full">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end items-center gap-4">
                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-3 items-center sm:items-end w-full sm:w-auto">
                        <ReportTypeDropdown onSelect={setReportType} />
                        <LocationDropdown onChange={setLocation} />
                        <PeriodDropdown
                            onPeriodChange={({ start, end }) => {
                                setStartDate(start);
                                setEndDate(end);
                            }}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        {showReport && exportData.length > 0 && <DownloadDropdown />}
                        <ReportButton
                            className="px-4 py-2 text-sm whitespace-nowrap"
                            onClick={handleCreateReport}
                        >
                            Create Report
                        </ReportButton>
                    </div>
                </div>
            </div>

            {showReport && (reportType === "Sales Report" || reportType === "Staff Performance") && (
                <div className="px-2 sm:px-4 overflow-x-auto">
                    <FilteredReportTable
                        reportType={reportType}
                        location={location}
                        startDate={startDate}
                        endDate={endDate}
                        onExport={handleExport}
                    />
                </div>
            )}
        </>
    );
};

export default AdminDash;


