import { createGlobalStyle } from "styled-components";

export const GlobalStyled = createGlobalStyle`

@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;1,700;1,800&display=swap');

*{
    box-sizing: border-box;
    padding: 0;
    margin:0;
    font-family: 'Poppins', sans-serif;
}

body{
    background-color: ${(props) => props.theme.colors.backgroundColor};
    color: ${(props) => props.theme.colors.textcolor};
    min-height: 100vh;
}

button{
    cursor: pointer;
	background: transparent;
	border: none;
}

`;
