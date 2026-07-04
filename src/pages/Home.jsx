import { FaTshirt, FaTrophy, FaShoppingCart, FaGamepad } from "react-icons/fa";
import { BsPeopleFill, BsPersonFill } from "react-icons/bs";
import { GiSoccerKick, GiSoccerBall } from "react-icons/gi";
import {
  HomeContainer,
  TeamCard,
  TeamHeader,
  FormationBadge,
  Field,
  PlayerSpot,
  SectionTitle,
  FeatureGrid,
  FeatureCard,
  Banner,
} from "../styles/styledHome";

const lineup = [
  { pos: "ATA", x: 34, y: 16 },
  { pos: "ATA", x: 66, y: 16 },
  { pos: "ME", x: 16, y: 38 },
  { pos: "MC", x: 39, y: 40 },
  { pos: "MC", x: 61, y: 40 },
  { pos: "MD", x: 84, y: 38 },
  { pos: "LE", x: 16, y: 64 },
  { pos: "ZAG", x: 39, y: 66 },
  { pos: "ZAG", x: 61, y: 66 },
  { pos: "LD", x: 84, y: 64 },
  { pos: "GOL", x: 50, y: 88 },
];

const features = [
  {
    key: "chores",
    icon: <BsPeopleFill />,
    title: "Lista de Itens",
    desc: "Gerencie funções e permissões",
  },
  {
    key: "people",
    icon: <BsPersonFill />,
    title: "Jogadores",
    desc: "Cadastre e gerencie seu elenco",
  },
  {
    key: "formation",
    icon: <GiSoccerKick />,
    title: "Táticas",
    desc: "Defina formações e estratégias",
  },
  {
    key: "sellballs",
    icon: <FaShoppingCart />,
    title: "Compra de Bolas",
    desc: "Adquira bolas especiais para melhorar",
  },
  {
    key: "achievements",
    icon: <FaTrophy />,
    title: "Campeonatos",
    desc: "Participe dos campeonatos da Liga Hortolândense",
  },
  {
    key: "games",
    icon: <FaGamepad />,
    title: "Jogos Lançados",
    desc: "Acompanhe resultados e estatísticas",
  },
];

export const Home = ({ setActiveSection }) => {
  return (
    <HomeContainer>
      <TeamCard>
        <TeamHeader>
          <h2>MEU TIME</h2>
          <FormationBadge>4-4-2</FormationBadge>
        </TeamHeader>

        <Field>
          {lineup.map((player, index) => (
            <PlayerSpot
              key={`${player.pos}-${index}`}
              style={{ left: `${player.x}%`, top: `${player.y}%` }}
            >
              <span className="shirt">
                <FaTshirt />
              </span>
              <span className="pos">{player.pos}</span>
            </PlayerSpot>
          ))}
        </Field>
      </TeamCard>

      <SectionTitle>PRINCIPAIS RECURSOS</SectionTitle>

      <FeatureGrid>
        {features.map((feature) => (
          <FeatureCard
            key={feature.key}
            type="button"
            onClick={() => setActiveSection(feature.key)}
          >
            <span className="icon">{feature.icon}</span>
            <span className="text">
              <strong>{feature.title}</strong>
              <small>{feature.desc}</small>
            </span>
          </FeatureCard>
        ))}
      </FeatureGrid>

      <Banner>
        <GiSoccerBall className="ball" />
        <div className="copy">
          <p>MONTE SEU TIME. DEFINA SUA TÁTICA.</p>
          <p className="highlight">CONQUISTE A VITÓRIA!</p>
        </div>
        <FaTrophy className="cup" />
      </Banner>
    </HomeContainer>
  );
};
