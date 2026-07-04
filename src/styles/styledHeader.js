import { styled } from "styled-components";

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 16px 12px 18px;
  background: linear-gradient(
    180deg,
    ${(props) => props.theme.colors.headerBlueLight} 0%,
    ${(props) => props.theme.colors.headerBlue} 60%,
    ${(props) => props.theme.colors.navy} 100%
  );
  border-bottom: 3px solid ${(props) => props.theme.colors.lime};

  .brand {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 4px;

    .word {
      color: #ffffff;
      font-size: 34px;
      font-weight: 800;
      font-style: italic;
      letter-spacing: 1px;
      text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
    }

    .num {
      color: ${(props) => props.theme.colors.lime};
      font-size: 40px;
      font-weight: 800;
      font-style: italic;
      line-height: 1;
    }

    .ball {
      color: #ffffff;
      font-size: 32px;
      margin-left: 2px;
    }
  }

  .tagline {
    color: #ffffff;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
  }
`;
