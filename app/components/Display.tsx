type DisplayProps = {
  displayValue: string;
};

function Display({ displayValue }: DisplayProps) {
  return (
    <input
      type="text"
      readOnly
      value={displayValue}
      className="
      w-full
      p-4
      text-right
      text-2xl
      font-semibold
      text-white
      rounded-lg
      backdrop-blur-md
      bg-white/10
      border border-white/20
      focus:outline-none
      shadow-lg
      "
    />
  );
}

export default Display;