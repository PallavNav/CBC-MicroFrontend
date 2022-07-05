import { ActionTypes } from "../constants/action-types";
import { vehicleServices } from "../apis/apiStore";

export const fetchVehicleGroupDetails =
  (data: any) => async (dispatch: any) => {
    //try {
    // const response = await vehicleServices.post("/groups", data);
    let data = {
      timeline: [
        {
          planningPeriod: "22/2",
          code: "803+053",
          technicalModelYears: [
            {
              name: "22/2-1",
              steeringCode: "090",
            },
            {
              name: "22/2-2",
              steeringCode: "091",
            },
            {
              name: "22/2-3",
              steeringCode: "092",
            },
            {
              name: "22/2-4",
              steeringCode: "093",
            },
          ],
        },
        {
          planningPeriod: "23/1",
          code: "804+054",
          technicalModelYears: [
            {
              name: "23/1-1",
              steeringCode: "090",
            },
            {
              name: "23/1-2",
              steeringCode: "091",
            },
            {
              name: "23/1-3",
              steeringCode: "092",
            },
            {
              name: "23/1-4",
              steeringCode: "093",
            },
          ],
        },
      ],
      groups: [
        {
          attribute: {
            modelSeries: "206",
            body: "S",
          },

          technicalModelYear: {
            "22/2": {
              mvvs: {
                count: "120",
              },
            },
            "22/2-1": {
              mvvs: {
                count: "120",
              },
            },
            "22/2-2": {
              mvvs: {
                count: "180",
              },
            },
            "22/2-3": {
              mvvs: {
                count: "220",
              },
            },
            "22/2-4": {
              mvvs: {
                count: "200",
              },
            },
            "22/3": {
              mvvs: {
                count: "120",
              },
            },
            "22/3-1": {
              mvvs: {
                count: "120",
              },
            },
            "22/3-2": {
              mvvs: {
                count: "180",
              },
            },
            "22/3-3": {
              mvvs: {
                count: "220",
              },
            },
            "22/3-4": {
              mvvs: {
                count: "200",
              },
            },
          },
        },
        {
          attribute: {
            modelSeries: "117",
            body: "W",
          },

          technicalModelYear: {
            "22/2": {
              mvvs: {
                count: "120",
              },
            },
            "22/2-1": {
              mvvs: {
                count: "120",
              },
            },
            "22/2-2": {
              mvvs: {
                count: "180",
              },
            },
            "22/2-3": {
              mvvs: {
                count: "220",
              },
            },
            "22/2-4": {
              mvvs: {
                count: "200",
              },
            },
            "22/3": {
              mvvs: {
                count: "120",
              },
            },
            "22/3-1": {
              mvvs: {
                count: "120",
              },
            },
            "22/3-2": {
              mvvs: {
                count: "180",
              },
            },
            "22/3-3": {
              mvvs: {
                count: "220",
              },
            },
            "22/3-4": {
              mvvs: {
                count: "200",
              },
            },
          },
        },
      ],
    };
    dispatch(setVehicleConfigurations(data));
    //}
    //catch(err){
    //console.log("error In vehicle config"+err)
  };

// export const fetchVehicleGroupDetails =
//   (data: any) => async (dispatch: any) => {
//     try {
//       const response = await vehicleServices.post("/groups", data);
//       console.log(JSON.stringify(response.data));
//       dispatch(setVehicleConfigurations(response.data));
//     } catch (err) {
//       console.log("error In vehicle config" + err);
//     }
//   };

export const setVehicleConfigurations = (vehicleTimelineData: any) => {
  return {
    type: ActionTypes.GET_VEHICLE_GROUPS_TIMELINE,
    payload: vehicleTimelineData,
  };
};
