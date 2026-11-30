// Here we will create dark and light theme variables

// Accent colours used across the site
export const palette = {
  orange: "#FF7A1A",
  violet: "#7B4DFF",
  teal: "#1FD1B0",
  yellow: "#FFC83D",
  pink: "#FF4D8D",
}

export const lightTheme = {

    body:"#FCF6F4",
    text:"#1A1033",
    fontFamily:"'Source Sans Pro', sans-serif",
    bodyRgba : "252, 246, 244",
    textRgba:"26,16,51",
    ...palette,
}

export const DarkTheme = {

    body:"#0B0820",
    text:"#FCF6F4",
    fontFamily:"'Source Sans Pro', sans-serif",
    textRgba : "252, 246, 244",
    bodyRgba:"11,8,32",
    ...palette,
}
