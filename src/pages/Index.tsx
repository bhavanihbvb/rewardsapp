import { useState } from "react";
import { Leaf, User, ShieldCheck, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

type Role = "User" | "Admin" | "Authentication";

const Index = () => {
  const [selectedRole, setSelectedRole] = useState<Role>("User");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!name || !email || !password) {
      toast.error("Please fill in all fields (Name, Email, Password)");
      return;
    }

    if (selectedRole === "User") {
      navigate("/dashboard", { state: { userName: name } });
    } else if (selectedRole === "Authentication") {
      navigate("/scan-waste", { state: { userName: name } });
    } else if (selectedRole === "Admin") {
      navigate("/admin-dashboard", { state: { userName: name } });
    }
  };

  const roles = [
    { id: "User" as Role, icon: User, label: "User" },
    { id: "Admin" as Role, icon: ShieldCheck, label: "Admin" },
    { id: "Authentication" as Role, icon: Lock, label: "Authentication" },
  ];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-green-50 to-white font-sans text-slate-800">
      
      {/* Header */}
      <div className="mb-8 flex flex-col items-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#22c55e] mb-4 shadow-sm">
          <Leaf className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-[#22c55e] mb-2 text-center text-balance">Waste to Rewards</h1>
        <p className="text-lg text-slate-500 font-medium">Smart Waste Management for a Greener Tomorrow</p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-green-100/50">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
          <p className="text-slate-500">Select your role and enter your details to continue</p>
        </div>

        {/* Role Selection */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`flex flex-col items-center justify-center rounded-2xl border p-4 transition-all duration-200 ${
                selectedRole === role.id
                  ? "border-[#22c55e] bg-green-50 text-[#22c55e]"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <role.icon className={`h-6 w-6 mb-2 ${selectedRole === role.id ? "text-[#22c55e]" : "text-slate-700"}`} strokeWidth={selectedRole === role.id ? 2 : 1.5} />
              <span className={`text-sm font-medium ${selectedRole === role.id ? "text-[#22c55e]" : "text-slate-700"}`}>{role.label}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Text */}
        <p className="text-center text-slate-500 mb-6">
          {selectedRole === "User" && "Dispose waste & earn rewards"}
          {selectedRole === "Admin" && "Manage system & view analytics"}
          {selectedRole === "Authentication" && "Monitor bin levels and alerts"}
        </p>

        {/* Input Fields */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@eco.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-[#22c55e] focus:ring-1 focus:ring-[#22c55e]"
            />
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleLogin}
          className="w-full rounded-xl bg-[#22c55e] py-3.5 text-base font-semibold text-white shadow-md shadow-green-200 transition-transform hover:scale-[1.02] active:scale-[0.98]">
          Continue as {selectedRole}
        </button>

        {/* Footer Text */}
        <p className="mt-6 text-center text-xs text-slate-400">
          Demo accounts are pre-configured for each role
        </p>
      </div>

    </div>
  );
};

export default Index;
