// FormRenderer.tsx
export default function FormRenderer({ data }) {
  return (
    <form>
      {Object.entries(data).map(([key, value]) => (
        <div key={key}>
          <label>{key}</label>
          <input
            type={typeof value === "number" ? "number" : "text"}
            defaultValue={value}
          />
        </div>
      ))}
    </form>
  );
}