import { Home, ChevronLeft, ChevronRight } from "lucide-react";
import MobileFrame from "../components/MobileFrame";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="h-full flex flex-col justify-between px-6 py-8 bg-white">

        <div className="mt-10">
          <h1 className="text-[22px] font-semibold font-sans text-gray-900">
            Signin to your <br /> PopX account
          </h1>
          <p className="text-sm text-gray-500 mt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>

          <div className="mt-8 space-y-5">
            <div className="relative">
              <label className="text-sm text-violet-500 block mb-1 absolute -top-2 left-3 bg-white px-1 ">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email address"
                className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none"
              />
            </div>
            <div className="relative">
              <label className="text-sm text-violet-500 block mb-1 absolute -top-2 left-3 bg-white px-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none"
              />
            </div>
            <Link

            to="/account">
            <button
           
              className="w-full py-3 bg-gray-300 text-white rounded-lg font-medium cursor-not-allowed"
            >
                 Login
            </button>
              
             
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between text-gray-400">
          <button
            type="button"
            aria-label="Go back"
            onClick={() => navigate(-1)}
            className="p-1"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            aria-label="Go home"
            onClick={() => navigate("/")}
            className="p-1"
          >
            <Home size={22} />
          </button>
          <button
            type="button"
            aria-label="Go forward"
            onClick={() => navigate(1)}
            className="p-1"
          >
            <ChevronRight size={22} />
          </button>
        </div>

      </div>
    </MobileFrame>
  );
};

export default Login;