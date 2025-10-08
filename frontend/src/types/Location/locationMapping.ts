export interface LocationData {
    _id: string;
    locationName: string;
    locationAddress: string;
    locationMapQuery: string;
}
import { backedURL } from "../../main";

export const fetchLocationMappings = async (): Promise<{
    locationNameToId: Record<string, string>;
    locationIdToName: Record<string, string>;
    dropdownOptions: { value: string; label: string }[];
}> => {
    const res = await fetch(
        `${backedURL}/home/locations`
    );

    const data = await res.json();
    const locations: LocationData[] = data.content;

    const locationNameToId: Record<string, string> = {};
    const locationIdToName: Record<string, string> = {};
    const dropdownOptions: { value: string; label: string }[] = [];

    for (const loc of locations) {
        locationNameToId[loc.locationName] = loc._id;
        locationIdToName[loc._id] = loc.locationName;
        dropdownOptions.push({ value: loc.locationName, label: loc.locationName });
    }

    return { locationNameToId, locationIdToName, dropdownOptions };
};