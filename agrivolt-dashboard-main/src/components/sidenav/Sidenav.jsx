import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import agent from "../../assets/sidenav/agent.png";
import contactus from "../../assets/sidenav/contactus.png";
import ContactUsForm from "../contactus/ContactUs";
import { BotMessageSquare, LayoutDashboard, Wrench, Brain, Leaf } from "lucide-react";

export const DashboardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="15"
    viewBox="0 0 16 15"
    fill="none"
  >
    <g clipPath="url(#clip0_68_1589)">
      <path
        d="M8.16191 3.58698C8.11829 3.54874 8.06026 3.5274 7.9999 3.5274C7.93954 3.5274 7.88151 3.54874 7.83789 3.58698L2.44434 8.30815C2.42143 8.32823 2.40321 8.35236 2.39077 8.37907C2.37833 8.40579 2.37194 8.43454 2.37197 8.46358L2.37109 12.8946C2.37109 13.1224 2.46987 13.3409 2.64568 13.502C2.8215 13.6631 3.05995 13.7536 3.30859 13.7536H6.12402C6.24834 13.7536 6.36757 13.7084 6.45548 13.6278C6.54339 13.5473 6.59277 13.438 6.59277 13.3241V9.67321C6.59277 9.61625 6.61747 9.56162 6.66142 9.52135C6.70537 9.48107 6.76499 9.45845 6.82715 9.45845H9.1709C9.23306 9.45845 9.29267 9.48107 9.33662 9.52135C9.38058 9.56162 9.40527 9.61625 9.40527 9.67321V13.3241C9.40527 13.438 9.45466 13.5473 9.54256 13.6278C9.63047 13.7084 9.7497 13.7536 9.87402 13.7536H12.6883C12.9369 13.7536 13.1754 13.6631 13.3512 13.502C13.527 13.3409 13.6258 13.1224 13.6258 12.8946V8.46358C13.6258 8.43454 13.6194 8.40579 13.607 8.37907C13.5945 8.35236 13.5763 8.32823 13.5534 8.30815L8.16191 3.58698Z"
        fill="white"
      />
      <path
        d="M14.8821 7.42277L12.6907 5.50176V2.58669C12.6907 2.47278 12.6413 2.36353 12.5534 2.28298C12.4655 2.20243 12.3463 2.15718 12.222 2.15718H10.8157C10.6914 2.15718 10.5722 2.20243 10.4843 2.28298C10.3964 2.36353 10.347 2.47278 10.347 2.58669V3.44572L8.65011 1.95906C8.49132 1.81195 8.25518 1.72766 8.00001 1.72766C7.74571 1.72766 7.51016 1.81195 7.35138 1.95933L1.11993 7.42223C0.937706 7.5833 0.914855 7.84825 1.08068 8.02275C1.12232 8.06679 1.1733 8.10261 1.23053 8.12802C1.28776 8.15344 1.35003 8.16792 1.41356 8.17058C1.47709 8.17324 1.54054 8.16403 1.60006 8.14351C1.65958 8.12298 1.71392 8.09158 1.75978 8.0512L7.83888 2.72843C7.88249 2.6902 7.94053 2.66886 8.00089 2.66886C8.06125 2.66886 8.11928 2.6902 8.1629 2.72843L14.2426 8.0512C14.3321 8.1299 14.4521 8.17284 14.5762 8.17063C14.7002 8.16841 14.8183 8.12122 14.9044 8.03939C15.0843 7.86866 15.0693 7.58679 14.8821 7.42277Z"
        fill="white"
      />
    </g>
    <defs>
      <clipPath id="clip0_68_1589">
        <rect
          width="15"
          height="13.7445"
          fill="white"
          transform="translate(0.5 0.867859)"
        />
      </clipPath>
    </defs>
  </svg>
);

const Sidenav = () => {
  const location = useLocation();
  const [isContactUsOpen, setIsContactUsOpen] = useState(false); // State for popup
  const isActive = (path) => location.pathname === path;

  // const navItems = [
  //   { path: "/", label: "Dashboard", icon: <DashboardIcon /> },
  //   { path: "/agent", label: "Avot AI", icon: <img src={agent} alt="Agent" /> },
  //   {
  //     path: "#",
  //     label: "Contact us",
  //     icon: <img src={contactus} alt="Contact Us" />,
  //     onClick: () => setIsContactUsOpen(true), // Show popup
  //   },
  // ];
  const navItems = [
    { path: "/", label: "Dashboard", icon: <LayoutDashboard /> },
    { path: "/ai-analyses", label: "AI Analyses", icon: <Brain /> },
    { path: "/carbon-footprint", label: "Carbon Footprint", icon: <Leaf /> },
    { path: "/agent", label: "Avot AI", icon: <BotMessageSquare /> },
    {
      path: "#",
      label: "Contact us",
      icon: <Wrench />,
      onClick: () => setIsContactUsOpen(true), // Show popup
    },
  ];

  return (
    <>
      <div className="w-full h-[100vh] rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
        <div className="flex flex-col items-center p-6 gap-6">
          <div className="flex flex-col items-center gap-4">
            <img
              src="../iconlogo.png"
              alt="Small Logo"
              className="block md:hidden w-12 h-12"
            />
            <img src="../logo.png" alt="Logo" className="hidden md:block w-32 h-auto" />
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          </div>
        </div>

        <div className="flex flex-col items-center px-4">
          <nav className="flex flex-col space-y-2 w-full">
            {navItems.map(({ path, label, icon, onClick }) => (
              <Link
                key={label}
                to={path !== "#" ? path : undefined}
                onClick={onClick}
                className={`group flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive(path)
                    ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-white border border-green-500/30 shadow-lg shadow-green-500/10"
                    : "text-white/70 hover:text-white hover:bg-white/10 hover:border-white/20 border border-transparent"
                }`}
              >
                <div
                  className={`flex-shrink-0 p-2 rounded-xl transition-all duration-300 ${
                    isActive(path)
                      ? "bg-gradient-to-r from-green-500/30 to-emerald-500/30"
                      : "bg-white/10 group-hover:bg-white/20"
                  }`}
                >
                  <div className={`transition-colors duration-300 ${
                    isActive(path) ? "text-green-400" : "text-white/70 group-hover:text-white"
                  }`}>
                    {icon}
                  </div>
                </div>
                <span className="hidden md:block text-sm font-medium transition-colors duration-300">
                  {label}
                </span>
                {isActive(path) && (
                  <div className="ml-auto w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                )}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {isContactUsOpen && (
        <ContactUsForm onClose={() => setIsContactUsOpen(false)} />
      )}
    </>
  );
};

export default Sidenav;
