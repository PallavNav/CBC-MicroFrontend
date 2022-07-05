import { ActionTypes } from "../constants/action-types";

const intialState = {
  configurationList: [],
  selectedConfiguration: {},
  markets: [],
  details: [],
  dzFeatures: []
};

export const familyConfigReducer = (
  state: any = intialState,
  { type, payload }: any
) => {
  switch (type) {
    case ActionTypes.SET_FAMILY_CONFIGURATIONS:
      return { ...state, configurationList: payload };
    case ActionTypes.SELECTED_FAMILY_CONFIGURATION:
      return { ...state, selectedConfiguration: payload };
    case ActionTypes.GET_MARKETS:
      return { ...state, markets: payload };
    case ActionTypes.GET_FAMILY_DETAILS:
      return { ...state, details: payload };
    case ActionTypes.GET_DZ_FEATURES:
      return {...state, dzFeatures: payload};
    default:
      return state;
  }
};
