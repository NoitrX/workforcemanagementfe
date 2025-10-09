import { Button } from "@heroui/react";
import { Link } from "react-router";
import InputGroup from "~/components/InputGroup";

function login() {
  return (
    <>
      <div className="flex flex-col gap-8 w-full items-center px-4 py-32 lg:py-16 lg:px-16">
        <img
          className="w-64"
          src="/assets/images/logo-light.svg"
          alt=""
        />
        <div className="bg-white w-full rounded-md border border-gray-400/20 flex flex-col items-center p-8">
          <h4 className="text-2xl font-bold">Sign In</h4>
          <p className="text-gray-400 text-[14px] text-center mt-2">
            Welcome Back! Please Enter Your Details
          </p>

          <form action="" className="w-full">
            <InputGroup
              name="email"
              type="text"
              label="Email"
              placeholder="guest@gmail.com"
            />
            <InputGroup
              name="password"
              type="password"
              label="Password"
              placeholder="*****"
            />

            <div className="flex justify-end">
              <Link
                to="#"
                className="font-semibold hover:text-cyan-500 cursor-pointer text-gray-500 mt-4 text-[12px]"
              >
                Forgot Password?
              </Link>
            </div>
            <Button className="w-full bg-cyan-500 py-2 font-semibold rounded-md text-white mt-5 hover:bg-cyan-300 duration-200">
              {" "}
              Signin
            </Button>

            <hr className="w-full mt-8 border border-gray-200" />

            <div className="flex justify-center mt-4 items-center">
              <p className="text-gray-500 text-[14px]">
                Tidak Punya Akun ?{" "}
                <a
                  href="#"
                  className=" hover:underline font-semibold text-cyan-500"
                >
                  Daftar
                </a>{" "}
              </p>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default login;
