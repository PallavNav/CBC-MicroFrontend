import { ActionTypes } from "../constants/action-types";

const intialState = {
  disciplines: [],
  markets : [],
  planningPeriods : []
};

export const vehicleGroupTimelineReducer = (
  state: any = intialState,
  { type, payload }: any
) => {
  
  switch (type) {
    case ActionTypes.GET_GROUP_TIMLINE_DISCIPLINES:
      return { ...state, disciplines: payload };
    case ActionTypes.GET_GROUP_TIMLINE_MARKETS:
      return { ...state, markets: payload };
      case ActionTypes.GET_PLANNING_PERIODS:
        return { ...state, planningPeriods: payload };
    default:
      return state;
  }
};
