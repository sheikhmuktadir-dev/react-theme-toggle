import Style from "./theme.module.css";
import { FiSun } from "react-icons/fi";
import { HiOutlineMoon } from "react-icons/hi";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export default function Theme() {
  const { themeHandler, theme } = useContext(ThemeContext);

  return (
    <div className={Style.themeSection}>
      <button className={Style.themeButton} onClick={() => themeHandler()}>
        Theme
        <span>{theme === "dark" ? <HiOutlineMoon /> : <FiSun />}</span>
      </button>
    </div>
  );
}
