import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Grid from "@material-ui/core/Grid";
import Layout from "../pages/layout/layout";
import Dashboard from "../pages/dashboard/Dashboard";
import DesciplineConfigurationMain from "../pages/desciplineConfiguration/main";
import VehicleGroupAndFamiliesMain from "../pages/vehiclegroupandfamilies/main";

const RouterSection = () => {
  return (
    <>
      <Layout />
      <Grid>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route
            path="/disciplineconfiguration"
            element={<DesciplineConfigurationMain />}
          />
          <Route
            path="/vehiclegroupandfamilies"
            element={<VehicleGroupAndFamiliesMain />}
          />
        </Routes>
      </Grid>
    </>
  );
};
export default RouterSection;
