from database.db import get_connection


def get_summary():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            ROUND(SUM(units_sold * unit_price),2) AS total_revenue,
            SUM(units_sold) AS total_units
        FROM sales
    """)

    summary = cursor.fetchone()

    cursor.execute("""
        SELECT medicine
        FROM sales
        GROUP BY medicine
        ORDER BY SUM(units_sold * unit_price) DESC
        LIMIT 1
    """)

    summary["top_medicine"] = cursor.fetchone()["medicine"]

    cursor.execute("""
        SELECT region
        FROM sales
        GROUP BY region
        ORDER BY SUM(units_sold * unit_price) DESC
        LIMIT 1
    """)

    summary["top_region"] = cursor.fetchone()["region"]

    cursor.close()
    conn.close()

    return summary


def get_monthly_sales():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            DATE_FORMAT(sale_date, '%b') AS month,
            ROUND(SUM(units_sold * unit_price),2) AS revenue
        FROM sales
        GROUP BY
            MONTH(sale_date),
            DATE_FORMAT(sale_date, '%b')
        ORDER BY MONTH(sale_date);
    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return data

def get_region_sales():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            region,
            ROUND(SUM(units_sold * unit_price),2) AS revenue
        FROM sales
        GROUP BY region
    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return data


def get_medicine_sales():

    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT
            medicine,
            ROUND(SUM(units_sold * unit_price),2) AS revenue
        FROM sales
        GROUP BY medicine
    """)

    data = cursor.fetchall()

    cursor.close()
    conn.close()

    return data