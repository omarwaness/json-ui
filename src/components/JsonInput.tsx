// JsonInput.tsx
import { useState } from "react";

export default function JsonInput({ onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    try {
      const parsed = JSON.parse(text);
      onSubmit(parsed);
    } catch {
      alert("Invalid JSON");
    }
  };

  return (
    <div>
      <textarea
        rows={10}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleSubmit}>Generate UI</button>
    </div>
  );
}