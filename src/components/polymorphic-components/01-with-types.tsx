/* 
  Polymorphic components
  A "family" of patterns that work under the LSP (Liskov Substitution Principle) 
  the L in SOLID principles.


  Justification:
  LSP ensures that any subclass can be used wherever the base class is expected without causing errors or unexpected behavior.

  On other words:
  - The component would be able to render different HTML elements or components based on the props it receives.
  - The implementation could be replaced by it's sub-elements without affecting the correctness of the program.

 */
import { createElement } from "react";

type AsLink = {
  as: "a";
} & React.ComponentPropsWithRef<"a">;

type AsButton = {
  as: "button";
} & React.ComponentPropsWithRef<"button">;

type Common = {
  size: "small" | "medium" | "large";
};

type InputPros = Common & (AsLink | AsButton);

function PolymorphicButton(props: InputPros) {
  if (!props.as) {
    return <></>;
  }

  const styles = {
    small: "px-2 py-1 text-sm",
    medium: "px-3 py-2 text-base",
    large: "px-4 py-3 text-lg",
  };

  let className =
    "bg-red-400 rounded-2xl cursor-pointer hover:opacity-65 duration-200";

  if (props.className) {
    className += props.className;
  }

  if (props.size) {
    className += ` ${styles[props.size]}`;
  }

  return createElement(props.as, { className }, props.children);
}

export default PolymorphicButton;
