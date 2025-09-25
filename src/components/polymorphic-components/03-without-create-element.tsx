type AsLink = {
  as: "a";
  "aria-label": string;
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

  if (props.as === "a") {
    return (
      <a
        {...props}
        className={className}
        aria-label={"polymorphic" + props["aria-label"]}
      >
        {props.children}
      </a>
    );
  }

  if (props.as === "button") {
    return (
      <button {...props} className={className}>
        {props.children}
      </button>
    );
  }
  return <></>;
}

export default PolymorphicButton;
