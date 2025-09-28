import {
  BarChart3,
  Cpu,
  Globe,
  Home,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Target,
  Users,
} from "lucide-react";

export const revenueData = [
  { month: "Jan", revenue: 85000, users: 1200, growth: 12.5 },
  { month: "Feb", revenue: 95000, users: 1350, growth: 15.2 },
  { month: "Mar", revenue: 78000, users: 1100, growth: -8.3 },
  { month: "Apr", revenue: 120000, users: 1800, growth: 25.4 },
  { month: "May", revenue: 135000, users: 2100, growth: 18.7 },
  { month: "Jun", revenue: 165000, users: 2600, growth: 32.1 },
];

export const performanceData = [
  { name: "Performance", value: 92, fill: "#8B5CF6" },
  { name: "Security", value: 88, fill: "#06B6D4" },
  { name: "Speed", value: 95, fill: "#10B981" },
  { name: "Reliability", value: 89, fill: "#F59E0B" },
];

export const trafficSources = [
  { name: "Organic Search", value: 45, color: "#8B5CF6", icon: Search },
  { name: "Social Media", value: 28, color: "#EC4899", icon: Users },
  { name: "Direct Traffic", value: 18, color: "#60B6D4", icon: Globe },
  { name: "Email Campaign", value: 9, color: "#10B981", icon: Target },
];

export const liveActivities = [
  {
    user: "Sarah Chen",
    action: "Made a purchase",
    amount: "$2,450",
    time: "2 min ago",
    type: "purchase",
  },
  {
    user: "Alex Rodriguez",
    action: "Signed up for Pro",
    amount: "$99/mo",
    time: "5 min ago",
    type: "signup",
  },
  {
    user: "Emma Wilson",
    action: "Downloaded report",
    amount: "Free",
    time: "12 min ago",
    type: "download",
  },
  {
    user: "Michael Park",
    action: "Upgraded to Enterprise",
    amount: "$599/mo",
    time: "18 min ago",
    type: "upgrade",
  },
  {
    user: "Lisa Thompson",
    action: "Left 1 5-star review",
    amount: "$Review",
    time: "25 min ago",
    type: "review",
  },
];
export const menuItems = [
  {
    icon: Home,
    label: "Overview",
    id: "overview",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: BarChart3,
    label: "Analytics",
    id: "analytics",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Users,
    label: "Customers",
    id: "customers",
    gradient: "from-green-500 to-teal-500",
  },
  {
    icon: ShoppingBag,
    label: "Sales",
    id: "sales",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Package,
    label: "Products",
    id: "products",
    gradient: "from-indigo-500 to-purple-500",
  },

  {
    icon: Cpu,
    label: "Performance",
    id: "performance",
    gradient: "from-indigo-500 to-purple-500",
  },
  {
    icon: Settings,
    label: "Settings",
    id: "settings",
    gradient: "from-pink-500 to-red-500",
  },
];
