import React from "react";
import { motion } from "framer-motion";
import {
  FiUsers,
  FiHeart,
  FiMail,
  FiUserPlus,
  FiChevronUp,
  FiArrowRight,
} from "react-icons/fi";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const analyticsData = [
  { date: "Mon", value: 1200 },
  { date: "Tue", value: 1600 },
  { date: "Wed", value: 1400 },
  { date: "Thu", value: 1800 },
  { date: "Fri", value: 2200 },
  { date: "Sat", value: 2000 },
  { date: "Sun", value: 2500 },
];

const growthData = [
  { date: "Jan", value: 500 },
  { date: "Feb", value: 900 },
  { date: "Mar", value: 1200 },
  { date: "Apr", value: 1500 },
  { date: "May", value: 2100 },
  { date: "Jun", value: 2600 },
];

const freqPie = [
  { name: "Stories", value: 23 },
  { name: "Reels", value: 42 },
  { name: "Posts", value: 35 },
];

const PIE_COLORS = ["#F59E0B", "#f9fafb", "#7C3AED"]; // consistent with theme

const containerVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.06,
      when: "beforeChildren",
      ease: "easeOut",
      duration: 0.5,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: "easeOut" },
  },
  hover: { scale: 1.02, transition: { duration: 0.18 } },
};

