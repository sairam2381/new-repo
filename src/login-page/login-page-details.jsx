import react from "react";
import { useParams } from "react-router";
const LoginPageDetails = () => {
  const { id } = useParams();
  return (
    <div>
      <h1>Hello world{id}</h1>
    </div>
  );
};
export default LoginPageDetails;
