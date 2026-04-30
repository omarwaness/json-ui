import { useState } from "react";
import JsonInput from "./components/JsonInput";
import FormRenderer from "./components/FormRenderer";
import TableRenderer from "./components/TableRenderer";
import { detectType } from "./utils/jsonParser";

export default function App() {
  const [data, setData] = useState(null);

  const type = data ? detectType(data) : null;

  return (
    <div>
      <h1>JSON UI Generator</h1>
      <JsonInput onSubmit={setData} />

      {type === "form" && <FormRenderer data={data} />}
      {type === "table" && <TableRenderer data={data} />}
    </div>
  );
}