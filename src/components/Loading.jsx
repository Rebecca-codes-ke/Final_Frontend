export default function Loading({ text = "Loading..." }) {
  return (
    <div style={{ padding: 24, fontFamily: "system-ui" }}>
      {text}
    </div>
  );
}
