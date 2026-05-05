import { createTheme } from "@mantine/core";

export const theme = createTheme({
  fontFamily: "var(--font-family-base)",
  other: {
    customColors: {
      primaryBlue: "var(--primary-blue)",
      oceanBlue: "var(--ocean-blue)",
      lightBlue: "var(--light-blue)",

      secondaryOrange: "var(--secondary-orange)",
      pastelOrange: "var(--pastel-orange)",
      lightOrange: "var(--light-orange)",

      darkGray: "var(--dark-gray)",
      gray: "var(--gray)",
      mediumGray: "var(--medium-gray)",
      lightGray: "var(--light-gray)",

      red: "var(--red)",
      violet: "var(--violet)",
      darkViolet: "var(--dark-violet)",
      cyanGreen: "var(--cyan-green)",
      green: "var(--green)",
    },
    gradients: {
      mobile: "var(--mobile-gradient)",
      linear: "var(--linear-gradient)",
      hrdotnet: "var(--hrdotnet-gradient)",
    },
  },
});
