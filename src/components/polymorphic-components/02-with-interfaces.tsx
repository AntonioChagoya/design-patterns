import { createElement } from "react";

interface AsLink extends React.ComponentPropsWithRef<"a"> {
  as: "a";
}

interface AsButton extends React.ComponentPropsWithRef<"button"> {
  as: "button";
}

interface Common {
  size: "small" | "medium" | "large";
}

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
  return createElement(props.as, className, props.children);
}

export default PolymorphicButton;
