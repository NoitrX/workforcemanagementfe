import { Button } from "@heroui/react";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import HeaderAuth from "~/components/HeaderAuth";
import InputGroup from "~/components/InputGroup";
import { useAlert } from "~/context/AlertContext";
import { useAuth } from "~/context/AuthContext";

function Login() {
  let navigate = useNavigate();
  const { login } = useAuth();
  const {showAlert} = useAlert();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Error State
  const [errors, setErrors] = useState({ email: "", password: "" });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    // Validation
    const newErrors = { email: "", password: "" };
    if (!formData.email || formData.email == "") {
      newErrors.email = "Email Is Required!";
    }

    if (!formData.password || formData.password == "") {
      newErrors.password = "Password Is Required!";
    }

    setErrors(newErrors);
    if (newErrors.email || newErrors.password) {
      return;
    }
    try {
      await login(formData.email, formData.password);
      navigate("/");
    } catch (error) {
      showAlert({
        title : "Login Failed",
        description: "Invalid Credentials!",
        color: "danger",
        variant: "faded"
      })
    }
  };
  return (
    <>
      <div className="flex flex-col gap-8 w-full items-center px-4 py-32 lg:py-16 lg:px-16">
        <img className="w-64" src="/assets/images/logo-light.svg" alt="" />
        <div className="bg-white w-full rounded-md border border-gray-400/20 flex flex-col items-center p-8">
          <HeaderAuth
            header="Sign In"
            description={"Welcome Back! Please Enter Your Details"}
          />
          <form onSubmit={handleSubmit} className="w-full">
            <div className="flex flex-col gap-1">
              <InputGroup
                name="email"
                type="text"
                value={formData.email}
                onChange={handleChange}
                label="Email"
                placeholder="guest@gmail.com"
                error={errors.email}
              />
              {errors.email && <p className="text-xs text-red-500">{errors.email}</p> }
            </div>

            <div className="flex flex-col gap-3">
              <InputGroup
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                label="Password"
                placeholder="*****"
                error={errors.password}
              />
              {errors.password && <p className="text-xs text-red-500">{errors.password}</p> }
            </div>

            <div className="flex justify-end">
              <Link
                to="#"
                className="font-semibold hover:text-cyan-500 cursor-pointer text-gray-500 mt-4 text-[12px]"
              >
                Forgot Password?
              </Link>
            </div>
            <Button
              type="submit"
              className="w-full bg-cyan-500 py-2 font-semibold rounded-md text-white mt-5 hover:bg-cyan-300 duration-200"
            >
              {" "}
              Signin
            </Button>

            <hr className="w-full mt-8 border border-gray-200" />

            <div className="flex justify-center mt-4 items-center">
              <p className="text-gray-500 text-[14px]">
                Not Have An Account ?{" "}
                <a
                  href="#"
                  className=" hover:underline font-semibold text-cyan-500"
                >
                  Register
                </a>{" "}
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
