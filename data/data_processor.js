ibrahim adam
	
09:11 (0 minutes ago)
	
	
to me
const fs = require("fs");
const path = require("path");

const CSV_FILE = path.join(__dirname, "projekts_table.csv");
const JSON_OUTPUT = path.join(__dirname, "projects_clean.json");

/**
 * Task 1: Read and parse CSV data into an array of objects
 */
function readCsvData() {
  if (!fs.existsSync(CSV_FILE)) {
    console.error("CSV file not found:", CSV_FILE);
    return [];
  }

  const rawContent = fs.readFileSync(CSV_FILE, "utf-8").trim();
  const lines = rawContent.split(/\r?\n/);

  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((header) => header.trim());

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((val) => val.trim());
    const entry = {};
    headers.forEach((header, index) => {
      entry[header] = values[index] || "";
    });
    return entry;
  });
}

/**
 * Task 2: Run standalone summary analytics
 */
function generateSummaryStats(projects) {
  const total = projects.length;
  console.log(`Total projects loaded: ${total}`);

  // Example: Group projects by a 'status' column if it exists
  const statusCounts = projects.reduce((acc, project) => {
    const status = project.status || "Unknown";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  console.log("Projects by status:", statusCounts);
}

/**
 * Task 3: Export parsed data to a clean JSON file
 */
function exportCleanJson(projects) {
  fs.writeFileSync(JSON_OUTPUT, JSON.stringify(projects, null, 2), "utf-8");
  console.log("Exported clean JSON to:", JSON_OUTPUT);
}

// Main execution block
function runAllTasks() {
  const data = readCsvData();
  if (data.length > 0) {
    generateSummaryStats(data);
    exportCleanJson(data);
  }
}

runAllTasks();

