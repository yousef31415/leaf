import { createRoot } from "react-dom/client";

function App() {
  return <p>Leaf</p>;
}

createRoot(document.getElementById("root")!).render(<App />);
