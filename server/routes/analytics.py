from fastapi import APIRouter
import pandas as pd
from pathlib import Path

router = APIRouter()

@router.get("/analytics")
def analytics():

    BASE_DIR = Path(__file__).resolve().parent.parent
    DATASET = BASE_DIR.parent / "dataset" / "pharma_sales.csv"

    df = pd.read_csv(DATASET)

    # Create Revenue column
    df["Revenue"] = df["Units_Sold"] * df["Unit_Price"]

    # If Date is in full date format, convert it to month names
    df["Date"] = pd.to_datetime(df["Date"])
    df["Month"] = df["Date"].dt.strftime("%b")

    return {
        "summary": {
            "total_revenue": float(df["Revenue"].sum()),
            "total_units": int(df["Units_Sold"].sum()),
            "top_medicine": df.groupby("Medicine")["Revenue"].sum().idxmax(),
            "top_region": df.groupby("Region")["Revenue"].sum().idxmax(),
        },

        "monthly_sales": (
            df.groupby("Month")["Revenue"]
            .sum()
            .reset_index()
            .rename(columns={"Month": "month", "Revenue": "revenue"})
            .to_dict(orient="records")
        ),

        "region_sales": (
            df.groupby("Region")["Revenue"]
            .sum()
            .reset_index()
            .rename(columns={"Region": "region", "Revenue": "revenue"})
            .to_dict(orient="records")
        ),

        "medicine_sales": (
            df.groupby("Medicine")["Revenue"]
            .sum()
            .reset_index()
            .rename(columns={"Medicine": "medicine", "Revenue": "revenue"})
            .to_dict(orient="records")
        ),
    }