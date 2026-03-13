import { Leaf, User, Award, Scan, PenLine, TreeDeciduous, Factory, Droplets, Target, ChevronRight, CheckCircle2, Star, TrendingUp } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useNavigate, useLocation } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';

const weeklyData = [
  { day: 'Mon', points: 120 },
  { day: 'Tue', points: 45 },
  { day: 'Wed', points: 210 },
  { day: 'Thu', points: 85 },
  { day: 'Fri', points: 300 },
  { day: 'Sat', points: 150 },
  { day: 'Sun', points: 400 },
];

const recentActivity = [
  { id: 1, type: "plastic", points: 25, time: "2 hours ago", status: "verified" },
  { id: 2, type: "cardboard", points: 20, time: "Yesterday", status: "verified" },
  { id: 3, type: "metal", points: 40, time: "2 days ago", status: "verified" },
  { id: 4, type: "glass", points: 30, time: "3 days ago", status: "verified" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const userName = location.state?.userName || "Guest";

  const totalPoints = 1310;
  const nextRankPoints = 2000;
  const progressPercent = Math.min((totalPoints / nextRankPoints) * 100, 100);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-20 selection:bg-[#22c55e]/30">
      
      {/* Header */}
      <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-white/80 backdrop-blur-md px-6 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#22c55e] to-emerald-600 shadow-md shadow-green-200">
            <Leaf className="h-4 w-4 text-white" />
          </div>
          <span className="text-xl font-black text-slate-800 tracking-tight hidden sm:block">Waste to Rewards</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200 shadow-sm cursor-pointer hover:bg-amber-100 transition-colors">
            <Award className="h-4 w-4 text-amber-500" />
            <span className="font-bold tracking-tight text-amber-700">{totalPoints} <span className="text-xs font-semibold text-amber-600/70">PTS</span></span>
          </div>
          
          <div className="h-8 w-px bg-slate-200 mx-1"></div>

          <Avatar className="h-9 w-9 border-2 border-white shadow-sm ring-2 ring-slate-100 cursor-pointer hover:ring-[#22c55e] transition-all">
            <AvatarFallback className="bg-slate-100 text-slate-700 font-bold">{userName.substring(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8 space-y-8">
        
        {/* Profile & Rank Section */}
        <section className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 relative group cursor-pointer">
              <div className="h-32 w-32 rounded-full border-4 border-[#22c55e] p-1 bg-white shadow-xl shadow-emerald-100">
                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${userName}`} alt="Avatar" className="w-full h-full rounded-full object-cover bg-slate-100" />
              </div>
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-amber-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg whitespace-nowrap border-2 border-white">
                 Eco Warrior
              </div>
            </div>

            <div className="flex-1 text-center md:text-left space-y-4">
               <div>
                  <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome back, {userName}!</h1>
                  <p className="text-slate-500 font-medium">You are in the top 5% of recyclers this month.</p>
               </div>
               
               <div className="space-y-2 max-w-md mx-auto md:mx-0">
                  <div className="flex justify-between items-end text-sm">
                     <span className="font-bold text-slate-700 flex items-center gap-1.5 text-xs tracking-wider uppercase">
                        <Target className="h-4 w-4 text-[#22c55e]" /> Next Rank: Recycler Elite
                     </span>
                     <span className="font-bold text-slate-500">{totalPoints} / {nextRankPoints} PTS</span>
                  </div>
                  <Progress value={progressPercent} className="h-3 bg-slate-100 [&>div]:bg-gradient-to-r [&>div]:from-[#22c55e] [&>div]:to-emerald-400" />
                  <p className="text-xs text-slate-400 text-right font-medium">{(nextRankPoints - totalPoints)} points to go</p>
               </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 w-full md:w-auto">
               <Card className="bg-slate-50 border-none shadow-none text-center p-4">
                  <p className="text-3xl font-black text-[#22c55e]">24</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Disposals</p>
               </Card>
               <Card className="bg-slate-50 border-none shadow-none text-center p-4">
                  <p className="text-3xl font-black text-amber-500">12</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Badges</p>
               </Card>
            </div>
          </div>
        </section>

        {/* Global CTAs */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button 
              onClick={() => navigate("/scan-bin")}
              className="relative overflow-hidden group bg-gradient-to-br from-[#22c55e] to-emerald-600 rounded-3xl p-8 hover:shadow-2xl hover:shadow-emerald-500/30 transition-all hover:-translate-y-1 text-left"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl origin-top-right group-hover:scale-150 transition-transform duration-500"></div>
              <Scan className="h-10 w-10 text-white mb-4" />
              <h3 className="text-2xl font-black text-white tracking-tight mb-2">Scan & Classify</h3>
              <p className="text-emerald-100 font-medium">Connect to a bin and use AI to identify your waste.</p>
              
              <div className="absolute bottom-8 right-8 h-10 w-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md group-hover:translate-x-2 transition-transform">
                <ChevronRight className="h-5 w-5 text-white" />
              </div>
            </button>
            
            <button 
              className="relative overflow-hidden group bg-white border border-slate-200 rounded-3xl p-8 hover:shadow-xl hover:shadow-slate-200/50 transition-all hover:-translate-y-1 text-left shadow-sm"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl origin-top-right group-hover:scale-150 transition-transform duration-500"></div>
              <PenLine className="h-10 w-10 text-slate-400 mb-4 group-hover:text-blue-500 transition-colors" />
              <h3 className="text-2xl font-black text-slate-800 tracking-tight mb-2">Manual Entry</h3>
              <p className="text-slate-500 font-medium">Log your recycling manually if sensors are offline.</p>
              
              <div className="absolute bottom-8 right-8 h-10 w-10 bg-slate-50 text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-500 rounded-full flex items-center justify-center transition-all">
                <ChevronRight className="h-5 w-5" />
              </div>
            </button>
        </section>

        {/* Gamification & Stats */}
        <section className="grid md:grid-cols-3 gap-6">
            
            {/* Chart (Takes 2 columns) */}
            <Card className="md:col-span-2 border-slate-100 shadow-xl shadow-slate-200/40 rounded-3xl overflow-hidden">
                <CardHeader className="bg-transparent border-b border-slate-50 pb-4">
                    <div className="flex justify-between items-center">
                       <div>
                          <CardTitle className="text-lg font-black tracking-tight text-slate-800">Activity & Earnings</CardTitle>
                          <CardDescription>Points earned over the last 7 days</CardDescription>
                       </div>
                       <div className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                          <TrendingUp className="h-3 w-3" /> +14%
                       </div>
                    </div>
                </CardHeader>
                <CardContent className="h-[280px] p-0 mt-6 px-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12, fontWeight: 600 }} dy={10} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                            <RechartsTooltip 
                                cursor={{ fill: '#F8FAFC' }} 
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                                itemStyle={{ color: '#22c55e' }}
                            />
                            <Bar dataKey="points" radius={[6, 6, 0, 0]}>
                                {weeklyData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.day === 'Sun' ? '#22c55e' : '#94a3b8'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            {/* Recent History Map */}
            <Card className="border-slate-100 shadow-xl shadow-slate-200/40 rounded-3xl flex flex-col">
                <CardHeader className="bg-transparent border-b border-slate-50 pb-4">
                    <CardTitle className="text-lg font-black tracking-tight text-slate-800">Recent Verification</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 p-0 px-6 py-4 flex flex-col">
                   <div className="flex-1 space-y-5">
                       {recentActivity.map(activity => (
                           <div key={activity.id} className="flex items-center justify-between group">
                              <div className="flex items-center gap-3">
                                  <div className={`h-10 w-10 flex items-center justify-center rounded-xl bg-slate-50 group-hover:bg-[#22c55e]/10 transition-colors`}>
                                     {activity.status === 'verified' ? <CheckCircle2 className="h-5 w-5 text-[#22c55e]" /> : <Star className="h-5 w-5 text-slate-400" />}
                                  </div>
                                  <div>
                                      <p className="font-bold text-slate-800 capitalize text-sm">{activity.type}</p>
                                      <p className="text-xs text-slate-400 font-medium">{activity.time}</p>
                                  </div>
                              </div>
                              <div className="text-right">
                                  <span className="font-black text-slate-700 bg-slate-50 px-2 py-1 rounded-md text-xs group-hover:bg-amber-50 group-hover:text-amber-600 transition-colors">+{activity.points}</span>
                              </div>
                           </div>
                       ))}
                   </div>
                   <Button variant="ghost" className="w-full mt-4 text-[#22c55e] hover:text-emerald-700 hover:bg-emerald-50 rounded-xl font-bold">
                       View All History
                   </Button>
                </CardContent>
            </Card>

        </section>

        {/* Eco Impact Footprint */}
        <section>
          <h2 className="text-xl font-black text-slate-800 tracking-tight mb-4 px-2">Your Environmental Footprint</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <Card className="border-emerald-100 bg-gradient-to-br from-emerald-50 to-white shadow-sm hover:shadow-md transition-shadow rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-inner">
                    <TreeDeciduous className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Trees Saved</h4>
                    <p className="text-3xl font-black text-slate-800 tracking-tight mt-1">2.4</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-sky-100 bg-gradient-to-br from-sky-50 to-white shadow-sm hover:shadow-md transition-shadow rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-600 shadow-inner">
                    <Factory className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">CO₂ Reduced</h4>
                    <p className="text-3xl font-black text-slate-800 tracking-tight mt-1">15.2 <span className="text-lg text-slate-400 font-semibold">kg</span></p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-blue-100 bg-gradient-to-br from-blue-50 to-white shadow-sm hover:shadow-md transition-shadow rounded-3xl">
              <CardContent className="p-6">
                 <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-inner">
                    <Droplets className="h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Water Saved</h4>
                    <p className="text-3xl font-black text-slate-800 tracking-tight mt-1">45 <span className="text-lg text-slate-400 font-semibold">L</span></p>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>

      </main>
    </div>
  );
};

export default Dashboard;
