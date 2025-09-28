import React, { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MetricCard from "./components/MetricCard";
import {
  Activity,
  BarChart3,
  DollarSign,
  Download,
  PieChart,
  Plus,
  Target,
  Users,
  Zap,
} from "lucide-react";
import RevenueAnalytics from "./components/RevenueAnalytics";
import LiveActivityItem from "./components/LiveActivityItem";
import LiveActivityFeed from "./components/LiveActivityFeed";
import TrafficSrouce from "./components/TrafficSrouce";
import SystemPerformance from "./components/SystemPerformance";
import { menuItems } from "./data/data";

const App = () => {
  const [sidebar, setSidebar] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      <div className="flex min-h-screen relative z-10">
        {/* sidebar */}
        <Sidebar
          sidebar={sidebar}
          setSidebar={setSidebar}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            activeTab={activeTab}
            setSidebar={setSidebar}
            currentTime={currentTime}
          />
          <main className="flex-1 overflow-hidden p-8 space-y-8">
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <MetricCard
                    title="Total Revenue"
                    value="$2.4M"
                    change={32.1}
                    icon={DollarSign}
                    gradient="from-emerald-400 to-cyan-400"
                    subtitle="This quarter"
                    trend={[45, 52, 48, 61, 55, 67]}
                  />
                  <MetricCard
                    title="Active Users"
                    value="84.2k"
                    change={18.7}
                    icon={Users}
                    gradient="from-blue-400 to-purple-400"
                    subtitle="Monthly active"
                    trend={[38, 42, 39, 48, 45, 52]}
                  />
                  <MetricCard
                    title="Conversion Rate"
                    value="12.8%"
                    change={25.4}
                    icon={Target}
                    gradient="from-purple-400 to-pink-400"
                    subtitle="Last 30 days"
                    trend={[28, 32, 35, 41, 38, 44]}
                  />
                  <MetricCard
                    title="Performance Score"
                    value="98.5%"
                    change={-2.1}
                    icon={Zap}
                    gradient="from-orange-400 to-red-500"
                    subtitle="System health"
                    trend={[85, 88, 92, 89, 94, 91]}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Revenue Analytics */}
                  <RevenueAnalytics />
                  {/* Live Activity Feed */}
                  <LiveActivityFeed />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <TrafficSrouce />
                  <SystemPerformance />
                </div>
              </>
            )}

            {activeTab === "analytics" && (
              <div className="space-y-8">
                <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-12 text-center hover:bg-white/15 transition-all duration-500">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
                    <BarChart3 className="h-10 w-10 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-white ring-offset-white/70 bg-clip-text text-transparent mb-4">
                    Advanced Analytics Suite
                  </h2>
                  <p className="text-white/60 max-w-2xl mx-auto mb-8 text-lg">
                    Unok powerfull insights with AI-driven analytics predictive
                    modeling , and real-time data visualization.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                        <PieChart className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-3">
                        Data Insights
                      </h3>
                      <p className="text-white/60">
                        Deep dive into your data with interactive visualizations
                        and custom reports.
                      </p>
                    </div>

                    <div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                        <Target className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-3">
                        Predictive AI
                      </h3>
                      <p className="text-white/60">
                        Leverage machine learning to predict trends and optimize
                        performance.
                      </p>
                    </div>

                    <div className="group p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300">
                      <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                        <Activity className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-3">
                        Real-time Monitoring
                      </h3>
                      <p className="text-white/60">
                        Monitor your metrics in real-time with intelligent
                        alerts and notifications.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* other Tabs */}

            {!["overview", "analytics"].includes(activeTab) && (
              <div
                className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-12 hover:bg-white/15 transition-all duration-500 
                  flex flex-col items-center justify-center text-center"
              >
                {/* Icon */}
                <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center mb-6 shadow-2xl">
                  {menuItems.find((item) => item.id === activeTab)?.icon &&
                    React.createElement(
                      menuItems.find((item) => item.id === activeTab).icon,
                      { className: "h-10 w-10 text-white" }
                    )}
                </div>

                {/* Heading */}
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mb-4 capitalize">
                  {activeTab} Management
                </h2>

                {/* Description */}
                <p className="text-white/60 max-w-md mb-8 text-lg">
                  Advanced {activeTab} management features coming soon with
                  AI-powered automation.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap justify-center gap-4">
                  <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center cursor-pointer">
                    <Plus className="w-5 h-5 mr-2" />
                    Create New
                  </button>
                  <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-bold border border-white/20 hover:bg-white/20 transition-all duration-300 flex items-center cursor-pointer">
                    <Download className="w-5 h-5 mr-2" />
                    Export Data
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
        {sidebar && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden "
            onClick={() => setSidebar(false)}
          />
        )}
        <button className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center group lg:hidden z-20">
          <Plus className="h-8 w-8 group-hover:rotate-90 transition-all" />
        </button>
      </div>
    </div>
  );
};

export default App;
