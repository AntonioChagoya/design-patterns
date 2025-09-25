/* 
  Compound components
  Es un patrón de composición de componentes para la UI, que encapsula elementos complejos
  y locales (que no dependen de lógica externa).

  Pros
  - Un componente que encapsula otros componentes de menor jerarquia y/o locales.
  - Permite una composición más limpia y organizada.
  - Facilita la reutilización y el mantenimiento del código.
  - Mejora la legibilidad del código al agrupar componentes relacionados de manera predecible.

  Cons
  - Puede llevar a una sobreabundancia de componentes si no se usa con moderación.
  - La jerarquía de componentes puede volverse compleja y difícil de seguir.
  - Es menos flexible si los componentes internos son complejos.
  - Puede complicar la gestión del estado.

 */

import React from "react";
import { ModalBody, ModalFooter, ModalHeader } from "./child-components";

type ModalProps = {
  children: React.ReactNode;
};

function CompoundModal({ children }: ModalProps) {
  return <div className="bg-gray-700 p-10 rounded-lg">{children}</div>;
}

CompoundModal.Header = ModalHeader;
CompoundModal.Body = ModalBody;
CompoundModal.Footer = ModalFooter;

export default CompoundModal;
