import { cva, VariantProps } from "class-variance-authority";
import { forwardRef } from "react";
import { cn } from "../lib/utils/style";

const buttonVariants = cva(
    "transition-colors cursor-pointer disabled:pointer-events-none disabled:opacity-50 w-full",
    {
        variants: {
            variant: {
                "primary-s":
                    "bg-red-primary px-3 py-1 rounded-[30px] text-white font-medium text-sm hover:bg-[#851010] disabled:bg-gray-light disabled:text-[#A29E9E]",
                "primary-m":
                    "bg-red-primary text-white text-base font-medium rounded-full px-4 py-2 gap-2 hover:bg-[#851010] disabled:bg-gray-light disabled:text-[#A29E9E]",
                "secondary-s":
                    "bg-transparent px-3 py-2 gap-2 text-black font-medium text-sm border border-black rounded-[30px] hover:bg-black hover:text-white hover:border-none disabled:text-[#A29E9E] disabled:hover:bg-transparent disabled:hover:text-[#A29E9E] disabled:border disabled:border-gray-light",
                "secondary-m":
                    "bg-transparent px-3 py-1 gap-2 text-black font-medium text-lg border border-black rounded-[30px] hover:bg-black hover:text-white hover:border-none disabled:text-[#A29E9E] disabled:hover:bg-transparent disabled:hover:text-[#A29E9E] disabled:border disabled:border-gray-light",
                "tertiary-m":
                    "bg-transparent text-black font-medium text-lg hover:bg-black hover:text-white hover:px-4 hover:py-2 hover:rounded-[30px] disabled:text-[#A29E9E] disabled:hover:bg-transparent disabled:hover:text-[#A29E9E]",
                "link":
                    "bg-transparent text-black border-b-2 border-b-black hover:border-b-2 hover:border-b-red-primary hover:text-red-primary disabled:text-[#A29E9E] disbled:hover:border-b-2 disabled:hover:border-b-[#A29E9E] disabled:hover:text-[#A29E9E] w-fit",
            },
        },
        defaultVariants: {
            variant: "primary-m",
        }
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, ...props }, ref) => {
        const Comp = "button";
        return (
            <Comp
                className={cn(buttonVariants({ variant, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);

Button.displayName = "Button";

export { Button };