import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
const LoginPageComponent = () => {
  const [data, setData] = useState(null);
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
  async function fetchAllDetails() {
    try {
      const data = await axios("http://localhost:29000/userDetails");
      if (data.data.success) {
        setData(data.data);
      }
    } catch (e) {
      toast.error("I have got few issues over here");
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:29000/createUser", {
        email: formData.email,
        name: formData.name,
        age: formData.age,
      });

      if (response.data?.success) {
        toast.success("successfully created");
      } else {
        toast.error("Issue");
      }
    } catch (error) {
      toast.error("Issue");
    }
    // console.log("I am getting issues over ");
    // toast.success("successfully created");
  }
  useEffect(() => {
    fetchAllDetails();
  }, []);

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
      <h1>Datas</h1>
      {data?.map?.((item, index) => {
        return <div key={index}>{item}</div>;
      })}
    </div>
  );
};
export default LoginPageComponent;
