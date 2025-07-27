import React from "react";

type Props = {
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
};

function NameForm({ name, setName }: Readonly<Props>) {
  const nameHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  return (
    <div className="m-1">
      <label htmlFor="name">{name !== "" ? `Hello ${name}` : "Insert your name"}</label>{" "}
      <br />
      <input
        id="name"
        className="border rounded"
        type="text"
        onChange={nameHandler}
      />
    </div>
  );
}

export default NameForm;
