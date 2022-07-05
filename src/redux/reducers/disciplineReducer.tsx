import { ActionTypes } from "../constants/action-types"

const intialState = {
    disciplineList : [],
    selectedDiscipline : {}
}

export const disciplineReducer = (state:any = intialState, { type, payload} : any) => {
    switch (type) {
        case ActionTypes.SET_DISCIPLINES:
            return {...state, disciplineList : payload};
        case ActionTypes.SELECTED_DISCIPLINE:
            return {...state, selectedDiscipline : payload};
        default:
            return state;
    }
}