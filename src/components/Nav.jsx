import { GiSoccerBall, GiSoccerKick } from "react-icons/gi";
import { BsPeopleFill, BsBriefcaseFill } from "react-icons/bs";
import { FaTrophy } from "react-icons/fa";
import { TbSoccerField } from "react-icons/tb";
import { HiMenu } from "react-icons/hi";
import { StyledNav } from "../styles/styledNav";

export const Nav = ({ activeSection, setActiveSection }) => {
  const handleButtonClick = (section) => {
    setActiveSection(section);
  };

  const items = [
    { key: "home", label: "MENU", icon: <HiMenu />, menu: true },
    { key: "people", label: "TIME", icon: <BsPeopleFill /> },
    { key: "formation", label: "TÁTICAS", icon: <GiSoccerKick /> },
    { key: "chores", label: "ITENS", icon: <BsBriefcaseFill /> },
    { key: "achievements", label: "CAMPEONATOS", icon: <FaTrophy /> },
    { key: "games", label: "JOGOS", icon: <GiSoccerBall /> },
  ];

  return (
    <StyledNav>
      {items.map((item) => (
        <button
          key={item.key}
          type="button"
          className={`${activeSection === item.key ? "active" : ""} ${
            item.menu ? "menu" : ""
          }`}
          onClick={() => handleButtonClick(item.key)}
          aria-label={item.label}
        >
          <span className="icon">{item.icon}</span>
          <span className="label">{item.label}</span>
        </button>
      ))}
    </StyledNav>
  );
};
