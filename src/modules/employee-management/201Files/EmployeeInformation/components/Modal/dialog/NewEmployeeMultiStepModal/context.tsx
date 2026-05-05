import { createContext, ReactNode, useContext, useState } from "react";

export enum StepName {
  PersonalInformation = "PersonalInformationStep",
  JobInformation = "JobInformationStep",
  PayrollInformation = "PayrollInformationStep",
  ReviewDetails = "ReviewDetailsStep",
}

interface StepProps {
  key: StepName;
  label: string;
  progress: number;
  step: number;
}

export const steps: StepProps[] = [
  {
    step: 1,
    progress: 20,
    key: StepName.PersonalInformation,
    label: "Input Employee Personal Information",
  },
  {
    step: 2,
    progress: 40,
    key: StepName.JobInformation,
    label: "Input Employee Job Information",
  },
  {
    step: 3,
    progress: 60,
    key: StepName.PayrollInformation,
    label: "Input Employee Payroll Information",
  },
  {
    step: 4,
    progress: 80,
    key: StepName.ReviewDetails,
    label: "Input Employee Details",
  },
];

interface ContextProps {
  currentStep: StepName;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: StepName) => void;
  totalSteps: number;
  formId: string;
  setFormId: (id: string) => void;
  onSaveAsDraft: () => void;
  setOnSaveAsDraft: (draft: () => void) => void;
  onSaveProceedNext: () => void;
  setOnSaveProceedNext: (nextStep: () => void) => void;
  onSaveFinish: () => void;
  setOnSaveFinish: (lastStep: () => void) => void;
  onDiscard: () => void;
  setOnDiscard: (discard: () => void) => void;
}

const NewEmployeeContext = createContext<ContextProps | undefined>(undefined);

interface NewEmployeeProviderProps {
  children: ReactNode;
  totalSteps: number;
}

export function NewEmployeeProvider({ children, totalSteps }: NewEmployeeProviderProps) {
  const [currentStep, setCurrentStep] = useState<StepName>(StepName.PersonalInformation);
  const [onSaveAsDraft, setOnSaveAsDraft] = useState<() => void>(() => () => {});
  const [onSaveProceedNext, setOnSaveProceedNext] = useState<() => void>(() => () => {});
  const [onSaveFinish, setOnSaveFinish] = useState<() => void>(() => () => {});
  const [onDiscard, setOnDiscard] = useState<() => void>(() => () => {});

  const [formId, setFormId] = useState("personal-information");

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

  const goToStep = (step: StepName) => {
    if (steps.some((s) => s.key === step)) {
      setCurrentStep(step);
    }
  };

  return (
    <NewEmployeeContext.Provider
      value={{
        currentStep,
        nextStep,
        prevStep,
        goToStep,
        totalSteps,
        formId,
        setFormId,
        onSaveAsDraft,
        setOnSaveAsDraft: (draft) => setOnSaveAsDraft(() => draft),
        onSaveProceedNext,
        setOnSaveProceedNext: (nextStep) => setOnSaveProceedNext(() => nextStep),
        onSaveFinish,
        setOnSaveFinish: (draft) => setOnSaveFinish(() => draft),
        onDiscard,
        setOnDiscard: (discard) => setOnDiscard(() => discard),
      }}>
      {children}
    </NewEmployeeContext.Provider>
  );
}

export function useNewEmployeeContext() {
  const context = useContext(NewEmployeeContext);
  if (!context) {
    throw new Error("useMultiStepContext must be used within NewEmployeeProvider");
  }
  return context;
}
