import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const LoginPageComponent = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
  });
  const changeEvent = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    // e.preventDefault();

    // try {
    //   const response = await axios.post("http://localhost:29000/createUser", {
    //     email: formData.email,
    //     name: formData.name,
    //     age: formData.age,
    //   });

    //   if (response.data?.success) {
    //     toast.update(toastId, {
    //       render: "Data submitted successfully",
    //       type: "success",
    //       isLoading: false,
    //       autoClose: 3000,
    //     });
    //   } else {
    //     toast.update(toastId, {
    //       render: response.data?.message || "Could not submit the data.",
    //       type: "error",
    //       isLoading: false,
    //       autoClose: 5000,
    //     });
    //   }
    // } catch (error) {
    //   toast.update(toastId, {
    //     render:
    //       error.response?.data?.message ||
    //       "Could not submit the data. Check that the server is running.",
    //     type: "error",
    //     isLoading: false,
    //     autoClose: 5000,
    //   });
    // }
    console.log("I am getting issues over ");
    toast.success("successfully created");
  };
  return (
    <div>
      <h2>Login page component</h2>
      <form onSubmit={handleSubmit}>
        <label>Email:</label>
        <input type="email" name="email" onChange={changeEvent} />
        <label>Name:</label>
        <input type="text" name="name" onChange={changeEvent} />
        <label>Number:</label>
        <input type="number" name="age" onChange={changeEvent} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
export default LoginPageComponent;
