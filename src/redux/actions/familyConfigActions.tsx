import { ActionTypes } from "../constants/action-types";
import { displineServices } from "../apis/apiStore";




export const fetchFamilyConfigurations =
  (disciplineId: any) => async (dispatch: any) => {
    const response = await displineServices.get(
      "/families?disciplineId=" + disciplineId
    );
    dispatch(setFamilyConfigurations(response.data));
  };

export const setFamilyConfigurations = (configurationlist: any) => {
  return {
    type: ActionTypes.SET_FAMILY_CONFIGURATIONS,
    payload: configurationlist,
  };
};

export const setSelectedFamilyConfiguration = (configuration: any) => {
  return {
    type: ActionTypes.SELECTED_FAMILY_CONFIGURATION,
    payload: configuration,
  };
};

export const getMarkets = () => async (dispatch: any) => {
  const response = await displineServices.get("/markets");
  dispatch({
    type: ActionTypes.GET_MARKETS,
    payload: response.data,
  });
};
export const getFamilyDetails = (familyId: any) => async (dispatch: any) => {
  const response = await displineServices.get("/family?familyId=" + familyId);
  dispatch({
    type: ActionTypes.GET_FAMILY_DETAILS,
    payload: response.data,
  });
};

export const getDZFeatures = (disciplineId:any, location:any) => async (dispatch: any) => {
  let language:any = localStorage.getItem("i18nextLng")

  const response = await displineServices.get("/dzFeatures?disciplineId=" + disciplineId + "&location=" + location);
  const items:any = [];
  response.data.map((e:any)=>{
    items.push(e.name[language]);
  })
  dispatch(setDZFeatures(items))
}

export const setDZFeatures = (list:any) => async (dispatch: any) => {
  dispatch({
    type: ActionTypes.GET_DZ_FEATURES,
    payload: list,
  });
}