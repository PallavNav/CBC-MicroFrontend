import { ActionTypes } from "../constants/action-types";
import {displineServices} from "../apis/apiStore";

export const fetchDisciplines = () => async (dispatch: any) => {
  const response = await displineServices.get("/");
  dispatch(setDisciplines(response.data));
};

export const setDisciplines = (disciplineList: any) => {
  return {
    type: ActionTypes.SET_DISCIPLINES,
    payload: disciplineList,
  };
};

export const setSelectedDiscipline = (discipline: any) => {
  return {
    type: ActionTypes.SELECTED_DISCIPLINE,
    payload: discipline,
  };
};
