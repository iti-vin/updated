import Confirmation from "@shared/ui/modals/confirmation";

export function FinishSetupConfirmation() {
  const handleClose = () => {};
  return (
    <Confirmation
      opened={false}
      onClose={handleClose}
      variant="warning"
      title="Finish Setup"
      children={
        <p className="text-center">
          Are you sure you want to finish this process? All entered information will be saved.
        </p>
      }
      no={{
        onClick: handleClose,
        title: "Back",
      }}
      yes={{
        onClick: () => {},
        title: "Finish",
      }}
    />
  );
}
