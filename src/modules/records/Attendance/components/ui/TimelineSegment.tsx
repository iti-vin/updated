import { Tooltip } from "@mantine/core";
import { Ref } from "react";

interface TimelineSegmentProps {
  left: string;
  width: string;
  backgroundColor: string;
  color: string;
  zIndex: number;
  label: string;
  tooltipContent: string;
  minWidthForLabel?: number;
  isLeftEdge?: boolean;
  isRightEdge?: boolean;
  segmentRef?: Ref<HTMLDivElement>;
}

export default function TimelineSegment({
  left,
  width,
  backgroundColor,
  color,
  zIndex,
  label,
  tooltipContent,
  minWidthForLabel = 60,
  isLeftEdge = false,
  isRightEdge = false,
  segmentRef,
}: TimelineSegmentProps) {
  const actualWidth = parseFloat(width);
  const showLabel = actualWidth >= minWidthForLabel;
  const roundedClasses = [isLeftEdge && "rounded-l-md", isRightEdge && "rounded-r-md"].filter(Boolean).join(" ");
  return (
    <Tooltip label={tooltipContent} position="top" withArrow color="dark">
      <div
        ref={segmentRef}
        className={`h-3/4 absolute bottom-2 p-1 cursor-default ${roundedClasses}`}
        style={{ left, width, backgroundColor, zIndex }}>
        {showLabel && (
          <div className="h-full flex items-center justify-center">
            <span className="text-xs truncate px-1" style={{ color }}>
              {label}
            </span>
          </div>
        )}
      </div>
    </Tooltip>
  );
}
