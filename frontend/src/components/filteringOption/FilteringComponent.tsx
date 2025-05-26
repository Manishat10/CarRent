import React, { useEffect, useState } from "react";
import DualHandleSlider from "./DualHandleSlider";
import DateRangePicker from "./DateRangePicker";
import DropdownComponent from "./DropdownComponent";
import { useNavigate } from "react-router";
import { fetchLocationMappings } from "../../types/Location/locationMapping";

type Filters = {
    pickupLocation: string;
    dropoffLocation: string;
    pickupDate: Date | undefined;
    dropoffDate: Date | undefined;
    category: string;
    gearbox: string;
    engine: string;
    priceRange: [number, number];
};

export type FilterRequest = {
    pickupLocationId?: string;
    dropOffLocationId?: string;
    pickupDateTime?: Date | undefined;
    dropOffDateTime?: Date | undefined;
    category?: string;
    gearBoxType?: string;
    fuelType?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    size?: number;
};

const categoryMapping: Record<string, string> = {
    "Select category": "SELECT_CATEGORY",
    "Passenger car": "ECONOMY",
    "Luxury": "PREMIUM",
    "Van": "MINIVAN",
    "Crossover": "CROSSOVER",
    "Comfort": "COMFORT",
    "Electric": "ELECTRIC",
    "Business": "BUSINESS",
};

const reverseCategoryMapping: Record<string, string> = {
    "SELECT_CATEGORY": "Select category",
    "COMFORT": "Comfort",
    "ELECTRIC": "Electric",
    "BUSINESS": "Business",
    "PREMIUM": "Luxury",
    "MINIVAN": "Van",
    "ECONOMY": "Passenger car",
    "CROSSOVER": "Crossover",
};

const gearboxMapping: Record<string, string> = {
    "Automatic": "AUTOMATIC",
    "Manual": "MANUAL",
};

const reverseGearboxMapping: Record<string, string> = {
    "AUTOMATIC": "Automatic",
    "MANUAL": "Manual",
};

const engineMapping: Record<string, string> = {
    "Gasoline": "PETROL",
    "Diesel": "DIESEL",
    "Electric": "ELECTRIC",
    "Hybrid": "HYBRID",
};

const reverseEngineMapping: Record<string, string> = {
    "PETROL": "Gasoline",
    "DIESEL": "Diesel",
    "ELECTRIC": "Electric",
    "HYBRID": "Hybrid",
};

interface FilteringComponentProps {
    setFilterRequest: (value: FilterRequest) => void;
    initialFilters?: FilterRequest;
}

