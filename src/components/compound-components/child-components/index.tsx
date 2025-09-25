type ModalProps = {
  children: React.ReactNode;
};

export function CompoundModal({ children }: ModalProps) {
  return (
    <div id="compound-main" className="bg-gray-700 p-10 rounded-lg">
      {children}
    </div>
  );
}
export function ModalHeader({ children }: { children: React.ReactNode }) {
  return (
    <div id="compound-header" className="mb-2 font-bold">
      {children}
    </div>
  );
}
export function ModalBody({ children }: { children: React.ReactNode }) {
  return (
    <div id="compound-body" className="pb-5">
      {children}
    </div>
  );
}
export function ModalFooter({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <div id="compound-footer" className={`flex ${className}`}>
      {children}
    </div>
  );
}
