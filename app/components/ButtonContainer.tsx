type ButtonContainerProps = {
  onButtonClick: (value: string) => void;
};

function ButtonContainer({ onButtonClick }: ButtonContainerProps) {
  const buttonNames: string[] = [
    "c", "/", "*", "-",
    "7", "8", "9", "+",
    "4", "5", "6", "=",
    "1", "2", "3", "0",
    "."
  ];

  return (
    <div className="grid grid-cols-4 gap-3 p-4">
      {buttonNames.map((name) => (
        <button
          key={name}
          onClick={() => onButtonClick(name)}
          className="
          backdrop-blur-md
          bg-white/10
          border border-white/20
          text-white
          hover:bg-white/20
          active:scale-95
          transition
          rounded-lg
          p-4
          text-lg
          font-semibold
          shadow-lg
          "
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default ButtonContainer;