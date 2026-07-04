import { GiSoccerBall } from "react-icons/gi";
import { StyledHeader } from "../styles/styledHeader";

export const Header = ({ children }) => {
  return (
    <StyledHeader>
      <div className="brand">
        <div className="logo">
          <span className="word">BOLEIROS</span>
          <span className="num">3</span>
          <GiSoccerBall className="ball" />
        </div>
        <span className="tagline">GERENCIADOR DE EQUIPE</span>
      </div>
      {children}
    </StyledHeader>
  );
};