const DashBoard1 = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="animate_fadeIn px-3 py-5 lg:px-8"
    >
      <div className="flex flex-col gap-5 xl:flex-row">
        {/*//* ---FLEX---- */}
        <div className="flex-2">
          {/*//* -------GRID----- */}
          <div className="grid grid-cols-1 auto-rows-auto gap-5 md:grid-cols-6">
            <div className="col-span-1 md:col-span-4 w-full rounded-md">
              <motion.section
                variants={itemVariants}
                whileHover="hover"
                className="rounded-2xl p-5 shadow-md transform transition h-full bg-linear-to-r from-primary to-primary/80 text-white"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">Overview</h3>
                    <p className="text-sm opacity-90 mt-1">
                      Your quick performance summary
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold">24.3K</p>
                    <p className="text-xs opacity-80">Total followers</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-white/10 p-3 rounded-lg">
                    <p className="text-xs opacity-90">This Week Reach</p>
                    <p className="text-xl font-semibold">18.2K</p>
                    <p className="text-xs opacity-75">+8.2% vs last week</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <p className="text-xs opacity-90">Impressions</p>
                    <p className="text-xl font-semibold">42.8K</p>
                    <p className="text-xs opacity-75">+4.1% vs last week</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <p className="text-xs opacity-90">Engagement</p>
                    <p className="text-xl font-semibold">1.8K</p>
                    <p className="text-xs opacity-75">4.5% engagement rate</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <p className="text-xs opacity-90">Followers Gained</p>
                    <p className="text-xl font-semibold">920</p>
                    <p className="text-xs opacity-75">+8.2% this week</p>
                  </div>

                  <div className="bg-white/10 p-3 rounded-lg">
                    <p className="text-xs opacity-90">Profile Visits</p>
                    <p className="text-xl font-semibold">7.3K</p>
                    <p className="text-xs opacity-75">↑ 3.6% from last week</p>
                  </div>
                  <div className="bg-white/10 p-3 rounded-lg">
                    <p className="text-xs opacity-90">Content Shares</p>
                    <p className="text-xl font-semibold">482</p>
                    <p className="text-xs opacity-75">Most from Reels</p>
                  </div>
                </div>
              </motion.section>
            </div>

            <div className="col-span-1 w-full rounded-md sm:col-span-2">
              <div className="flex flex-col gap-5">
                <motion.article
                  variants={itemVariants}
                  whileHover="hover"
                  className="p-4 rounded-2xl bg-linear-to-r from-cyan-400 to-teal-400 text-white"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-white/20 flex items-center justify-center">
                      <FiUsers size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold">Followers</h4>
                      <p className="text-xs opacity-90">Total & growth</p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xl font-bold">24.3K</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-emerald-200 flex items-center gap-1">
                        <FiChevronUp /> 1.2%
                      </span>
                      <span className="text-xs opacity-80">vs last week</span>
                    </div>
                  </div>
                </motion.article>

                <motion.article
                  variants={itemVariants}
                  whileHover="hover"
                  className="bg-linear-to-tr from-orange-500 to-white dark:from-orange-500 dark:to-[#ffb38a] text-white dark:text-white rounded-2xl p-4 shadow-md">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">Impressions</h4>
                      <p className="text-xs opacity-90">
                        How many times your posts appeared
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold">42.8K</p>
                      <p className="text-xs opacity-80">+4.1%</p>
                    </div>
                  </div>
                </motion.article>

                <motion.article
                  variants={itemVariants}
                  whileHover="hover"
                  className="rounded-2xl p-4 shadow-md"
                  style={{
                    background: "linear-gradient(135deg,#8b5cf6,#ec4899)",
                    color: "white",
                  }}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">Account Growth</h4>
                      <p className="text-xs opacity-90">Monthly</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold">+23%</p>
                      <p className="text-xs opacity-80">vs prev month</p>
                    </div>
                  </div>

                  <div className="mt-3 h-16">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={growthData}>
                        <Area
                          type="monotone"
                          dataKey="value"
                          stroke="#fff"
                          fill="rgba(255,255,255,0.12)"
                          strokeWidth={2}
                        />
                        <XAxis dataKey="date" hide />
                        <YAxis hide />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.article>
              </div>
            </div>

            <div className="col-span-1 row-start-2 md:col-span-3 w-full rounded-md">
              <div className="rounded-2xl shadow-md">
                <div className="flex flex-col gap-5">
                  <motion.div
                    variants={itemVariants}
                    whileHover="hover"
                    className="p-4 rounded-2xl"
                    // className="col-span-3 col-start-7 row-start-1 rounded-2xl p-4 shadow-md"
                    style={{
                      background: "linear-gradient(135deg,#06b6d4,#3b82f6)",
                      color: "white",
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold">Interaction</h4>
                        <p className="text-xs opacity-90">
                          Likes / Comments / Shares
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">1.8K</p>
                        <p className="text-xs opacity-80">+4.5%</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-3 gap-2">
                      <div className="bg-white/10 p-3 rounded-lg text-center">
                        <p className="text-sm opacity-90">Likes</p>
                        <p className="font-semibold">1.2K</p>
                      </div>
                      <div className="bg-white/10 p-3 rounded-lg text-center">
                        <p className="text-sm opacity-90">Comments</p>
                        <p className="font-semibold">340</p>
                      </div>
                      <div className="bg-white/10 p-3 rounded-lg text-center">
                        <p className="text-sm opacity-90">Shares</p>
                        <p className="font-semibold">210</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.section
                    variants={itemVariants}
                    whileHover="hover"
                    className="rounded-2xl p-5 shadow-md"
                    style={{
                      background: "linear-gradient(135deg,#6366f1,#7c3aed)",
                      color: "white",
                    }}
                  >
                    <div className="flex justify-between items-center mb-3 md:mb-6">
                      <div>
                        <h3 className="text-lg font-semibold">Analytics</h3>
                        <p className="text-xs opacity-90">
                          Engagement over the last 7 days
                        </p>
                      </div>
                      <div className="text-sm opacity-90">Total: 11.6K</div>
                    </div>

                    <div className="w-full h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={analyticsData}
                          margin={{ top: 6, bottom: 6, left: 0, right: 0 }}
                        >
                          <defs>
                            <linearGradient
                              id="aggFill"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="0%"
                                stopColor="#ffffff"
                                stopOpacity={0.6}
                              />
                              <stop
                                offset="100%"
                                stopColor="#ffffff"
                                stopOpacity={0.06}
                              />
                            </linearGradient>
                          </defs>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.12)"
                          />
                          <XAxis
                            dataKey="date"
                            stroke="rgba(255,255,255,0.85)"
                          />
                          <YAxis stroke="rgba(255,255,255,0.85)" />
                          <Tooltip
                            contentStyle={{
                              background: "#111827",
                              border: "none",
                              color: "#fff",
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#fff"
                            fill="url(#aggFill)"
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.section>
                </div>
              </div>
            </div>

            <div className="col-span-1 md:col-span-3 w-full rounded-md">
              <div className="flex flex-col gap-5">
                <motion.section
                  variants={itemVariants}
                  whileHover="hover"
                 className="rounded-2xl p-5 shadow-md bg-linear-to-r from-cyan-400 to-green-500 text-white"
                >
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold">
                      Frequent Post Types
                    </h3>
                    <p className="text-xs opacity-90">Distribution</p>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div style={{ width: 160, height: 160 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={freqPie}
                            dataKey="value"
                            innerRadius={28}
                            outerRadius={48}
                            paddingAngle={3}
                          >
                            {freqPie.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={PIE_COLORS[index % PIE_COLORS.length]}
                              />
                            ))}
                          </Pie>
                          <Legend
                            verticalAlign="bottom"
                            align="center"
                            wrapperStyle={{ color: "white" }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex-1">
                      {freqPie.map((p, i) => (
                        <div
                          key={p.name}
                          className="flex justify-between items-center mb-2"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className="w-3 h-3 rounded-full"
                              style={{ background: PIE_COLORS[i] }}
                            />
                            <div>
                              <p className="text-sm font-medium">{p.name}</p>
                              <p className="text-xs opacity-80">{p.value}%</p>
                            </div>
                          </div>
                          <div className="text-sm opacity-80">{p.value}%</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.section>

                <motion.section
                  variants={itemVariants}
                  whileHover="hover"
                  className="p-5 rounded-2xl shadow-md overflow-y-auto max-h-64 bg-linear-to-r from-blue-400 to-primary text-white"
                >
                  <h3 className="text-lg font-semibold mb-4">
                    Individual Content Performance
                  </h3>

                  <div className="grid grid-cols-1 gap-5">
                    {[...Array(12)].map((_, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between bg-white/10 p-3 rounded-lg hover:bg-white/20 transition"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={`https://picsum.photos/seed/${i}/80`}
                            alt="Post"
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="text-sm font-semibold">
                              Post #{i + 1}
                            </h4>
                            <div className="flex gap-2 text-xs opacity-80">
                              <span>Published: 12</span>
                              <span>Likes: 320</span>
                              <span>Comments: 45</span>
                              <span>Shares: 18</span>
                            </div>
                          </div>
                        </div>
                        <FiArrowRight size={18} />
                      </div>
                    ))}
                  </div>
                </motion.section>
              </div>
            </div>
          </div>
          {/*//* ------GRID------ */}
        </div>

        <div className="flex-1">
          <motion.aside
            variants={itemVariants}
            whileHover="hover"
            className="rounded-2xl p-4 shadow-md overflow-hidden h-[98%]! md:h-full!"
            style={{
              background: "linear-gradient(90deg,#2094f3,#ffffff)",
              color: "#111827",
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold">Recent Activities</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1 rounded-full bg-blue-600 text-white text-sm flex items-center gap-2">
                  <FiHeart /> Likes
                </button>
                <button className="px-3 py-1 rounded-full bg-white/60 text-gray-800 text-sm flex items-center gap-2">
                  <FiMail /> Inbox
                </button>
                <button className="px-3 py-1 rounded-full bg-white/60 text-gray-800 text-sm flex items-center gap-2">
                  <FiUserPlus /> Follows
                </button>
              </div>
            </div>

            <div className="space-y-3 overflow-y-auto scroll-auto h-full pr-2">
              {[
                {
                  name: "John Doe",
                  text: "liked your reel",
                  time: "2m ago",
                  img: 11,
                },
                {
                  name: "Mary Jane",
                  text: "commented: Nice work!",
                  time: "10m ago",
                  img: 12,
                },
                {
                  name: "Alice W",
                  text: "shared your post",
                  time: "20m ago",
                  img: 13,
                },
                {
                  name: "Emma R",
                  text: "started following you",
                  time: "1h ago",
                  img: 14,
                },
                {
                  name: "John Doe",
                  text: "liked your reel",
                  time: "2m ago",
                  img: 11,
                },
                {
                  name: "Mary Jane",
                  text: "commented: Nice work!",
                  time: "10m ago",
                  img: 12,
                },
                {
                  name: "Alice W",
                  text: "shared your post",
                  time: "20m ago",
                  img: 13,
                },
                {
                  name: "Emma R",
                  text: "started following you",
                  time: "1h ago",
                  img: 14,
                },
                {
                  name: "David L",
                  text: "liked your story",
                  time: "3h ago",
                  img: 15,
                },
                {
                  name: "Sophia K",
                  text: "tagged you",
                  time: "5h ago",
                  img: 16,
                },
              ].map((a, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 bg-white rounded-xl p-3 shadow-sm"
                >
                  <img
                    src={`https://i.pravatar.cc/40?img=${a.img}`}
                    alt=""
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <p className="text-sm font-semibold">{a.name}</p>
                      <span className="text-xs opacity-70">{a.time}</span>
                    </div>
                    <p className="text-sm opacity-90">{a.text}</p>
                  </div>
                  {/* like icon state (first one active) */}
                  <button
                    className={`p-2 rounded-md ${
                      idx === 0
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <FiHeart />
                  </button>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
        {/*//* ---FLEX---- */}
      </div>
    </motion.div>
  );
};

export default DashBoard1;
