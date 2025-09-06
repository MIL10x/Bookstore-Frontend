export const cartreducer = (state, action) => {
  const { type, payload } = action;

  switch (type) {
    case "ADD_DATA":
      return { ...state, a: payload.Add };
    case "DELETE_DATA":
      return { ...state, a: payload.delete };
  }
};
