// src/utils/locationMapping.ts - Simplified version

// Map display names directly to database IDs
export const locationNameToId: Record<string, string> = {
    "New York": "6819dc5472ee8eadbc8c04cf",  // Maps to Toyota Corolla's location
    "Los Angeles": "6819dc5472ee8eadbc8c04d0"  // Maps to Honda Civic's location
};

// Map database IDs to display names
export const locationIdToName: Record<string, string> = {
    "6819dc5472ee8eadbc8c04cf": "New York",
    "6819dc5472ee8eadbc8c04d0": "Los Angeles"
};

/**
   * Returns location options formatted for dropdown components
   * @returns Array of location options with value and label properties
   */
export const getLocationOptions = () => [
    { value: "New York", label: "New York" },
    { value: "Los Angeles", label: "Los Angeles" }
];