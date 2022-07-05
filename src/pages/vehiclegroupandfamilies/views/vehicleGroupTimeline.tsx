import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import useObjectTranslation from "../../../components/Translation/useObjectTranslation";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import RefreshIcon from "@mui/icons-material/Refresh";

import Select, { SelectChangeEvent } from "@mui/material/Select";
import Timeline from "../../../components/Timeline/Timeline";
import {
  getDisciplines,
  getMarkets,
  setMarkets,
  getPlanningPeriods,
} from "../../../redux/actions/vehicleGroupTimelineAction";
import { fetchVehicleGroupDetails, setVehicleConfigurations } from "../../../redux/actions/vehicleConfigActions";
import Carousels from "../../../components/Carousels/Carousels";
import { Stack, Typography } from "@mui/material";
// import {
//   fetchVehicleGroupDetails,
//   setVehicleConfigurations,
// } from "../../../redux/actions/vehicleConfigActions";

import "./vehicleGroupTimeline.scss";

const VehicleGroupTimeline = ({}: any) => {
  const { t: langTranslate, i18n } = useTranslation();
  const { translateObject } = useObjectTranslation();
  const [timeline, setLoadTimeline] = useState(false);
  const dispatch = useDispatch();

  const disciplines = useSelector(
    (state: any) => state.vehicleGroupTimeline.disciplines
  );
  const markets = useSelector(
    (state: any) => state.vehicleGroupTimeline.markets
  );
  const planningPeriods = useSelector(
    (state: any) => state.vehicleGroupTimeline.planningPeriods
  );

  const timelineData = useSelector(
    (state: any) => state.vehicleConfiguration.vehicleTimelineData
  );

  let planningPeriodVal = {
    primary: "",
    secondary: "",
  };
  const [selectedDiscipline, setSelectedDiscipline] = useState("");
  const [selectedMarket, setSelectedMarket] = useState("");
  const [selectedPlanningPeriod, setSelectedPlanningPeriod] =
    useState(planningPeriodVal);

  const disciplineChange = (event: SelectChangeEvent) => {
    setSelectedDiscipline(event.target.value);
    setSelectedMarket("");
    setSelectedPlanningPeriod(planningPeriodVal);
    dispatch(setMarkets([]));
    dispatch(getMarkets(event.target.value));
  };

  const marketChange = (event: SelectChangeEvent) => {
    setSelectedMarket(event.target.value);
    setSelectedPlanningPeriod(planningPeriodVal);
    dispatch(getPlanningPeriods(selectedDiscipline, event.target.value));
    dispatch(setVehicleConfigurations({}));
  };

  const planningPeriodsChange = (primaryPP: string, secondaryPP: string) => {
    setSelectedPlanningPeriod({ primary: primaryPP, secondary: secondaryPP });
  };

  const getTimelineData = () => {
    const data: any = {
      disciplineId: selectedDiscipline,
      marketId: selectedMarket,
      planningPeriod: [],
    };
    if (selectedPlanningPeriod.primary)
      data.planningPeriod.push(selectedPlanningPeriod.primary);
    if (selectedPlanningPeriod.secondary)
      data.planningPeriod.push(selectedPlanningPeriod.secondary);

    dispatch(fetchVehicleGroupDetails(data));
  };

  useEffect(() => {
    dispatch(getDisciplines());
  }, []);
  return (
    <div className="vehicle-group-layout">
      <div className="select-box">
        <FormControl style={{ marginLeft: "0px" }} sx={{ m: 1, minWidth: 250 }}>
          <InputLabel> {langTranslate("discipline")}</InputLabel>
          <Select
            value={selectedDiscipline}
            label={langTranslate("discipline")}
            onChange={disciplineChange}
          >
            {disciplines.map((discipline: any) => (
              <MenuItem key={discipline.id} value={discipline.id}>
                {translateObject(discipline.name)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, minWidth: 250 }}>
          <InputLabel> {langTranslate("market")}</InputLabel>
          <Select
            value={selectedMarket}
            label={langTranslate("market")}
            onChange={marketChange}
          >
            {markets.map((market: any) => (
              <MenuItem key={market.id} value={market.id}>
                {translateObject(market.name)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      {/* <Typography sx={{ textAlign: "left", padding: "10px 0px" }}>
        {" "}
        {langTranslate("timeline_info")}{" "}
      </Typography> */}
      {selectedDiscipline && selectedMarket && planningPeriods ? (
        <div className="filter-refresh-slider">
          <div className="filter-refresh">
            {selectedPlanningPeriod.primary ? (
              <Button onClick={getTimelineData} variant="contained">
                <RefreshIcon />
              </Button>
            ) : (
              <Button disabled variant="contained">
                <RefreshIcon />
              </Button>
            )}
          </div>

          <div className="tmy-slider">
            <Stack>
              <Carousels
                items={planningPeriods}
                onItemSelect={planningPeriodsChange}
              />
            </Stack>
          </div>
        </div>
      ) : (
        ""
      )}

      {selectedDiscipline &&
      selectedMarket &&
      timelineData &&
      Object.keys(timelineData).length ? (
        <div className="timeline-box">
          <Timeline data={timelineData} />
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default VehicleGroupTimeline;
