import React from "react";
import { Button } from "@/components/ui/button";

interface TestProps {
  title1?: string;
  title2?: string;
  buttonText?: string;
  onButtonClick?: () => void;
}

const Test: React.FC<TestProps> = ({
  title1 = "edit text",
  title2 = "edit text",
  buttonText = "Explore Stays",
  onButtonClick,
}) => {
  return (
    <div>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px]  text-black">
        {title1}
      </h1>
      <h1 className="text-4xl font-extrabold tracking-tight h-[40px]  text-black">
        {title2}
      </h1>
      <Button
        className={
          "bg-gradient-to-r from-[#FF385C] to-[#E00B41] hover:from-[#E00B41] hover:to-[#C9004A] text-white rounded-full px-8 py-3 font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
        }
        onClick={onButtonClick}
      >
        {buttonText}
      </Button>
    </div>
  );
};

export default Test;
