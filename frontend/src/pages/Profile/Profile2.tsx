// import * as React from 'react';
// import Tabs from '@mui/material/Tabs';
// import Tab from '@mui/material/Tab';
// import Typography from '@mui/material/Typography';
// import Box from '@mui/material/Box';
// import ProfileInformation from './ProfileMenuInformation/ProfileInformation';
// import PasswordInformation from './ProfileMenuInformation/PasswordInformation';

// interface TabPanelProps {
//   children?: React.ReactNode;
//   index: number;
//   value: number;
// }

// function TabPanel(props: TabPanelProps) {
//   const { children, value, index, ...other } = props;

//   return (
//     <div
//       role="tabpanel"
//       hidden={value !== index}
//       id={`vertical-tabpanel-${index}`}
//       aria-labelledby={`vertical-tab-${index}`}
//       {...other}
//     >
//       {value === index && (
//         <Box sx={{ p: 2 }}>
//           <Typography>{children}</Typography>
//         </Box>
//       )}
//     </div>
//   );
// }

// function a11yProps(index: number) {
//   return {
//     id: `vertical-tab-${index}`,
//     'aria-controls': `vertical-tabpanel-${index}`,
//   };
// }

// export default function VerticalTabs() {
//   const [value, setValue] = React.useState(0);

//   const tabHeadings = [
//     'Reviews',
//     'Personal Info',
//     'Documents',
//     'Change Password'
//   ];

//   const handleChange = (event: React.SyntheticEvent, newValue: number) => {
//     setValue(newValue);
//   };

//   return (
//     <Box sx={{
//       display: 'flex',
//       flexDirection: 'column',
//       height: 600,
//       width: '100%',
//       bgcolor: '#FFFBF3'
//     }}>
//       {/* Main content area with heading aligned above TabPanel */}
//       <Box sx={{
//         display: 'flex',
//         flexDirection: 'column',
//         flexGrow: 1
//       }}>
//         {/* Heading positioned above TabPanel content */}
//         <Box sx={{
//           pl: '230px', // Matches tabs width (200px) + padding
//           pb: 1
//         }}>
//           <Typography
//             variant="h5"
//             component="h2"
//             sx={{
//               fontWeight: 'bold',
//             }}
//           >
//             {tabHeadings[value]}
//           </Typography>
//         </Box>

//         {/* Tabs + content container */}
//         <Box sx={{
//           display: 'flex',
//           flexGrow: 1,
//           overflow: 'hidden'
//         }}>
//           <Tabs
//             orientation="vertical"
//             variant="scrollable"
//             value={value}
//             onChange={handleChange}
//             aria-label="Vertical tabs example"
//             sx={{
//               minWidth: 200,
//               '& .MuiTab-root': {
//                 alignItems: 'flex-start',
//                 textTransform: 'none',
//                 // fontSize: '1rem',
//                 fontWeight: 'normal',
//                 fontFamily: 'inherit',
//                 color: 'inherit',
//                 backgroundColor: 'transparent !important',
//                 '&.Mui-selected': {
//                   color: '#CC1D1D',
//                 },
//               },
//               '& .MuiTouchRipple-root': {
//                 display: 'none'
//               },
//               '& .MuiTabs-indicator': {
//                 display: 'none'
//               }
//             }}
//           >
//             <Tab label="Reviews" {...a11yProps(0)} />
//             <Tab label="Personal Info" {...a11yProps(1)} />
//             <Tab label="Documents" {...a11yProps(2)} />
//             <Tab label="Change password" {...a11yProps(3)} />
//           </Tabs>

//           <Box sx={{
//             flex: 1,
//             overflow: 'auto',
//             pl: 2 // Additional padding for content
//           }}>
//             <TabPanel value={value} index={0}>
//               Item1
//             </TabPanel>
//             <TabPanel value={value} index={1}>
//               <ProfileInformation/>
//             </TabPanel>
//             <TabPanel value={value} index={2}>
//               Item2
//             </TabPanel>
//             <TabPanel value={value} index={3}>
//               <PasswordInformation/>
//             </TabPanel>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// }

import React, { useState } from "react";
import ProfileInformation from "./ProfileMenuInformation/ProfileInformation";
import PasswordInformation from "./ProfileMenuInformation/PasswordInformation";

interface TabPanelProps {
  children: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`tabpanel-${index}`}
            aria-labelledby={`tab-${index}`}
            style={{
                height: "100%",
                width: "100%",
                display: value === index ? "block" : "none"
            }}
        >
            {children}
        </div>
    );
};

interface TabData {
  label: string;
  content: React.ReactNode;
}

const CustomTabs = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs: TabData[] = [
        { label: "Reviews", content: <div>Reviews content goes here</div> },
        { label: "Personal Info", content: <ProfileInformation /> },
        { label: "Documents", content: <div>Documents content goes here</div> },
        { label: "Change Password", content: <PasswordInformation /> }
    ];

    return (
        <div style={{
            display: "grid",
            gridTemplateRows: "auto 1fr",
            height: "600px",
            width: "100%",
            backgroundColor: "#FFFBF3"
        }}>
            {/* Header */}
            <div style={{
                gridRow: 1,
                padding: "16px 16px 8px 208px" // 200px tabs + 24px padding
            }}>
                <h2 style={{
                    fontWeight: "bold",
                    fontSize: "1.25rem",
                    margin: 0,
                    color: "#333"
                }}>
                    {tabs[activeTab].label}
                </h2>
            </div>

            {/* Grid container for tabs and content */}
            <div style={{
                gridRow: 2,
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                height: "100%",
                overflow: "hidden"
            }}>
                {/* Tab buttons */}
                <div style={{
                    gridColumn: 1,
                    display: "flex",
                    flexDirection: "column",
                    padding: "0px",
                    gap: "4px"
                }}>
                    {tabs.map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTab(index)}
                            style={{
                                textAlign: "left",
                                padding: "8px 15px",
                                border: "none",
                                background: "transparent",
                                cursor: "pointer",
                                fontSize: "1rem",
                                fontFamily: "inherit",
                                color: activeTab === index ? "#CC1D1D" : "inherit",
                                borderRadius: "4px",
                                transition: "all 0.2s ease",
                                fontWeight: activeTab === index ? "500" : "normal"
                            }}
                            onMouseEnter={(e) => {
                                if (activeTab !== index) {
                                    e.currentTarget.style.color = "#CC1D1D";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (activeTab !== index) {
                                    e.currentTarget.style.color = "inherit";
                                }
                            }}
                            aria-selected={activeTab === index}
                            aria-controls={`tabpanel-${index}`}
                            id={`tab-${index}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Tab content area */}
                <div style={{
                    gridColumn: 2,
                    overflowY: "auto",
                    height: "100%",
                    padding: "auto"
                }}>
                    {tabs.map((tab, index) => (
                        <TabPanel key={index} value={activeTab} index={index}>
                            <div style={{ padding: "8px" }}>
                                {tab.content}
                            </div>
                        </TabPanel>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CustomTabs;