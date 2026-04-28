// Sample data for ImpactBridge demo
const SAMPLE_NEEDS = [
  { id: 1, title: "Emergency Food Distribution - South District", category: "food", urgency: "critical", location: "South District, Block 7", description: "Over 200 families displaced due to recent flooding need immediate food supplies. Local shelters are overwhelmed and running low on provisions.", people: 850, aiScore: 98, sdg: [1, 2], date: "2026-04-27" },
  { id: 2, title: "Temporary Shelter Setup for Flood Victims", category: "shelter", urgency: "critical", location: "South District, Block 3-5", description: "Urgent need for temporary shelters. Many families are currently sleeping in open areas. Need tents, blankets, and basic amenities.", people: 420, aiScore: 95, sdg: [1, 11], date: "2026-04-27" },
  { id: 3, title: "Medical Camp - Waterborne Disease Prevention", category: "health", urgency: "high", location: "East District, Ward 12", description: "Post-flood medical camp needed to prevent waterborne diseases. ORS, water purification tablets, and basic medical supplies required.", people: 1200, aiScore: 91, sdg: [3, 6], date: "2026-04-26" },
  { id: 4, title: "School Rebuilding Volunteer Drive", category: "education", urgency: "medium", location: "North District, Sector 4", description: "Community school damaged and needs volunteers for cleaning, painting, and restoring learning materials for 300+ students.", people: 320, aiScore: 78, sdg: [4], date: "2026-04-25" },
  { id: 5, title: "Community Garden Restoration", category: "environment", urgency: "low", location: "West District, Green Zone", description: "The community garden that provides fresh produce to 50+ families needs restoration after storm damage.", people: 150, aiScore: 65, sdg: [2, 15], date: "2026-04-24" },
  { id: 6, title: "Elder Care Home Support", category: "health", urgency: "high", location: "Central District", description: "Elder care facility short-staffed and needs volunteers for daily care, medication management, and companionship visits.", people: 45, aiScore: 88, sdg: [3, 10], date: "2026-04-26" },
  { id: 7, title: "Digital Literacy Workshop for Women", category: "education", urgency: "medium", location: "East District, Ward 8", description: "Women's self-help group seeking tech-savvy volunteers to teach basic computer and internet skills for employment.", people: 80, aiScore: 72, sdg: [4, 5, 8], date: "2026-04-25" },
  { id: 8, title: "River Cleanup & Water Quality Monitoring", category: "environment", urgency: "medium", location: "South District, Riverbank Area", description: "Organized cleanup of the local river and setting up community water quality monitoring stations.", people: 5000, aiScore: 75, sdg: [6, 14], date: "2026-04-24" },
  { id: 9, title: "After-School Tutoring Program", category: "education", urgency: "low", location: "North District, Sector 2", description: "Underprivileged children need after-school tutoring support in Math and Science.", people: 60, aiScore: 68, sdg: [4, 10], date: "2026-04-23" },
];

const SAMPLE_VOLUNTEERS = [
  { id: 1, name: "Priya Sharma", email: "priya@example.com", skills: ["Teaching", "First Aid", "Hindi", "English"], location: "South District", availability: "full-time", status: "available", hours: 245, avatar: "#4285F4" },
  { id: 2, name: "Rahul Verma", email: "rahul@example.com", skills: ["Cooking", "Driving", "Logistics", "Hindi"], location: "East District", availability: "weekends", status: "available", hours: 180, avatar: "#34A853" },
  { id: 3, name: "Anita Patel", email: "anita@example.com", skills: ["Medical", "Nursing", "Counseling"], location: "South District", availability: "flexible", status: "available", hours: 320, avatar: "#EA4335" },
  { id: 4, name: "Vikram Singh", email: "vikram@example.com", skills: ["Construction", "Carpentry", "Plumbing"], location: "North District", availability: "full-time", status: "busy", hours: 410, avatar: "#FBBC04" },
  { id: 5, name: "Meera Joshi", email: "meera@example.com", skills: ["IT", "Web Development", "Data Entry", "English"], location: "Central District", availability: "evenings", status: "available", hours: 95, avatar: "#a855f7" },
  { id: 6, name: "Arjun Das", email: "arjun@example.com", skills: ["Driving", "Logistics", "Photography"], location: "West District", availability: "weekends", status: "available", hours: 150, avatar: "#4285F4" },
  { id: 7, name: "Sneha Reddy", email: "sneha@example.com", skills: ["Teaching", "Music", "Art", "Telugu"], location: "East District", availability: "flexible", status: "available", hours: 200, avatar: "#34A853" },
  { id: 8, name: "Karan Mehta", email: "karan@example.com", skills: ["Medical", "First Aid", "Yoga", "Hindi"], location: "South District", availability: "full-time", status: "available", hours: 275, avatar: "#EA4335" },
];

