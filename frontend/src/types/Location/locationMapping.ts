// src/utils/locationMapping.ts - Simplified version

// Map display names directly to database IDs
export const locationNameToId: Record<string, string> = {
    "New York": "6819e5ca72ee8eadbc8c04da",
    "Los Angeles": "6819e5ca72ee8eadbc8c04d9",
    // Add other locations as needed
};

export const locationIdToName: Record<string, string> = {
    "6819e5ca72ee8eadbc8c04da": "New York",
    "6819e5ca72ee8eadbc8c04d9": "Los Angeles",
    // Add other locations as needed
};

/**
   * Returns location options formatted for dropdown components
   * @returns Array of location options with value and label properties
   */
export const getLocationOptions = () => [
    { value: "New York", label: "New York" },
    { value: "Los Angeles", label: "Los Angeles" }
];
