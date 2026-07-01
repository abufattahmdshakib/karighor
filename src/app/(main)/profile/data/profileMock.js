import { 
  CircleDollarSign, 
  ClipboardList, 
  Star, 
  Box, 
  Bell, 
  Settings, 
  HelpCircle, 
  Languages 
} from "lucide-react";

export const menuOptions = [
  {
    name: "Earnings",
    icon: CircleDollarSign,
    iconColor: "text-amber-500 bg-amber-50",
  },
  {
    name: "Booking History",
    icon: ClipboardList,
    iconColor: "text-blue-500 bg-blue-50",
  },
  {
    name: "Ratings & Reviews",
    icon: Star,
    iconColor: "text-yellow-500 bg-yellow-50",
    badge: "89",
  },
  {
    name: "Inventory View",
    icon: Box,
    iconColor: "text-purple-500 bg-purple-50",
  },
  {
    name: "Notifications",
    icon: Bell,
    iconColor: "text-red-500 bg-red-50",
    badge: "3",
  },
  {
    name: "Settings",
    icon: Settings,
    iconColor: "text-gray-500 bg-gray-100",
  },
  {
    name: "Help & Support",
    icon: HelpCircle,
    iconColor: "text-pink-500 bg-pink-50",
  },
  {
    name: "Language / ভাষা",
    icon: Languages,
    iconColor: "text-teal-500 bg-teal-50",
  },
];
