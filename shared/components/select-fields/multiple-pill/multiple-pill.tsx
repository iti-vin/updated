import { InputBase, Pill, InputBaseProps } from "@mantine/core";
import styles from "./MultiplePill.module.css";
import { cn } from "@/lib/utils";
import { IconDots } from "@tabler/icons-react";

export enum FieldType {
  TextInput = "TextInput",
  LookUp = "LookUp",
}

interface MultiplePillFieldProps<T> extends InputBaseProps {
  label?: string;
  placeholder?: string;
  values: T[];
  getLabel: (item: T) => string;
  getKey: (item: T) => React.Key;
  isDisabled?: boolean;
  type?: FieldType;
  onRemove?: (item: T) => void;
  onClickLookUp?: () => void;
}

export default function MultiplePillField<T>({
  values,
  placeholder,
  getLabel,
  getKey,
  onRemove,
  isDisabled = false,
  error,
  ...props
}: MultiplePillFieldProps<T>) {
  return (
    <InputBase
      component="div"
      multiline
      error={error}
      classNames={{
        label: styles.label,
        input: cn(styles.input, isDisabled ? styles.disabledInput : styles.enableInput, error && styles.errorInput),
      }}
      styles={{
        input: {
          cursor: isDisabled ? "not-allowed" : "pointer",
          minHeight: "2.75rem",
          display: "flex",
          alignItems: "center",
        },
      }}
      onClick={props.onClickLookUp!}
      rightSection={<IconDots onClick={props.onClickLookUp} />}
      {...props}>
      <Pill.Group>
        {values.length ? (
          values.map((item) => (
            <Pill
              key={getKey(item)}
              withRemoveButton={!isDisabled}
              onRemove={() => onRemove?.(item)}
              classNames={{
                root: "bg-[#eeeeee] border-[#a8a8a8] border w-full",
                label: "text-[#6D6D6D] font-semibold",
              }}>
              {getLabel(item)}
            </Pill>
          ))
        ) : (
          <span className={styles.placeholder}>{placeholder}</span>
        )}
      </Pill.Group>
    </InputBase>
  );
}
