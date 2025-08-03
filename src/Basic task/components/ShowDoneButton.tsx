type Props = {
  handleShowDown: () => void;
  showDone: boolean;
};

function ShowDoneButton({ showDone, handleShowDown }: Readonly<Props>) {
  return (
    <button
      className="bg-purple-300 shadow rounded m-1 p-1 cursor-pointer"
      onClick={handleShowDown}
    >
      {showDone ? "Show All" : "Show only done"}
    </button>
  );
}

export default ShowDoneButton;
