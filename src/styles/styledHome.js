import { styled } from "styled-components";

export const HomeContainer = styled.main`
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 16px 14px 40px;
  display: flex;
  flex-direction: column;
  gap: 22px;
`;

export const TeamCard = styled.section`
  background: ${(props) => props.theme.colors.cardBg};
  border: 1px solid ${(props) => props.theme.colors.cardBorder};
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
`;

export const TeamHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;

  h2 {
    color: ${(props) => props.theme.colors.lime};
    font-size: 26px;
    font-weight: 800;
    letter-spacing: 1px;
  }
`;

export const FormationBadge = styled.span`
  color: ${(props) => props.theme.colors.lime};
  font-weight: 700;
  font-size: 18px;
  padding: 6px 16px;
  border: 1.5px solid ${(props) => props.theme.colors.lime};
  border-radius: 10px;
`;

export const Field = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  background: repeating-linear-gradient(
    ${(props) => props.theme.colors.fieldDark},
    ${(props) => props.theme.colors.fieldDark} 8.33%,
    ${(props) => props.theme.colors.fieldLight} 8.33%,
    ${(props) => props.theme.colors.fieldLight} 16.66%
  );
  border: 2px solid rgba(255, 255, 255, 0.25);

  /* linha central */
  &:before {
    content: "";
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 2px;
    background: rgba(255, 255, 255, 0.3);
  }

  /* círculo central */
  &:after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 22%;
    aspect-ratio: 1;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    transform: translate(-50%, -50%);
  }
`;

export const PlayerSpot = styled.div`
  position: absolute;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;

  .shirt {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: radial-gradient(
      circle at 50% 35%,
      rgba(0, 0, 0, 0.15),
      rgba(0, 0, 0, 0.85)
    );
    color: ${(props) => props.theme.colors.lime};
    font-size: 22px;
  }

  .pos {
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    text-shadow: 1px 1px 2px #000;
  }
`;

export const SectionTitle = styled.h3`
  color: ${(props) => props.theme.colors.lime};
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.5px;
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;

  @media (min-width: 480px) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const FeatureCard = styled.button`
  display: flex;
  align-items: center;
  gap: 14px;
  text-align: left;
  padding: 14px;
  border-radius: 12px;
  background: ${(props) => props.theme.colors.cardBg};
  border: 1px solid ${(props) => props.theme.colors.cardBorder};
  transition: transform 0.2s ease, border-color 0.2s ease;

  .icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 44px;
    height: 44px;
    border-radius: 10px;
    background: rgba(143, 206, 43, 0.12);
    color: ${(props) => props.theme.colors.lime};
    font-size: 22px;
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: 3px;

    strong {
      color: #fff;
      font-size: 16px;
      font-weight: 700;
    }

    small {
      color: rgba(255, 255, 255, 0.7);
      font-size: 12px;
      line-height: 1.4;
    }
  }

  &:hover {
    transform: translateY(-2px);
    border-color: ${(props) => props.theme.colors.lime};
  }
`;

export const Banner = styled.section`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 16px;
  border-radius: 14px;
  background: ${(props) => props.theme.colors.cardBg};
  border: 1px solid ${(props) => props.theme.colors.cardBorder};

  .ball {
    font-size: 46px;
    color: #fff;
    flex-shrink: 0;
  }

  .cup {
    font-size: 42px;
    color: #f5c518;
    flex-shrink: 0;
  }

  .copy {
    flex: 1;
    text-align: center;

    p {
      color: #fff;
      font-size: 16px;
      font-weight: 800;
      line-height: 1.3;
    }

    .highlight {
      color: ${(props) => props.theme.colors.lime};
      font-size: 20px;
    }
  }
`;
