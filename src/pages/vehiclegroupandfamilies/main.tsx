import { useState } from "react";

import Grid from "@mui/material/Grid";
import VehicleGroupTimeline from "./views/vehicleGroupTimeline";


const Main = () => {
  
  return (
    <>
      <Grid className="vehicle-group-timeline-grid-box" item xs={12}>
        <div className="vehicle-group-timeline-box">
            <VehicleGroupTimeline />
        </div>
      </Grid>
    </>
  );
};
export default Main;
