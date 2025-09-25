import React, { useState, type ReactNode } from "react";
import { ModalBody, ModalFooter, ModalHeader } from "./child-components";

type ModalProps = {
  children: React.ReactElement;
};

type ChildProps = {
  accepted: boolean;
  toggle: () => void;
};

function CompoundModal(props: ModalProps) {
  const [accepted, setAccepted] = useState(true);

  const toggle = () => setAccepted((prev) => !prev);

  return (
    <div className="bg-gray-700 p-10 rounded-lg">
      {React.Children.map<ReactNode, ReactNode>(props.children, (child) => {
        if (React.isValidElement<ChildProps>(child)) {
          return React.cloneElement(child, {
            accepted,
            toggle,
          });
        }
        return child;
      })}
    </div>
  );
}

CompoundModal.Header = ModalHeader;
CompoundModal.Body = ModalBody;
CompoundModal.Footer = ModalFooter;

export default CompoundModal;
