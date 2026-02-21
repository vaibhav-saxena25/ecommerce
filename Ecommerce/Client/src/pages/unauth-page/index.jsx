import { Link } from "react-router-dom";

function Unauthorized() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="text-center space-y-6 max-w-md">
        
        <h1 className="text-7xl font-extrabold tracking-tight text-red-600">
          401
        </h1>

        <h2 className="text-2xl font-semibold text-gray-800">
          Unauthorized Access
        </h2>

        <p className="text-gray-500">
          You don’t have permission to access this page.
          Please contact your administrator if you believe this is a mistake.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-black text-white hover:bg-gray-800 transition"
          >
            Go Home
          </Link>

          <Link
            to="/auth/login"
            className="px-6 py-3 rounded-lg border border-black text-black hover:bg-black hover:text-white transition"
          >
            Login
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Unauthorized;