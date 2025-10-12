import type HeaderAuthInterface from "~/interfaces/HeaderAuthInterface";

export default function HeaderAuth({header, description} : HeaderAuthInterface) {
  return (
    <div className="text-center">
      <h4 className="text-2xl font-bold">{header}</h4>
      <p className="text-gray-400 text-[14px] text-center mt-2">
        {description}
      </p>
    </div>
  );
}
