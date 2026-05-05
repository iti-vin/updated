import { createContext, FunctionComponent, PropsWithChildren, useContext, useRef } from "react";

type SubmitHandler = () => void | Promise<void>;

interface EmployeeMovement {
  triggerSubmit: () => Promise<void>;
  registerSubmit: (fn: SubmitHandler) => () => void;
}

const EmployeeMovementContext = createContext<EmployeeMovement | null>(null);

export const EmployeeMovementProvider: FunctionComponent<PropsWithChildren> = ({ children }) => {
  const handlers = useRef(new Set<SubmitHandler>());

  const registerSubmit = (fn: SubmitHandler): (() => void) => {
    handlers.current.add(fn);

    return () => {
      handlers.current.delete(fn);
    };
  };

  const triggerSubmit = async (): Promise<void> => {
    console.log("trigger", handlers.current.size);

    const snapshot = Array.from(handlers.current); // prevent mutation issues

    await Promise.all(
      snapshot.map(async (fn, i) => {
        console.log("running handler", i);
        await fn();
      })
    );
  };

  return (
    <EmployeeMovementContext.Provider
      value={{
        triggerSubmit,
        registerSubmit,
      }}>
      {children}
    </EmployeeMovementContext.Provider>
  );
};

export const useEmployeeMovementContext = (): EmployeeMovement => {
  const context = useContext(EmployeeMovementContext);

  if (!context) {
    throw new Error("useEmployeeMovementContext must be used within EmployeeMovementProvider");
  }

  return context;
};
