import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="text-center space-y-6">
        
        <h1 className="text-9xl font-extrabold tracking-tight text-black">
          404
        </h1>

        <h2 className="text-2xl font-semibold text-gray-700">
          Oops! Page not found.
        </h2>

        <p className="text-gray-500 max-w-md mx-auto">
          The page you’re looking for doesn’t exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition"
        >
          Go Back Home
        </Link>

      </div>
    </div>
  );
}

export default NotFound;