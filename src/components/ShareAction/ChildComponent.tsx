type Props = {
  handlerAction: () => void;
};

function ChildComponent({ handlerAction }: Readonly<Props>) {
  return (
    <button
      className="bg-amber-500 hover:bg-amber-200 rounded p-1 cursor-pointer transition-colors"
      onClick={handlerAction}
    >
      Execute Action
    </button>
  );
}

export default ChildComponent;
