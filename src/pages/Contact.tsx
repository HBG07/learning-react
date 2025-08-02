import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) =>
    setText(e.currentTarget.value);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (text !== "".trim()) navigate("/thanks");
  };

  return (
    <form className="m-2" action="" onSubmit={handleSubmit}>
      <textarea
        className="border rounded p-1 inset-shadow-2xs"
        placeholder="Text me ..."
        onChange={handleChange}
        value={text}
      />
      <br />
      <button
        className="bg-emerald-400 rounded shadow p-1 cursor-pointer"
        type="submit"
      >
        Send
      </button>
    </form>
  );
}

export default Contact;
