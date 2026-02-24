import type { AdminBooking, PackageItem, Testimonial } from "@/lib/types";

export const brand = {
  name: "RoadGo Rentals",
  area: "Tacloban & Nearby Areas",
  phone: "+63 9xx xxx xxxx",
  email: "hello@roadgo.rentals",
  messengerUrl:
    "https://m.me/?text=Hi%20RoadGo%20Rentals!%20I%20want%20to%20book%20(vehicle)%20from%20(date)%20to%20(date).%20Is%20it%20available%3F",
  whatsappUrl:
    "https://wa.me/639000000000?text=Hi%20RoadGo%20Rentals!%20I%20want%20to%20book%20(vehicle)%20from%20(date)%20to%20(date).%20Is%20it%20available%3F"
};

export const trustPoints = [
  "No Hidden Fees",
  "Well-Maintained Vehicles",
  "Fast Approval",
  "24/7 Inquiries"
];

export const howItWorks = [
  "Choose Vehicle",
  "Send Booking Request",
  "Confirm & Drive"
];

export const faqs = [
  {
    q: "What are the requirements to rent a vehicle?",
    a: "A valid government ID, driver's license, and a refundable deposit are required."
  },
  {
    q: "How much is the security deposit?",
    a: "Deposits vary per vehicle class and start at PHP 3,000 for motorcycles and PHP 5,000 for cars."
  },
  {
    q: "Can I book same day?",
    a: "Yes, subject to unit availability and completed verification."
  },
  {
    q: "Do rates include fuel?",
    a: "Rates are exclusive of fuel unless specified in package inclusions."
  },
  {
    q: "Is delivery available?",
    a: "Yes, we offer pickup and delivery around Tacloban and nearby areas for a minimal fee."
  },
  {
    q: "Can I extend my booking?",
    a: "Yes, extensions are possible if the vehicle has no incoming reservation."
  },
  {
    q: "What payment methods are accepted?",
    a: "GCash and bank transfer are accepted for reservation and rental settlement."
  },
  {
    q: "What if I return late?",
    a: "A late return fee applies hourly, and a full day rate may be charged for extended delays."
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Aira M.",
    role: "Frequent Traveler",
    quote:
      "The booking process was clean and fast. I confirmed my unit in minutes and pickup was smooth."
  },
  {
    name: "Kenneth R.",
    role: "Small Business Owner",
    quote:
      "RoadGo gave us a reliable SUV for a client roadshow. Pricing and support felt very professional."
  },
  {
    name: "Jessa L.",
    role: "Tourist",
    quote:
      "The motorcycle was spotless and fuel efficient. Perfect for exploring Tacloban for the weekend."
  },
  {
    name: "Mark P.",
    role: "Corporate Admin",
    quote:
      "I liked how clear the terms were. No back-and-forth chats just to understand rates and policies."
  },
  {
    name: "Rina C.",
    role: "Family Trip Planner",
    quote:
      "The website made it easy to compare units and send a complete booking request after office hours."
  },
  {
    name: "Joseph T.",
    role: "Event Coordinator",
    quote:
      "Quick approval, responsive team, and excellent vehicle condition. We'll book again for future events."
  }
];

export const packages: PackageItem[] = [
  {
    title: "Tacloban Tourist Explorer",
    audience: "Tourist Packages",
    priceRange: "PHP 2,500 - PHP 6,500/day",
    inclusions: [
      "Vehicle option: sedan or scooter",
      "City and nearby area route guide",
      "Flexible pickup schedule"
    ]
  },
  {
    title: "Corporate Mobility Plan",
    audience: "Business / Corporate Rentals",
    priceRange: "PHP 28,000 - PHP 85,000/month",
    inclusions: [
      "Priority support for admins",
      "Monthly billing options",
      "Fleet mix: cars and motorcycles"
    ]
  },
  {
    title: "Airport Priority Pickup",
    audience: "Airport Pickup Packages",
    priceRange: "PHP 3,200 - PHP 9,000/package",
    inclusions: [
      "Driver coordination option",
      "Fixed pickup window",
      "Luggage-friendly units available"
    ]
  }
];

export const mockAdminBookings: AdminBooking[] = [
  {
    id: "RG-1201",
    customer: "Lara Bautista",
    vehicle: "Toyota Fortuner 2024",
    from: "2026-02-26",
    to: "2026-02-28",
    status: "Pending"
  },
  {
    id: "RG-1202",
    customer: "Jude Salonga",
    vehicle: "Honda Click 160",
    from: "2026-03-01",
    to: "2026-03-04",
    status: "Confirmed"
  },
  {
    id: "RG-1203",
    customer: "Mina Cruz",
    vehicle: "Mitsubishi Montero Sport",
    from: "2026-02-20",
    to: "2026-02-23",
    status: "Completed"
  },
  {
    id: "RG-1204",
    customer: "Ronald Go",
    vehicle: "Yamaha Aerox 155",
    from: "2026-02-27",
    to: "2026-03-02",
    status: "Pending"
  },
  {
    id: "RG-1205",
    customer: "Sofia Reyes",
    vehicle: "Honda City RS",
    from: "2026-03-03",
    to: "2026-03-08",
    status: "Confirmed"
  }
];

export const fallbackVehicleImages = {
  car: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1400&q=80",
  motorcycle:
    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1400&q=80"
} as const;
