import { useForm } from "@mantine/form";
import { CreateUpdateMovement, CreateUpdateMovementValues } from "../../../../constants/values";

export const useSingleForm = useForm<CreateUpdateMovement>({
  mode: "uncontrolled",
  initialValues: CreateUpdateMovementValues,
  validate: {},
});
