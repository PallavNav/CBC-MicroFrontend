import { combineReducers } from "redux";
import { groupConfigReducer } from "./groupConfigReducer";
import { familyConfigReducer } from "./familyConfigReducer";
import { disciplineReducer } from "./disciplineReducer";
import { vehicleGroupTimelineReducer } from "./vehicleGroupTimelineReducer";
import { vehicleConfigReducer } from './vehicleConfigReducer';

const reducers = combineReducers({
    groupConfiguration : groupConfigReducer,
    familyConfiguration : familyConfigReducer,
    discipline : disciplineReducer,
    vehicleGroupTimeline : vehicleGroupTimelineReducer,
    vehicleConfiguration :vehicleConfigReducer
});

export default reducers;