const SDG_DATA = [
  { id: 1, name: "No Poverty", icon: "🎯", color: "#E5243B", progress: 72 },
  { id: 2, name: "Zero Hunger", icon: "🍽️", color: "#DDA63A", progress: 68 },
  { id: 3, name: "Good Health", icon: "❤️", color: "#4C9F38", progress: 81 },
  { id: 4, name: "Education", icon: "📚", color: "#C5192D", progress: 65 },
  { id: 5, name: "Gender Equality", icon: "⚖️", color: "#FF3A21", progress: 45 },
  { id: 6, name: "Clean Water", icon: "💧", color: "#26BDE2", progress: 58 },
  { id: 8, name: "Decent Work", icon: "💼", color: "#A21942", progress: 40 },
  { id: 10, name: "Reduced Inequalities", icon: "🤝", color: "#DD1367", progress: 55 },
  { id: 11, name: "Sustainable Cities", icon: "🏙️", color: "#FD9D24", progress: 62 },
  { id: 13, name: "Climate Action", icon: "🌍", color: "#3F7E44", progress: 48 },
  { id: 14, name: "Life Below Water", icon: "🐟", color: "#0A97D9", progress: 35 },
  { id: 15, name: "Life on Land", icon: "🌳", color: "#56C02B", progress: 42 },
  { id: 17, name: "Partnerships", icon: "🤝", color: "#19486A", progress: 78 },
];

const LEADERBOARD = [
  { name: "Vikram Singh", hours: 410, badge: "🥇", avatar: "#FBBC04" },
  { name: "Anita Patel", hours: 320, badge: "🥈", avatar: "#EA4335" },
  { name: "Karan Mehta", hours: 275, badge: "🥉", avatar: "#EA4335" },
  { name: "Priya Sharma", hours: 245, badge: "⭐", avatar: "#4285F4" },
  { name: "Sneha Reddy", hours: 200, badge: "⭐", avatar: "#34A853" },
];

// Demo AI responses
const DEMO_RESPONSES = {
  "urgent": "## 🔥 Priority Analysis\n\nBased on my analysis of current community data, here are the **most urgent needs**:\n\n1. **Emergency Food Distribution** (South District) — AI Score: 98/100\n   - 850 people affected, critical urgency\n   - Aligned with SDG 1 & 2\n\n2. **Temporary Shelter Setup** (South District) — AI Score: 95/100\n   - 420 people sleeping in open areas\n   - Aligned with SDG 1 & 11\n\n3. **Medical Camp** (East District) — AI Score: 91/100\n   - 1,200 at risk of waterborne diseases\n   - Aligned with SDG 3 & 6\n\n**Recommendation:** Deploy available South District volunteers (Priya, Anita, Karan) to food distribution immediately. Their combined skills in first aid and logistics make them ideal for this emergency response.",
  "food": "## 🍽️ Food Distribution — Volunteer Recommendations\n\nFor the **Emergency Food Distribution** need in South District, here are the best-matched volunteers:\n\n| Volunteer | Match Score | Key Skills | Availability |\n|-----------|-----------|------------|-------------|\n| Rahul Verma | **94%** | Cooking, Logistics, Driving | Weekends |\n| Priya Sharma | **89%** | First Aid, Teaching | Full-time |\n| Arjun Das | **82%** | Driving, Logistics | Weekends |\n\n**Key Insight:** Rahul's cooking and logistics skills combined with Arjun's driving capability create an efficient distribution team. Priya can manage on-ground coordination and first aid.",
  "report": "## 📊 Monthly Impact Report — April 2026\n\n### Summary\nImpactBridge coordinated **156 volunteer-task matches** this month, resulting in **12,450 volunteer hours** serving **8,230 community members**.\n\n### Key Achievements\n- ✅ 189 community needs successfully addressed\n- 📈 23% increase in AI match accuracy\n- 🤝 94% volunteer satisfaction rate\n- 🌍 Activities aligned with 9 out of 17 SDGs\n\n### SDG Impact Breakdown\n- **SDG 1 (No Poverty):** 72% progress — food & shelter programs\n- **SDG 3 (Health):** 81% progress — medical camps & elder care\n- **SDG 4 (Education):** 65% progress — tutoring & digital literacy\n\n### Recommendations\n1. Increase volunteer recruitment in West District (underserved)\n2. Launch weekend-only programs to engage working professionals\n3. Partner with local hospitals for medical volunteer pipeline",
  "underserved": "## 🗺️ Underserved Area Analysis\n\nAfter analyzing volunteer distribution and community needs data, I've identified these **underserved areas**:\n\n### Critical Gaps:\n1. **West District** — Only 2 active volunteers vs. 15 reported needs\n   - Gap in: Environmental services, Community support\n   - Suggested: Recruit from nearby Central District\n\n2. **North District, Sector 6** — No active volunteers\n   - Gap in: Education, Health services\n   - Suggested: Virtual volunteer programs\n\n3. **South District, Block 9** — High need density, low coverage\n   - Gap in: Shelter, Food distribution\n   - Suggested: Emergency reallocation from Block 3\n\n### Equity Score: 67/100\n*To improve equity, focus recruitment in West District and expand digital volunteering options.*",
  "default": "Based on my analysis of the ImpactBridge community data, I can see several interesting patterns. The South District currently has the highest concentration of needs, particularly around food security and shelter. Meanwhile, volunteer availability is strongest in Central and East districts.\n\nI'd recommend focusing on cross-district volunteer coordination and launching targeted recruitment in underserved areas. Would you like me to generate specific recommendations or dive deeper into any particular aspect?"
};
