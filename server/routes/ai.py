from fastapi import APIRouter
from groq import Groq
from dotenv import load_dotenv
import os

from queries.ai_queries import get_ai_summary

load_dotenv()

router = APIRouter()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


@router.get("/ai-insights")
def ai_insights():

    try:

        data = get_ai_summary()

        summary = f"""
Total Revenue: ₹{data['revenue']:,.2f}

Total Units Sold: {data['units']}

Top Region:
{data['region']}

Top Medicine:
{data['medicine']}

Top Category:
{data['category']}
"""

        prompt = f"""
You are a Senior Pharmaceutical Business Analyst.

Analyze the following sales summary.

{summary}

Return the response in Markdown.

Use exactly these sections:

## 📈 Sales Overview

## 🔥 Key Trends

## 💡 Recommendations

## 📦 Inventory Suggestions

Rules:
- Maximum 120 words
- Use bullet points
- Highlight medicine and region names in **bold**
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are a Senior Pharmaceutical Business Analyst."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        return {
            "insights": response.choices[0].message.content
        }

    except Exception as e:

        return {
            "insights": str(e)
        }