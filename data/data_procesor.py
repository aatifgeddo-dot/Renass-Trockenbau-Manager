mport csv
import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
CSV_FILE = BASE_DIR / "projekts_table.csv"

def read_csv_data():
    """Task 1: Parse and inspect CSV project data."""
    if not CSV_FILE.exists():
        print("CSV file not found.")
        return []
    with open(CSV_FILE, mode="r", encoding="utf-8") as file:
        return list(csv.DictReader(file))

def generate_summary_stats(projects):
    """Task 2: Run standalone analytics or calculations."""
    total = len(projects)
    print(f"Total projects loaded: {total}")

def export_clean_json(projects):
    """Task 3: Convert data into another format for external use."""
    pass

if __name__ == "__main__":
    # Run tasks independently
    data = read_csv_data()
    generate_summary_stats(data)

	
