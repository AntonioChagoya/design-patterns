import React, { createContext, useState } from "react";
import { ModalBody, ModalFooter, ModalHeader } from "./child-components";

type ModalContextType = {
  accepted: boolean;
  toggle: () => void;
};

type ModalProps = {
  children: React.ReactNode;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

function CompoundModal({ children }: ModalProps) {
  const [accepted, setAccepted] = useState(true);

  const toggle = () => setAccepted((prev) => !prev);

  return (
    <ModalContext.Provider value={{ toggle, accepted }}>
      <div className="bg-gray-700 p-5 rounded-lg">{children}</div>
    </ModalContext.Provider>
  );
}

CompoundModal.Header = ModalHeader;
CompoundModal.Body = ModalBody;
CompoundModal.Footer = ModalFooter;

export default CompoundModal;
