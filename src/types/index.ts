export type MembershipPlan = {
  id: string;
  name: string;
  price: number;
  duration: string;
  features: string[];
  popular: boolean;
  benefits: string[];
  color: string;
};

export type Trainer = {
  id: string;
  name: string;
  expertise: string[];
  experience: number;
  rating: number;
  bio: string;
  image: string;
  social: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  certifications: string[];
  clients: number;
};

export type WorkoutProgram = {
  id: string;
  title: string;
  description: string;
  trainer: string;
  trainerId: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: "Weight Training" | "Cardio" | "CrossFit" | "Yoga" | "Personal Training";
  image: string;
  calories: number;
  sessions: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "member" | "admin" | "trainer";
  membershipId: string | null;
  avatar: string;
  joinDate: string;
  phone: string;
  status: "active" | "inactive" | "pending";
  attendance: number;
  caloriesBurned: number;
  workoutsCompleted: number;
};

export type Payment = {
  id: string;
  userId: string;
  userName: string;
  planId: string;
  planName: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  date: string;
  method: string;
};

export type WorkoutRecord = {
  id: string;
  userId: string;
  workoutId: string;
  workoutTitle: string;
  date: string;
  duration: number;
  calories: number;
  completed: boolean;
};

export type DashboardStats = {
  activeMembership: string;
  workoutProgress: number;
  caloriesBurned: number;
  attendance: number;
};

export type AdminStats = {
  totalMembers: number;
  revenue: number;
  activePlans: number;
  attendance: number;
};
