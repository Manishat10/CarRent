import React, { useState, useEffect, useTransition } from "react";
import { backedURL } from "../main";
interface AboutItem {
    title: string;
    numericValue: string;
    description: string;
}

const AboutUs: React.FC = () => {
    const [aboutData, setAboutData] = useState<AboutItem[]>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        startTransition(() => {
            fetch(`${backedURL}/home/about-us`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.content) {
                        setAboutData(data.content);
                    } else {
                        console.log("Data structure not as expected:", data);
                    }
                })
                .catch((err) => {
                    console.error("Failed to fetch about data:", err);
                });
        });
    }, [aboutData]);

    return (
        <div className="w-full flex flex-col md:flex-row md:items-start md:h-auto gap-8 mt-8 md:mt-16">
            <div className="w-full md:w-[35%] px-4 md:px-0">
                <p className="text-[#666666] uppercase text-[1.5rem] md:text-[1.5rem] leading-[3rem] md:leading-[5rem]">
                    About Us
                </p>
            </div>

            <div className="w-full md:w-[65%] flex flex-col gap-8 px-4 md:px-0">
                {isPending ? (
                    <div className="flex justify-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {aboutData &&
                            Object.values(aboutData as unknown as Record<string, AboutItem>).map(
                                (item, index) => (
                                    <div
                                        key={index}
                                        className="flex-1 min-w-[8rem] md:min-w-[10rem] flex flex-col gap-2 md:gap-0"
                                    >
                                        <div>
                                            <p className="text-[1.5rem] md:text-[2.188rem] font-medium mb-1 md:mb-2">
                                                {item.title}
                                            </p>
                                            <p className="text-[2.8rem] md:text-[4.375rem] font-medium leading-[2.5rem] md:leading-[4.5rem]">
                                                {item.numericValue}
                                            </p>
                                        </div>
                                        <p className="break-words text-[0.875rem] md:text-[1rem] font-normal leading-[1.25rem] md:leading-[1.75rem] md:mt-2">
                                            {item.description}
                                        </p>
                                    </div>
                                )
                            )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AboutUs;