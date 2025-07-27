type Props = {
  text: string;
  state: boolean;
  onToggle: () => void;
};

function TaskButton({ text, state, onToggle }: Readonly<Props>) {
  return (
    <button
      className={state ? "text-green-300" : "text-red-300"}
      onClick={onToggle}
    >
      {text}
    </button>
  );
}

export default TaskButton;
