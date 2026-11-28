import { useReducer } from "react";
import type { game } from "../types/game";
import type { formDispatchAction } from "../types/formDispatchAction";

export default function useEditForm() {
  const [game, formDispatch] = useReducer(reducer, {
    title: null,
    status: null,
    platform: null,
    played_day: null,
    played_month: null,
    played_year: null,
    comments: null,
    rating: null,
    favourite: false,
  });

  function reducer(state: game, action: formDispatchAction) {
    switch (action.field) {
      case "title": {
        return {
          ...state,
          title: action.value,
        };
      }
      case "status": {
        return {
          ...state,
          status: action.value,
        };
      }
      case "platform": {
        return {
          ...state,
          platform: action.value,
        };
      }
      case "played_day": {
        return {
          ...state,
          played_day: action.value,
        };
      }
      case "played_month": {
        return {
          ...state,
          played_month: action.value,
        };
      }
      case "played_year": {
        return {
          ...state,
          played_year: action.value,
        };
      }
      case "comments": {
        return {
          ...state,
          comments: action.value,
        };
      }
      case "rating": {
        return {
          ...state,
          rating: action.value,
        };
      }
      case "favourite": {
        return {
          ...state,
          favourite: action.value,
        };
      }
      case "reset": {
        return {
          title: null,
          status: null,
          platform: null,
          played_day: null,
          played_month: null,
          played_year: null,
          comments: null,
          rating: null,
          favourite: false,
        };
      }
    }
  }

  return { game, formDispatch };
}
