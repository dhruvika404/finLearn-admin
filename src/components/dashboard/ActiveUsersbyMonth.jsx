"use client";
import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getUserSignupReport } from "@/api/dashboard";
import styles from "./dashboard.module.scss";
const MONTHS = [
  "",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
  "",
];
const currentYear = new Date().getFullYear();

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  const d = payload[0].payload;
  const hasUsers = d?.userDetails?.length > 0;

  return (
    <div
      style={{
        position: "relative",
        background: "#FFFFFF",
        border: "1px solid #FE713E",
        borderRadius: 24,
        padding: "4px",
        color: "#323232",
        minWidth: 200,
        maxWidth: 200,
        marginBottom: "10px",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* Arrow pointing upward */}
      <div
        style={{
          position: "absolute",
          top: "-9px",
          left: "50%",
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: "9px solid transparent",
          borderRight: "9px solid transparent",
          borderBottom: "9px solid #FE713E",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-8px",
          left: "50%",
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderBottom: "8px solid #FFFFFF",
        }}
      />
      <div
        style={{
          background:
            "linear-gradient(90deg, #FE713E 0%, #FF9E7A 100%)",
          color: "#FFFFFF",
          fontWeight: 700,
          padding: "6px 12px",
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          borderBottomLeftRadius: 6,
          borderBottomRightRadius: 6,
          textAlign: "center",
        }}
      >
        {label} {currentYear}
      </div>
      <div style={{ padding: "12px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            fontWeight: 500,
            marginBottom: hasUsers ? 10 : 0,
          }}
        >
          <span>Active Users</span>
          <span style={{ color: "#FE713E", fontWeight: 700 }}>{d?.users?.toLocaleString() || 0}</span>
        </div>
      </div>
    </div>
  );
};

const ActiveUsersbyMonth = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await getUserSignupReport();

        if (result?.payload) {
          // Process the monthly data from the API
          const monthlyData = MONTHS.map((month, index) => {
            if (month === "") return { month, users: null };

            // Find the corresponding month data from the API response by month name
            const monthData = result.payload.find(
              (item) =>
                item.month === month ||
                (index === 1 && item.month === "January") ||
                (index === 2 && item.month === "February") ||
                (index === 3 && item.month === "March") ||
                (index === 4 && item.month === "April") ||
                (index === 5 && item.month === "May") ||
                (index === 6 && item.month === "June") ||
                (index === 7 && item.month === "July") ||
                (index === 8 && item.month === "August") ||
                (index === 9 && item.month === "September") ||
                (index === 10 && item.month === "October") ||
                (index === 11 && item.month === "November") ||
                (index === 12 && item.month === "December"),
            );
            const filteredUsers =
              monthData?.users.filter(
                (u) => new Date(u.createdAt).getFullYear() === currentYear,
              ) || [];

            return {
              month,
              users: filteredUsers.length,
              userDetails: filteredUsers,
            };
          });

          setData(monthlyData);
        } else {
          // Fallback to sample data if no payload
          const sampleData = Array.from({ length: 12 }, (_, i) => ({
            month: MONTHS[i + 1], // Skip the first empty string
            users: Math.floor(Math.random() * 10) + 5,
            userDetails: [],
          }));
          setData(sampleData);
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
        setError(err.message);
        // Create sample data in case of error - all months from Jan to Dec
        const sampleData = Array.from({ length: 14 }, (_, i) => ({
          month: MONTHS[i],
          users:
            MONTHS[i] === "" ? null : Math.floor(Math.random() * 1000) + 500,
        }));
        setData(sampleData);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (error) {
    return (
      <div style={{ padding: "20px", color: "#F56565" }}>
        Error: {error}. Showing sample data.
      </div>
    );
  }

  return (
    <div className={styles.activeUsersContainer}>
      <div className={styles.activeUsersChart}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 20, right: 30, left: 10, bottom: 30 }}
          >
            <defs>
              <linearGradient id="orangeFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FE713E" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#FE713E" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="month"
              interval={0}
              tick={{ fill: "#323232" }}
              axisLine={{ stroke: "#BDBDBD" }}
              tickLine={false}
              label={{
                value: "Active Users by Month",
                position: "insideCenter",
                dy: 30,
                style: { fill: "#323232", fontSize: 24, fontWeight: 500 },
              }}
            />

            <YAxis
              tick={{ fill: "#323232" }}
              axisLine={{ stroke: "#BDBDBD" }}
              tickLine={false}
              tickFormatter={(v) => (v === 0 ? "" : ` ${v}`)}
              allowDecimals={false}
            />
            <Tooltip
              cursor={false}
              content={({ active, payload, label, coordinate }) => {
                if (!active || !payload?.length || !coordinate) return null;

                const { x, y } = coordinate;

                return (
                  <div
                    style={{
                      position: "absolute",
                      transform: `translate(${x - 110}px, ${y + 20}px)`,
                      pointerEvents: "none",
                    }}
                  >
                    <CustomTooltip
                      active={active}
                      payload={payload}
                      label={label}
                    />
                  </div>
                );
              }}
            />
            <Area
              type="stepAfter"
              dataKey="users"
              stroke="#FE713E"
              strokeWidth={2.5}
              fill="url(#orangeFill)"
              dot={{ r: 6, fill: "#FE713E" }}
              activeDot={{ r: 8 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ActiveUsersbyMonth;
