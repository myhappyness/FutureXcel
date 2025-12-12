import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth"); // redirect to auth if not logged in
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex flex-col items-center justify-center sgv">

      {/* ---------- Header ---------- */}
      <header className="w-full px-6 py-3 flex items-center justify-between bg-gray-900/40 backdrop-blur border-b border-gray-700">
        <h1 className="text-gray-200 text-lg font-semibold">Built by Shadow</h1>
      </header>

      {/* ---------- Congratulation Message ---------- */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="bg-gray-700/20 min-w-[55vw] min-h-[30vh] backdrop-blur-md border border-gray-800/40 rounded-xl p-12 text-center shadow-lg">
          <h1 className="text-4xl text-white font-bold mb-6">Congratulations to me!</h1>
          <p className="text-gray-300 text-lg">
            I have successfully completed Week 2 task at <strong>FutureXcel</strong>.
          </p>
        </div>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="py-3 text-center text-gray-400 text-sm border-t border-gray-800 w-full">
        Built by Shadow
      </footer>
    </div>
  );
};

export default Index;
