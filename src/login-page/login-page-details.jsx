import react, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
const LoginPageDetails = () => {
  const { id } = useParams();
  const [userDetails, setUserDetails] = useState(null);
  const fetchUserDetails = async () => {
    try {
      console.log("Id data:", id);
      const getUserDetails = await axios.get(
        `http://localhost:29000/getUserFullDetails/${id}`,
        // {
        //   params: {
        //     id: id,
        //   },
        // },
      );
      console.log("Get User details:", getUserDetails);
      setUserDetails(getUserDetails.data);
    } catch (e) {
      console.log("Error", e);
    }
  };
  useEffect(() => {
    fetchUserDetails();
  }, []);
  return (
    <div>
      <h1>Hello world{id}</h1>
    </div>
  );
};
export default LoginPageDetails;
