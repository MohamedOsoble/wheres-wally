import { Outlet } from "react-router";
import { Header, Body, Footer } from "./components";
import CssBaseline from "@mui/material/CssBaseline";
import AppTheme from "../shared-theme/AppTheme";

const LayoutContainer = ({ children }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        minWidth: "100vw",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {children}
    </div>
  );
};

function Layout(props) {
  return (
    <>
      <AppTheme {...props}>
        <CssBaseline enableColorScheme />
        <LayoutContainer>
          <Header />
          <Body>
            <Outlet />
            {props.children}
          </Body>
          <Footer />
        </LayoutContainer>
      </AppTheme>
    </>
  );
}

export default Layout;
