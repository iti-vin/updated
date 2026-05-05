import { Radio } from "@mantine/core";
import React from "react";

interface PolicyCardProps {
  title: string;
  active: boolean;
  isDisabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export default function PolicyCard({
  title,
  active,
  isDisabled = false,
  onClick,
  children,
  className = "",
}: PolicyCardProps) {
  const handleClick = () => {
    if (!isDisabled && onClick) onClick();
  };

  return (
    <div
      className={`
        border rounded-xl p-4 w-full cursor-pointer transition-colors duration-200 
        ${active && !isDisabled ? "border-sky-500" : ""}
        ${isDisabled ? "bg-gray-100 border-[3px] border-gray-300 cursor-not-allowed" : ""}
        ${!active && !isDisabled ? "border-gray-300" : ""}
        ${className}
      `}
      onClick={handleClick}>
      <div className="flex justify-between items-center">
        <div className="font-medium text-gray-800">{title}</div>
        <Radio checked={active} disabled={isDisabled} />
      </div>

      <div className="mt-3">{children}</div>
    </div>
  );
}
