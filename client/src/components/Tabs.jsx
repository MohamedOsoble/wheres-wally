import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import BasicTable from "./Table";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs({ highscores }) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const CreateTabs = () => {
    const tabs = highscores.map((item) => {
      return (
        <Tab key={item.id} label={item.name} {...a11yProps(item.id - 1)} />
      );
    });
    return (
      <Tabs
        value={value}
        onChange={handleChange}
        aria-label="basic tabs example"
        centered
      >
        {tabs}
      </Tabs>
    );
  };

  const CreateTabContext = () => {
    const tabContext = highscores.map((tab) => {
      return (
        <CustomTabPanel key={tab.id} value={value} index={tab.id - 1}>
          {
            <BasicTable
              rows={tab.highscores}
              rownames={["Name", "Time M:SS:MS"]}
              title={tab.name}
            />
          }
        </CustomTabPanel>
      );
    });
    return <>{tabContext}</>;
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>{CreateTabs()}</Box>
      {CreateTabContext()}
    </Box>
  );
}
