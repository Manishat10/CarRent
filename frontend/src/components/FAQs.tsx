import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MainpgData from "../assets/JSON/MainPg.json";

interface FAQ {
    question: string;
    answer: string;
}

const FAQComponent: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleAnswer = (index: number): void => {
        setActiveIndex(index === activeIndex ? null : index);
    };

    // Filter unique questions
    const uniqueFAQs = Array.from(
        new Map((MainpgData.FAQs as FAQ[]).map(faq => [faq.question, faq])).values()
    );

    // Sort by longest answer and pick top 5
    const topFAQs = uniqueFAQs
        .sort((a, b) => b.answer.length - a.answer.length)
        .slice(0, 5);

    return (
        <div className="w-full  flex flex-col md:flex-row justify-between gap-8">

            {/* Left Side - FAQ Title */}
            <div className="md:w-[35%] flex-shrink-0">
                <h2 className="text-[20px] font-medium uppercase text-[#666666]">(FAQ)</h2>
            </div>

            {/* Right Side - FAQ List */}
            <div className="md:w-[65%] w-full">
                {topFAQs.map((faq, index) => (
                    <div
                        key={index}
                        className="border-b border-[#DCDCDD] py-4 transition-all duration-300 ease-in-out"
                    >
                        <div
                            className="flex justify-between items-center cursor-pointer"
                            onClick={() => toggleAnswer(index)}
                        >
                            <h3 className="text-xl font-medium text-black">{faq.question}</h3>
                            <div className="text-2xl text-black">
                                {activeIndex === index ? <X size={24} /> : <Plus size={24} />}
                            </div>
                        </div>

                        <AnimatePresence>
                            {activeIndex === index && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="overflow-hidden pt-2"
                                >
                                    <p className="text-base text-[#666666]">{faq.answer}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default FAQComponent;
