import "./Dashboard.scss";
import { useTranslation } from "react-i18next";
import Typography from "@mui/material/Typography";

const Dashboard = () => {
  const { t: langTranslate, i18n } = useTranslation();
  return (
    <div
      style={{
        background: "#fff",
        padding: "200px 20px 20px 20px",
        textAlign: "center",
        height: "618px",
      }}
    >
      {" "}
      <Typography variant="h2" gutterBottom component="div">
        {langTranslate("Dashboard")}
      </Typography>
    </div>
  );
};
export default Dashboard;
