import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
const LoginPageComponent = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [count, setCounter] = useState(false);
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
      const data = await axios.get("http://localhost:29000/userDetails");
      // console.log("Data is:", data);
      if (data.data.success) {
        setData(data.data.data);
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
        setCounter(!count);
      } else {
        toast.error("Issue");
      }
    } catch (error) {
      toast.error("Issue");
    }
    // console.log("I am getting issues over ");
    // toast.success("successfully created");
  }
  async function deleteNotesFunction(id) {
    try {
      const deleteNotes = await axios.delete(
        `http://localhost:29000/deleteApi/${id}`,
      );
      if (deleteNotes.data.success) {
        toast.success("Data deleted successfully");
        setCounter(!count);
      }
    } catch (error) {
      toast.error("Issue:", error);
    }
  }
  useEffect(() => {
    fetchAllDetails();
  }, [count]);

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
      {data?.map((item, index) => {
        return (
          <div key={item._id}>
            <p>Name: {item.name}</p>
            <button
              onClick={() => {
                deleteNotesFunction(item._id);
              }}
            >
              Delete
            </button>
            <button
              onClick={() => {
                // (index + 1);
                navigate(`/login-component/${item._id}`);
              }}
            >
              View details
            </button>
          </div>
        );
      })}
    </div>
  );
};
export default LoginPageComponent;
