import { TimerInSeconds } from "@shared/assets/enums/Timer";
import { useEffect } from "react";

export const useSetTimer = (func: () => void, trigger: boolean, delay?: number | null) => {
  useEffect(() => {
    if (trigger) {
      const timer = setTimeout(
        () => {
          func();
        },
        delay ? delay : TimerInSeconds.Default
      );
      return () => clearTimeout(timer);
    }
  }, [trigger]);
};
