import { useEffect, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

export default function AIInsights() {
    const [insight, setInsight] = useState("Generating AI Insights...");

    useEffect(() => {
        const fetchInsights = async () => {
            try {
                const res = await axios.get("http://localhost:8000/ai-insights");
                setInsight(res.data.insights);
            } catch (err) {
                console.error(err);
                setInsight("Failed to generate AI insights.");
            }
        };

        fetchInsights();
    }, []);

    return (
        <div className="h-80 overflow-y-auto pr-2 text-slate-200">
            <ReactMarkdown>
                {insight}
            </ReactMarkdown>
        </div>
    );
}