from fastapi import APIRouter
import pandas as pd

router = APIRouter()
from pathlib import Path
@router.get("/analytics")
def analytics():

    BASE_DIR = Path(__file__).resolve().parent.parent
    DATASET = BASE_DIR.parent / "dataset" / "pharma_sales.csv"

    df = pd.read_csv(DATASET)

    df["Revenue"] = df["Units_Sold"] * df["Unit_Price"]

    return {
        "summary": {
            "total_revenue": float(df["Revenue"].sum()),
            "total_units": int(df["Units_Sold"].sum()),
            "top_medicine": df.groupby("Medicine")["Revenue"].sum().idxmax(),
            "top_region": df.groupby("Region")["Revenue"].sum().idxmax()
        }
    }