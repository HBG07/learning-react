import { useEffect, useRef } from "react";

function InputAutoFocus() {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return <input type="text" ref={inputRef} placeholder="Here ..." />;
}

export default InputAutoFocus;
