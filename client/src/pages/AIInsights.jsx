import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import {
  Brain,
  TrendingUp,
  Lightbulb,
  Package,
  Loader2,
} from "lucide-react";

export default function AIInsights() {
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInsights();
  }, []);

  const fetchInsights = async () => {
    try {
      const res = await axios.get("http://localhost:8000/ai-insights");
      setInsights(res.data.insights);
    } catch (err) {
      console.error(err);
      setInsights("Failed to generate AI insights.");
    } finally {
      setLoading(false);
    }
  };

  const extractSection = (title) => {
    if (!insights) return "";

    const regex = new RegExp(
      `##\\s.*?${title}([\\s\\S]*?)(?=##|$)`,
      "i"
    );

    const match = insights.match(regex);

    return match ? match[1].trim() : "";
  };

  const cards = [
    {
      title: "Sales Overview",
      icon: <TrendingUp size={24} />,
      color: "border-cyan-500",
      bg: "from-cyan-500/10 to-cyan-700/5",
      content: extractSection("Sales Overview"),
    },
    {
      title: "Key Trends",
      icon: <TrendingUp size={24} />,
      color: "border-orange-500",
      bg: "from-orange-500/10 to-orange-700/5",
      content: extractSection("Key Trends"),
    },
    {
      title: "Recommendations",
      icon: <Lightbulb size={24} />,
      color: "border-green-500",
      bg: "from-green-500/10 to-green-700/5",
      content: extractSection("Recommendations"),
    },
    {
      title: "Inventory Suggestions",
      icon: <Package size={24} />,
      color: "border-purple-500",
      bg: "from-purple-500/10 to-purple-700/5",
      content: extractSection("Inventory Suggestions"),
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-700 p-6 min-h-[400px]">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-indigo-500 to-cyan-500 p-3 rounded-xl shadow-lg">
            <Brain className="text-white" size={28} />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-white">
              AI Insights
            </h2>

            <p className="text-slate-400 text-sm">
              AI-powered business recommendations
            </p>
          </div>
        </div>

        <span className="px-4 py-2 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-medium">
          AI Generated
        </span>

      </div>

      {/* Loading */}
      {loading ? (
        <div className="flex flex-col items-center py-16">

          <Loader2
            className="animate-spin text-cyan-400 mb-4"
            size={45}
          />

          <p className="text-slate-300">
            Generating AI Insights...
          </p>

        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">

          {cards.map((card) => (
            <div
              key={card.title}
              className={`bg-gradient-to-br ${card.bg}
              border-l-4 ${card.color}
              border border-slate-700
              rounded-xl
              p-5
              hover:scale-[1.02]
              transition-all
              duration-300
              hover:shadow-xl`}
            >

              <div className="flex items-center gap-3 mb-4">

                <div className="text-cyan-400">
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {card.title}
                </h3>

              </div>

          <div
  className="
    max-w-none
    text-slate-200
    [&_p]:text-slate-200
    [&_li]:text-slate-200
    [&_strong]:text-white
    [&_strong]:font-semibold
    [&_ul]:list-disc
    [&_ul]:pl-5
    [&_h1]:text-white
    [&_h2]:text-white
    [&_h3]:text-white
  "
>
  <ReactMarkdown>{card.content}</ReactMarkdown>
</div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}