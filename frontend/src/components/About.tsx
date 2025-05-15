import MainpgData from "../assets/JSON/MainPg.json";

const AboutUs = () => {
    return (
        <div className="w-full flex flex-col md:flex-row md:items-start md:h-auto gap-8">

            <div className="md:w-[35%] w-full">
                <p className="text-[#666666] uppercase  text-[1.5rem] leading-[5rem]">
                    About Us
                </p>
            </div>

            <div className="md:w-[65%] w-full flex flex-col gap-8">

                <div className="flex flex-col md:flex-row justify-between gap-8">
                    {/* Years Block */}
                    <div className="flex-1">
                        <p className="text-[35px] md:text-[1.5rem] font-medium mb-2">{MainpgData.AboutUs.years.title}</p>
                        <p className="text-[70px] font-medium leading-[4.5rem]">{MainpgData.AboutUs.years.number}</p>
                        <p className="text-[16px] font-normal leading-[1.75rem] mt-2">
                            {MainpgData.AboutUs.years.description}
                        </p>
                    </div>

                    {/* Locations Block */}
                    <div className="flex-1">
                        <p className="text-[35px] md:text-[1.5rem] font-medium mb-2">{MainpgData.AboutUs.locations.title}</p>
                        <p className="text-[70px] font-medium leading-[4.5rem]">{MainpgData.AboutUs.locations.number}</p>
                        <p className="text-[16px] font-normal leading-[1.75rem] mt-2">
                            {MainpgData.AboutUs.locations.description}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between gap-8">
                    {/* Car Brands Block */}
                    <div className="flex-1">
                        <p className="text-[35px] md:text-[1.5rem] font-medium mb-2">{MainpgData.AboutUs.carBrands.title}</p>
                        <p className="text-[70px] font-medium leading-[4.5rem]">{MainpgData.AboutUs.carBrands.number}</p>
                        <p className="text-[16px] font-normal leading-[1.75rem] mt-2">
                            {MainpgData.AboutUs.carBrands.description}
                        </p>
                    </div>

                    {/* Cars Block */}
                    <div className="flex-1">
                        <p className="text-[35px] md:text-[1.5rem] font-medium mb-2">{MainpgData.AboutUs.cars.title}</p>
                        <p className="text-[70px] font-medium leading-[4.5rem]">{MainpgData.AboutUs.cars.number}</p>
                        <p className="text-[16px] font-normal leading-[1.75rem] mt-2">
                            {MainpgData.AboutUs.cars.description}
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AboutUs;
