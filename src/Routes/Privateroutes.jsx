import { isAuthed } from "../utils/common";
import { Navigate } from "react-router-dom";

const Privateroutes = ({ children }) => {
  if (!isAuthed()) {
    setTimeout(() => {
      return <Navigate to="/login" replace />;
    }, 800);
  }
  return children;
};

export default Privateroutes;
