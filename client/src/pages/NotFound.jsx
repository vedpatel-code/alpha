import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      
      <div className="text-center flex flex-col items-center">
        
        <h1 className="text-5xl md:text-7xl font-extrabold bg-gradient-to-r from-white via-gray-300 to-gray-600 bg-clip-text text-transparent">
          404
        </h1>

        <p className="text-xl md:text-3xl font-semibold text-white mt-3">
          Page Not Found
        </p>

        <div className="h-[2px] w-48 md:w-72 rounded-full bg-gradient-to-r from-transparent via-gray-500 to-transparent my-6"></div>

        <p className="text-gray-400 text-sm md:text-lg max-w-md leading-relaxed">
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>

        <Link
          to="/"
          className="group mt-10 flex items-center gap-2 bg-white text-black px-7 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all duration-300 active:scale-95 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
        >
          Back to Home

          <svg
            className="group-hover:translate-x-1 transition-transform duration-300"
            width="22"
            height="22"
            viewBox="0 0 22 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4.583 11h12.833m0 0L11 4.584M17.416 11 11 17.417"
              stroke="black"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;