import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import background from '../Components/Asset/Untitled design.png';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; 

const Login = () => {
  const [formData, setFormData] = useState({ userName: '', password: '' });
  const [users, setUsers] = useState([]); 
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get('http://localhost:3500/users'); 
        setUsers(response.data.users || []); 
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        toast.error("Failed to fetch user data", {
          position: "top-right",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!users || users.length === 0) {
      toast.error("User data not loaded yet", {
        position: "top-right",
      });
      return;
    }

    const user = users.find(
      (user) =>
        user.name.toLowerCase() === formData.userName.toLowerCase() &&
        user.password.toLowerCase() === formData.password.toLowerCase()
    );

    if (user) {
      toast.success("Login successful!", {
        position: "top-right",
      });
      setTimeout(() => {
        navigate("/Home", { state: { user } });
      }, 3000);
    } else {
      toast.error("Invalid username or password", {
        position: "top-right",
      });
    }
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  return (
    <div className='background'>
      <img src={background} height={'725px'} width={'1536px'} alt="Background" />
      <div className='container'>
        {loading ? (
          <p>Loading user data...</p>
        ) : (
          <form onSubmit={handleLogin}>
            <input
              type='text'
              id='userName'
              value={formData.userName}
              onChange={handleChange}
              placeholder='Enter the username'
            />
            <input
              type='password'
              id='password'
              value={formData.password}
              onChange={handleChange}
              placeholder='Enter the password'
            />
            <button type='submit'>Login</button>
          </form>
        )}
        <ToastContainer />
      </div>
    </div>
  );
};

export default Login;
