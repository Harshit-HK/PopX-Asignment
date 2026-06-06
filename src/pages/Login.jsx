import React from "react";
import { useNavigate } from "react-router-dom";
import LoginInputField from "../components/LoginInputField";
import Button from "../components/Button";
import PageTransition from "../components/PageTransition";

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/profile");
  };
  return (
    <PageTransition>
      <div className="">
        <div className="p-6">
          <h2 className="pt-6 text-[28px] font-medium mb-3 w-[260px] leading-[42px] ">
            Signin to your PopX account
          </h2>
          <p className="text-gray-500 text-lg leading-7 mb-9 w-[280px]">
            {" "}
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <LoginInputField type={"email"} label={"Email Address"} />

              <LoginInputField type={"password"} label={"Password"} />
            </div>

            <button
              type="submit"
              className="w-full bg-[#cccccc] text-white text-lg p-3 mt-[14px] rounded-md font-semibold"
            >
              Login
            </button>

            <Button />
          </form>
        </div>
      </div>
    </PageTransition>
  );
};

export default Login;
