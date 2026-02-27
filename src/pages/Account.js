import { Camera, Home as HomeIcon, ChevronLeft, ChevronRight  } from "lucide-react";
import MobileFrame from "../components/MobileFrame";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="h-full flex flex-col bg-white">

        <div className="px-6 py-5 border-b border-gray-200">
          <h1 className="text-[18px] font-medium text-gray-900">
            Account Settings
          </h1>
        </div>

        <div className="px-6 py-6 flex items-start gap-4">
          <div className="relative">
            <img
              src="/max-verstappen-red-bull-racing.webp"
              alt="profile"
              className="w-[72px] h-[72px] rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-[22px] h-[22px] bg-purple-600 rounded-full flex items-center justify-center shadow-sm">
              <Camera size={12} className="text-white" />
            </div>
          </div>

          <div>
            <h2 className="text-[15px] font-medium text-gray-900">Maax Verstappen</h2>
            <p className="text-[13px] text-gray-500 mt-0.5">Max@Redbull.Com</p>
          </div>
        </div>

        <div className="px-6 text-[13px] text-gray-600 leading-5 mt-2">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </div>

        <div className="px-6 my-6">
          <div className="border-t border-dashed border-gray-300"></div>
        </div>

        <div className="flex-1"></div>

        <div className="px-6 mb-8">
          <div className="border-t border-dashed border-gray-300"></div>
        </div>

        <div className="mt-2"></div>

         <div className="px-6 pb-7">
          <div className="flex items-center justify-between text-gray-500">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => navigate(-1)}
              className="p-1"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Go home"
              onClick={() => navigate("/")}
              className="p-1"
            >
              <HomeIcon size={18} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              aria-label="Go forward"
              onClick={() => navigate(1)}
              className="p-1"
            >
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

      </div>
    </MobileFrame>
  );
};

export default Account;