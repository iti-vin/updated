import { useEditUserForm, useNewUserForm } from "@shared/hooks/useForm/UserForm";
import { createContext, useContext } from "react";
import { useUserStore } from "./store/store";

type FormContextType = {
  newForm: ReturnType<typeof useNewUserForm>;
  editForm: ReturnType<typeof useEditUserForm>;

  onHandleClearFilter(): void;
  onHandleChangePage(page?: number): void;
  onHandlePageSize(size?: any): void;
  onHandleSubmitFilter(filter?: Record<string, any>): void;
};

const UserFormContext = createContext<FormContextType | null>(null);

export const UserFormProvider = ({ children }: { children: React.ReactNode }) => {
  const { page, setPage, storedPage, setStoredPage, setStoredFilters } = useUserStore();

  const newForm = useNewUserForm();
  const editForm = useEditUserForm();

  const onHandleClearFilter = () => {
    setStoredFilters({});
  };

  const onHandleSubmitFilter = (filterParams: Record<string, any>) => {
    setStoredFilters({ ...filterParams });
    if (page > 1) {
      setStoredPage({ Page: 1 });
      setPage(1);
    } else {
      setStoredPage({ Page: page });
      setPage(page);
    }
  };

  const onHandleChangePage = (newPage: number) => {
    setPage(newPage);
    setStoredPage({ ...storedPage, Page: newPage });
  };

  const onHandlePageSize = (pageParams: Record<string, any>) => {
    setStoredPage({ ...storedPage, ...pageParams });
  };
  return (
    <UserFormContext.Provider
      value={{ newForm, editForm, onHandleChangePage, onHandlePageSize, onHandleSubmitFilter, onHandleClearFilter }}>
      {children}
    </UserFormContext.Provider>
  );
};

export const useUserFormContext = () => {
  const ctx = useContext(UserFormContext);
  if (!ctx) throw new Error("Error");
  return ctx;
};
