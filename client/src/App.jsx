import Layout from "./Layout/Layout";
import "./App.css";
import CssBaseline from "@mui/material/CssBaseline";
import AppTheme from "./shared-theme/AppTheme";

function App(props) {
  return (
    <>
      <AppTheme {...props}>
        <CssBaseline enableColorScheme />
        <Layout />
      </AppTheme>
    </>
  );
}

export default App;
