import { ActionTypes } from "../constants/action-types";

const intialState = {
  configurationList: [],
  selectedConfiguration: {},
  markets: [],
  attributes: [],
  details: [],
};

export const groupConfigReducer = (
  state: any = intialState,
  { type, payload }: any
) => {
  switch (type) {
    case ActionTypes.SET_GROUP_CONFIGURATIONS:
      return { ...state, configurationList: payload };
    case ActionTypes.SELECTED_GROUP_CONFIGURATION:
      return { ...state, selectedConfiguration: payload };
    case ActionTypes.GET_GROUP_MARKETS:
      return { ...state, markets: payload };
    case ActionTypes.GET_ATTRIBUTES:
      return { ...state, attributes: payload };
    case ActionTypes.GET_GROUP_DETAILS:
      return { ...state, details: payload };
    default:
      return state;
  }
};
