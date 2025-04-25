

// function Booking_Status() {
//     return (
//         <div>
//             <h1>My bookings</h1>
//             <div className=""></div>
//         </div>
//     )
// }

// export default Booking_Status
import * as React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        "aria-controls": `simple-tabpanel-${index}`,
    };
}

export default function Booking_Status() {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
        console.log(event);
    };

    return (
        <div className="">
            <h1>My booking</h1>
            <div className=" tab-components">
                <Box sx={{ width: "100%" }}>
                    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                            <Tab label="All booking" {...a11yProps(0)} />
                            <Tab label="Reserved" {...a11yProps(1)} />
                            <Tab label="Service started" {...a11yProps(2)} />
                            <Tab label="Service provided" {...a11yProps(3)} />
                            <Tab label="Booking finished" {...a11yProps(4)} />
                            <Tab label="Cancelled" {...a11yProps(7)} />
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={value} index={0}>
                        Item One
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={1}>
                        Item Two
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={2}>
                        Item Three
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={3}>
                        Item One
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={4}>
                        Item Two
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={5}>
                        Item Three
                    </CustomTabPanel>
                </Box>
            </div>
        </div>
    );
}
