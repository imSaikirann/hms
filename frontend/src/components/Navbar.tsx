export default function Navbar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="h-16 bg-white shadow flex items-center justify-between px-6">

      <h1 className="font-bold text-lg">Hospital Management</h1>

      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>

    </div>
  );
}