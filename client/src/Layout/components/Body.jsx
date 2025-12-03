import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

const BodyContainer = styled(Stack)(({ theme }) => ({
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(1),
  },
  "&::before": {
    content: '""',
    display: "flex",
    flex: "1",
    zIndex: -1,
    inset: 0,
  },
}));

export default function Body(props) {
  return (
    <BodyContainer
      direction="column"
      display="flex"
      height="100%"
      justifyContent="space-between"
      width="100%"
    >
      {props.children}
    </BodyContainer>
  );
}
