import { ActionTypes } from "../constants/action-types";

const intialState = {
  vehicleTimelineData: [],
};

export const vehicleConfigReducer = (
  state: any = intialState,
  { type, payload }: any
) => {
  switch (type) {
    case ActionTypes.GET_VEHICLE_GROUPS_TIMELINE:
      return { ...state, vehicleTimelineData: payload };
    default:
      return state;
  }
};
