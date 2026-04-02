import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const DarkToggle = () => {
  const { dark, setDark } = useContext(AppContext);
  return (
    <button onClick={() => setDark(!dark)} className="p-2 border rounded">
      {dark ? "Light" : "Dark"}
    </button>
  );
};
export default DarkToggle;
