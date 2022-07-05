import { ActionTypes } from "../constants/action-types";
import {displineServices} from "../apis/apiStore";

export const fetchGroupConfigurations =
  (disciplineId: any) => async (dispatch: any) => {
    const response = await displineServices.get("/groups?disciplineId=" + disciplineId);
    dispatch(setGroupConfigurations(response.data));
  };

export const setGroupConfigurations = (configurationlist: any) => {
  return {
    type: ActionTypes.SET_GROUP_CONFIGURATIONS,
    payload: configurationlist,
  };
};

export const setSelectedGroupConfiguration = (configuration: any) => {
  return {
    type: ActionTypes.SELECTED_GROUP_CONFIGURATION,
    payload: configuration,
  };
};

export const getGroupMarkets = (disciplineId: any) => async (dispatch: any) => {
  const response = await displineServices.get("/markets?disciplineId=" + disciplineId);
  dispatch({
    type: ActionTypes.GET_GROUP_MARKETS,
    payload: response.data,
  });
};

export const getAttributes = () => async (dispatch: any) => {
  const response = await displineServices.get("/attributes");
  dispatch({
    type: ActionTypes.GET_ATTRIBUTES,
    payload: response.data,
  });
};

export const getGroupDetails = (groupId: any) => async (dispatch: any) => {
  const response = await displineServices.get("/group?groupId=" + groupId);
  dispatch({
    type: ActionTypes.GET_GROUP_DETAILS,
    payload: response.data,
  });
};
