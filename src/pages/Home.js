import { Link, useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";
import { Home as HomeIcon, ChevronLeft, ChevronRight } from "lucide-react";

const Home=()=> {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="h-full flex flex-col justify-between px-6 py-8 bg-white">

         <div className="flex-1"></div> 

        <div className="mb-6">
          <h1 className="text-xl font-sans font-semibold text-neutral-800">
            Welcome to PopX
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit.
          </p>

          <div className="mt-8 space-y-4">
            <Link
              to="/signup"
              className="block w-full text-center bg-violet-600 text-white py-3 rounded-lg font-medium"
            >
              Create Account
            </Link>

            <Link
              to="/login"
              className="block w-full text-center bg-violet-300 text-black py-3 rounded-lg font-medium"
            >
              Already Registered? Login
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between text-gray-400 mt-6">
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
            <HomeIcon size={22} />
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
}
export default Home