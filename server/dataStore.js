import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_FILE = path.join(__dirname, 'demo_db.json');

// Initialize data from file or empty arrays
let dbData = {
  users: [],
  tasks: [],
  projects: []
};

try {
  if (fs.existsSync(DB_FILE)) {
    const fileContent = fs.readFileSync(DB_FILE, 'utf8');
    dbData = JSON.parse(fileContent);
  } else {
    fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2));
  }
} catch (err) {
  console.error('Failed to load demo DB:', err);
}

// Save helper
const saveDB = () => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2));
  } catch (err) {
    console.error('Failed to save demo DB:', err);
  }
};

// Export actual data arrays (references to dbData fields)
export const demoUsers = dbData.users;
export const demoTasks = dbData.tasks;
export const demoProjects = dbData.projects;

// Helper to manually trigger save (call this after push/splice/update)
export const syncDemoDB = () => saveDB();

// Helper to find tasks by user
export const getDemoTasksForUser = (userId) => {
  return demoTasks.filter(task => task.user === userId);
};

// Helper to find projects by user
export const getDemoProjectsForUser = (userId) => {
  return demoProjects.filter(project => project.user === userId);
};
