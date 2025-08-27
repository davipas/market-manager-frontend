"use client";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";

interface Props {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  modalTitle: string;
  modalBody: string;
  actionButtonLabel?: string;
  onActionButtonClick: () => void;
}

export const CustomModal = ({
  isOpen,
  onOpenChange,
  modalTitle,
  modalBody,
  actionButtonLabel,
  onActionButtonClick,
}: Props) => {
  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              {modalTitle}
            </ModalHeader>
            <ModalBody>
              <p>{modalBody}</p>
            </ModalBody>
            <ModalFooter>
              <Button color="primary" onPress={onClose}>
                Cerrar
              </Button>
              <Button
                color="danger"
                onPress={() => {
                  onActionButtonClick();
                  onClose();
                }}
              >
                {actionButtonLabel}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};
