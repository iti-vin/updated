import { Image, LoadingOverlay, Text } from "@mantine/core";
import icon from "@public/images/new_logoicon.png";
import { useEffect, useState } from "react";

interface LoadingI {
  visible: boolean;
}

export default function Loading({ visible }: LoadingI) {
  const [showWaiting, setShowWaiting] = useState(false);
  const [dots, setDots] = useState(".");

  // Handle 5-second timer
  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;

    if (visible) {
      timer = setTimeout(() => {
        setShowWaiting(true);
      }, 5000);
    } else {
      setShowWaiting(false); // reset
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [visible]);

  // Animate dots only when waiting text is visible
  useEffect(() => {
    if (!showWaiting) return;

    const interval = setInterval(() => {
      setDots((prev) => {
        if (prev === ".....") return ".";
        if (prev === "....") return ".....";
        if (prev === "...") return "....";
        if (prev === "..") return "...";
        return "..";
      });
    }, 500);

    return () => clearInterval(interval);
  }, [showWaiting]);

  return (
    <LoadingOverlay
      visible={visible}
      overlayProps={{ radius: "sm", blur: 2 }}
      loaderProps={{
        children: (
          <div className="flex flex-col items-center">
            <div className="flex justify-center p-4 animate-spin [animation-duration:2s]">
              <Image src={icon} alt="Waiting..." className="w-[100px] h-[100px]" />
            </div>
            <Text>{showWaiting ? `Please Wait ${dots}` : null}</Text>
          </div>
        ),
      }}
    />
  );
}
