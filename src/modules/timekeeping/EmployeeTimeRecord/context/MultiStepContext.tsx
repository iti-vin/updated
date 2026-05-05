import { createContext, useContext, useState, ReactNode } from "react";
import { steps, StepName, StepKeyType } from "@/modules/timekeeping/EmployeeTimeRecord/constant";
import { useEmployeeTimeRecordStore } from "../store";

interface MultiStepContextProps {
  currentStep: StepKeyType;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: StepKeyType) => void;
  totalSteps: number;
  onHandleSubmitFilter: (filter?: any) => void;
  onHandleClearFilter: () => void;
}

const MultiStepContext = createContext<MultiStepContextProps | undefined>(undefined);

interface MultiStepProviderProps {
  children: ReactNode;
  totalSteps: number;
}

export function MultiStepProvider({ children, totalSteps }: MultiStepProviderProps) {
  const [currentStep, setCurrentStep] = useState<StepKeyType>(StepName.DOWNLOAD);
  const { page, setLoading, setPage, setStoredPage, setStoredFilters } = useEmployeeTimeRecordStore();

  const onHandleSubmitFilter = (filterParams: Record<string, any>) => {
    setLoading(true);
    setStoredFilters({ ...filterParams });
    if (page > 1) {
      setStoredPage({ Page: 1 });
      setPage(1);
    } else {
      setStoredPage({ Page: page });
      setPage(page);
    }
  };

  const onHandleClearFilter = () => {
    setStoredFilters({});
    setStoredPage({});
    setLoading(true);
  };

  const nextStep = () => {
    const index = steps.findIndex((step) => step.key === currentStep);
    if (index < totalSteps - 1) {
      setCurrentStep(steps[index + 1].key);
    }
  };

  const prevStep = () => {
    const index = steps.findIndex((step) => step.key === currentStep);
    if (index > 0) {
      setCurrentStep(steps[index - 1].key);
    }
  };

  const goToStep = (step: StepKeyType) => {
    if (steps.some((s) => s.key === step)) {
      setCurrentStep(step);
    }
  };

  return (
    <MultiStepContext.Provider
      value={{
        currentStep,
        nextStep,
        prevStep,
        goToStep,
        totalSteps,
        onHandleSubmitFilter,
        onHandleClearFilter,
      }}>
      {children}
    </MultiStepContext.Provider>
  );
}

export function useMultiStepContext() {
  const context = useContext(MultiStepContext);
  if (!context) {
    throw new Error("useMultiStepContext must be used within MultiStepProvider");
  }
  return context;
}
