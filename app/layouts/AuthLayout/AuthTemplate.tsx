import { Outlet } from "react-router";

function AuthTemplate() {
  return (
    <div className="bg-blue-50/50 min-h-screen">
      <main className="w-full grid grid-cols-1 lg:grid-cols-2">
        <div className="w-full">
          <div className="flex flex-col justify-center items-center w-full px-4 py-16 sm:px-8 lg:px-16">
            <Outlet />
          </div>
        </div>

        <div className="hidden lg:block w-full">
          <img
            className="h-screen w-full object-cover"
            src="/assets/images/auth_image.jpg"
            alt="Authentication"
          />
        </div>
      </main>
    </div>
  );
}

export default AuthTemplate;
