import React from "react";
import type { FooterAuthInterface } from "~/interfaces/FooterAuthInterface";

export default function FooterAuth({text, to, url} : FooterAuthInterface) {
  return (
    <div className="flex justify-center mt-4 items-center">
      <p className="text-gray-500 text-[14px]">
        {text}
        <a href={url} className=" hover:underline font-semibold text-cyan-500">
          {to}
        </a>
      </p>
    </div>
  );
}
