import { ActionTypes } from "../constants/action-types";
import { vehicleServices, displineServices } from "../apis/apiStore";

export const getDisciplines = () => async (dispatch: any) => {
  const response = await displineServices.get("?groupConfig=true");
  dispatch(setDisciplines(response.data));
};

export const getMarkets = (disciplineId: any) => async (dispatch: any) => {
  const response = await displineServices.get(
    "/markets?groupConfig=true&disciplineId=" + disciplineId
  );
  dispatch(setMarkets(response.data));
};

export const getPlanningPeriods =
  (disciplineId: any, marketId: any) => async (dispatch: any) => {
    const response = await vehicleServices.get(
      "/timelines?disciplineId=" + disciplineId + "&marketId=" + marketId
    );
    let items: any = [];
    response.data.map((item: any) => {
      items.push(item.modelYearLabel);
    });
    dispatch(setPlanningPeriods(items));
  };

export const setDisciplines = (list: any) => {
  return {
    type: ActionTypes.GET_GROUP_TIMLINE_DISCIPLINES,
    payload: list,
  };
};
export const setMarkets = (list: any) => {
  return {
    type: ActionTypes.GET_GROUP_TIMLINE_MARKETS,
    payload: list,
  };
};

export const setPlanningPeriods = (list: any) => {
  return {
    type: ActionTypes.GET_PLANNING_PERIODS,
    payload: list,
  };
};