const FilteringComponent: React.FC<FilteringComponentProps> = ({
    setFilterRequest,
    initialFilters = {},
}) => {
    const today = new Date();
    const twoDaysLater = new Date();
    twoDaysLater.setDate(today.getDate() + 2);
    const navigate = useNavigate();
    const [locationNameToId, setLocationNameToId] = useState<Record<string, string>>({});
    const [locationIdToName, setLocationIdToName] = useState<Record<string, string>>({});
    const [locationOptions, setLocationOptions] = useState<{ value: string; label: string }[]>([]);

    useEffect(() => {
        const loadLocations = async () => {
            const { locationNameToId, locationIdToName, dropdownOptions } =
                await fetchLocationMappings();

            setLocationNameToId(locationNameToId);
            setLocationIdToName(locationIdToName);
            setLocationOptions(dropdownOptions);

            setFilters((prev) => ({
                ...prev,
                pickupLocation: initialFilters.pickupLocationId
                    ? locationIdToName[initialFilters.pickupLocationId] || ""
                    : "",
                dropoffLocation: initialFilters.dropOffLocationId
                    ? locationIdToName[initialFilters.dropOffLocationId] || ""
                    : "",
            }));
        };

        loadLocations();
    }, [initialFilters.pickupLocationId, initialFilters.dropOffLocationId]);

    const [filters, setFilters] = useState<Filters>({
        pickupLocation: initialFilters.pickupLocationId
            ? locationIdToName[initialFilters.pickupLocationId] || ""
            : "",
        dropoffLocation: initialFilters.dropOffLocationId
            ? locationIdToName[initialFilters.dropOffLocationId] || ""
            : "",
        pickupDate: initialFilters.pickupDateTime || today,
        dropoffDate: initialFilters.dropOffDateTime || twoDaysLater,
        category: initialFilters.category
            ? reverseCategoryMapping[initialFilters.category]
            : "Select category",
        gearbox: initialFilters.gearBoxType
            ? reverseGearboxMapping[initialFilters.gearBoxType]
            : "Select gearbox",
        engine: initialFilters.fuelType
            ? reverseEngineMapping[initialFilters.fuelType]
            : "Select engine",
        priceRange: [initialFilters.minPrice || 52, initialFilters.maxPrice || 400],
    });

    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    const handleDropdownChange = (
        e: React.ChangeEvent<HTMLSelectElement> | { target: { name: string; value: string } }
    ) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

    const handleSliderChange = (value: number[]) => {
        setFilters((prev) => ({ ...prev, priceRange: [value[0], value[1]] }));
    };

    const handleDateChange = (startDate: Date | undefined, endDate: Date | undefined) => {
        setFilters((prev) => ({
            ...prev,
            pickupDate: startDate,
            dropoffDate: endDate,
        }));
    };

    const clearFilters = () => {
        const defaultFilters = {
            pickupLocation: "",
            dropoffLocation: "",
            pickupDate: today,
            dropoffDate: twoDaysLater,
            category: "Select category",
            gearbox: "Select gearbox",
            engine: "Select engine",
            priceRange: [52, 400] as [number, number],
        };
        handleSliderChange([52, 400]);
        setFilters(defaultFilters);
        setFilterRequest({});
    };

    const formatDate = (date: Date | undefined): string => {
        if (!date) return "";
        return date.toLocaleDateString("en-US", { month: "long", day: "numeric" });
    };

    const categoryOptions = [
        { value: "Select category", label: "Select category" },
        { value: "Passenger car", label: "Passenger car" },
        { value: "Luxury", label: "Luxury" },
        { value: "Van", label: "Van" },
        { value: "Crossover", label: "Crossover" },
        { value: "Comfort", label: "Comfort" },
        { value: "Electric", label: "Electric" },
        { value: "Business", label: "Business" },
    ];

    const gearboxOptions = [
        { value: "Select gearbox", label: "Select gearbox" },
        { value: "Automatic", label: "Automatic" },
        { value: "Manual", label: "Manual" },
    ];

    const engineOptions = [
        { value: "Select engine", label: "Select engine" },
        { value: "Gasoline", label: "Gasoline" },
        { value: "Diesel", label: "Diesel" },
        { value: "Electric", label: "Electric" },
        { value: "Hybrid", label: "Hybrid" },
    ];

    function handleSubmit() {
        const request: FilterRequest = {};

        if (filters.pickupLocation) {
            request.pickupLocationId = locationNameToId[filters.pickupLocation];
        }
        if (filters.dropoffLocation) {
            request.dropOffLocationId = locationNameToId[filters.dropoffLocation];
        }

        if (filters.pickupDate) request.pickupDateTime = filters.pickupDate;
        if (filters.dropoffDate) request.dropOffDateTime = filters.dropoffDate;

        if (filters.category && filters.category !== "Select category")
            request.category = categoryMapping[filters.category] || filters.category;

        if (filters.gearbox && filters.gearbox !== "Select gearbox")
            request.gearBoxType = gearboxMapping[filters.gearbox] || filters.gearbox;

        if (filters.engine && filters.engine !== "Select engine")
            request.fuelType = engineMapping[filters.engine] || filters.engine;

        if (filters.priceRange[0]) request.minPrice = filters.priceRange[0];
        if (filters.priceRange[1]) request.maxPrice = filters.priceRange[1];

        request.page = 1;
        request.size = 8;
        setFilterRequest(request);
        navigate("/cars");
    }

    return (
        <div>
            <h1 className="text-4xl font-bold mb-6 pb-2 inline-block">
                Choose a car for rental
            </h1>
            <div className="border rounded-lg p-6">
                <div className="flex justify-end mb-4">
                    <button
                        onClick={clearFilters}
                        className="text-red-600 text-sm font-medium hover:underline"
                    >
                        Clear all filters
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <DropdownComponent
                        name="pickupLocation"
                        id="pickupLocation"
                        value={filters.pickupLocation}
                        onChange={handleDropdownChange}
                        options={locationOptions}
                        label="Pick-up location"
                        placeholder="Choose location"
                    />

                    <DropdownComponent
                        name="dropoffLocation"
                        id="dropoffLocation"
                        value={filters.dropoffLocation}
                        onChange={handleDropdownChange}
                        options={locationOptions}
                        label="Drop-off location"
                        placeholder="Choose location"
                    />

                    <div>
                        <label htmlFor="pickupDate" className="block text-sm text-gray-600 mb-1">Pick-up date</label>
                        <div
                            className="relative bg-[#FFFBF3] p-3 border border-gray-300 rounded-md w-full flex justify-between items-center cursor-pointer"
                            onClick={() => setIsDatePickerOpen(true)}
                        >
                            <span>{formatDate(filters.pickupDate)}</span>
                            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="dropoffDate" className="block text-sm text-gray-600 mb-1">Drop-off date</label>
                        <div
                            className="relative p-3 border border-gray-300 rounded-md w-full flex justify-between items-center cursor-pointer"
                            onClick={() => setIsDatePickerOpen(true)}
                        >
                            <span>{formatDate(filters.dropoffDate)}</span>
                            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-[0.298fr_0.298fr_0.298fr_0.391fr_0.311fr] gap-4 items-center mt-6">
                    <DropdownComponent
                        name="category"
                        id="category"
                        value={filters.category}
                        onChange={handleDropdownChange}
                        options={categoryOptions}
                        label="Car category"
                    />

                    <DropdownComponent
                        name="gearbox"
                        id="gearbox"
                        value={filters.gearbox}
                        onChange={handleDropdownChange}
                        options={gearboxOptions}
                        label="Gearbox"
                    />

                    <DropdownComponent
                        name="engine"
                        id="engine"
                        value={filters.engine}
                        onChange={handleDropdownChange}
                        options={engineOptions}
                        label="Type of engine"
                    />

                    <div className="flex flex-col items-center lg:col-start-4 lg:col-end-5 lg:row-start-1 lg:row-end-2 sm:col-start-1 sm:col-end-3 sm:row-start-2 sm:row-end-3 ">
                        <DualHandleSlider
                            label="Price per day"
                            sliderMin={20}
                            sliderMax={900}
                            currMinValue={filters.priceRange[0]}
                            currMaxValue={filters.priceRange[1]}
                            onchange={handleSliderChange}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            onClick={handleSubmit}
                            className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-8 rounded-full transition-colors"
                        >
                            Find a car
                        </button>
                    </div>
                </div>
            </div>

            {isDatePickerOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50">
                    <div className="bg-[#FFFBF3] p-6 rounded-lg shadow-xl max-w-3xl w-full animate-fade-in">
                        <DateRangePicker
                            startDate={filters.pickupDate}
                            endDate={filters.dropoffDate}
                            onChange={handleDateChange}
                            onClose={() => setIsDatePickerOpen(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default FilteringComponent;