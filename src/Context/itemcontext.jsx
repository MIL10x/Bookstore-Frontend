import { useContext, createContext, useReducer } from "react";
import { cartreducer } from "../Reducer/CartReducer";

const intailstate = {
  a: [],
};

const itemContext = createContext(intailstate);

export function Cartprovoider({ children }) {
  const [state, dispatch] = useReducer(cartreducer, intailstate);
  const addtodcart = (data) => {
    const ifdatapresent = state.a.some((a) => a.id == data.id);
    if (!ifdatapresent) {
      const updatedcart = [...state.a, data];
      dispatch({
        type: "ADD_DATA",
        payload: {
          Add: updatedcart,
        },
      });
    }
  };

  const removefromcart = (data) => {
    const updatedarray = state.a.filter((a) => a.id !== data);
    console.log(updatedarray, "array");
    console.log("delete");
    dispatch({
      type: "DELETE_DATA",
      payload: {
        delete: updatedarray,
      },
    });
  };

  const value = {
    data: state.a,
    addtodcart,
    removefromcart,
  };

  return (
    <itemContext.Provider value={value}> {children} </itemContext.Provider>
  );
}

export const usecontexts = () => {
  const cartcontext = useContext(itemContext);
  return cartcontext;
};
