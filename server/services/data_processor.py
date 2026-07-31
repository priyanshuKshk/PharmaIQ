import pandas as pd

def process_sales_data(file_path):

    df = pd.read_csv(file_path)

    df["Revenue"] = df["Units_Sold"] * df["Unit_Price"]

    analytics = {
        "summary": {
            "total_revenue": float(df["Revenue"].sum()),
            "total_units": int(df["Units_Sold"].sum()),
            "total_records": len(df),
            "top_medicine": df.groupby("Medicine")["Revenue"].sum().idxmax(),
            "top_region": df.groupby("Region")["Revenue"].sum().idxmax()
        },

        "region_sales": (
            df.groupby("Region")["Revenue"]
            .sum()
            .reset_index()
            .to_dict(orient="records")
        ),

        "medicine_sales": (
            df.groupby("Medicine")["Revenue"]
            .sum()
            .reset_index()
            .to_dict(orient="records")
        ),

        "monthly_sales": (
            df.groupby("Date")["Revenue"]
            .sum()
            .reset_index()
            .to_dict(orient="records")
        )
    }

    return analytics