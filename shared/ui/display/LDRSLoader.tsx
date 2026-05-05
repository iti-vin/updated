import { LoadingOverlay, Text } from "@mantine/core";
import { LineSpinner } from "ldrs/react";
import "ldrs/react/LineSpinner.css";

interface LoadingI {
  visible: boolean;
  message?: string;
}

export default function Loader({ visible, message }: LoadingI) {
  return (
    <LoadingOverlay
      visible={visible}
      overlayProps={{ radius: "sm", blur: 2 }}
      loaderProps={{
        children: (
          <div className="flex flex-col items-center">
            <div className="flex justify-center p-4 animate-spin [animation-duration:2s]">
              <LineSpinner size="100" stroke="7" speed="0.5" color="#559cda" />
            </div>
            <Text>{message}</Text>
          </div>
        ),
      }}
    />
  );
}
