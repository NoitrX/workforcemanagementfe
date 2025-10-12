import React, { useState } from "react";
import type InputGroupInterface from "~/interfaces/InputGroupInterface";

function InputGroup({
  label,
  type,
  placeholder,
  name,
  value,
  onChange,
  error,
}: InputGroupInterface) {
  const [isShowed, setIsShowed] = useState(false);

  const togglePassword = () => {
    setIsShowed((prevIsShowed) => !prevIsShowed);
  };

  const borderClasses = error
    ? "border-red-500 focus:border-red-500"
    : "border-gray-300/40 focus:border-cyan-500";

  return (
      <div className="mt-6 flex flex-col gap-2">
        <label htmlFor={name} className="text-sm text-gray-500">
          {label}
        </label>
        <div className="relative">
          <input
            type={name === "password" ? (isShowed ? "text" : "password") : type}
            name={name}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className={`w-full text-sm focus:outline-none block border px-6 py-2.5 rounded-md ${borderClasses}`}
          />
          {name == "password" && (
            <button
              type="button"
              id="togglePassword"
              onClick={togglePassword}
              className="absolute cursor-pointer inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
            >
               <svg
                id="eye-open-icon"
                className={`w-5 h-5 ${isShowed ? "hidden" : ""} `}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.432 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>

              <svg
                id="eye-slashed-icon"
                className={`w-5 h-5 ${isShowed ? "" : "hidden"} `}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243l-4.243-4.243"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
  );
}

export default InputGroup;