import { Sequelize, DataTypes } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false
});

// User Model
export const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  username: { type: DataTypes.STRING, unique: true, allowNull: false },
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING, allowNull: false }
});

// Project Model
export const Project = sequelize.define('Project', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  status: { type: DataTypes.STRING, defaultValue: 'active' }
});

// Task Model
export const Task = sequelize.define('Task', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  priority: { type: DataTypes.STRING, defaultValue: 'medium' },
  status: { type: DataTypes.STRING, defaultValue: 'todo' },
  category: { type: DataTypes.STRING, defaultValue: 'General' },
  dueDate: { type: DataTypes.DATEONLY }
});

// Invitation Model
export const Invitation = sequelize.define('Invitation', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  status: { type: DataTypes.STRING, defaultValue: 'pending' } // pending, accepted, declined
});

// Relationships
User.hasMany(Project, { foreignKey: 'ownerId' });
Project.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });

Project.hasMany(Task, { foreignKey: 'projectId' });
Task.belongsTo(Project, { foreignKey: 'projectId' });

User.hasMany(Task, { foreignKey: 'userId' });
Task.belongsTo(User, { foreignKey: 'userId' });

// Invitation Relationships
User.hasMany(Invitation, { as: 'SentInvitations', foreignKey: 'senderId' });
User.hasMany(Invitation, { as: 'ReceivedInvitations', foreignKey: 'receiverId' });
Project.hasMany(Invitation, { foreignKey: 'projectId' });
Invitation.belongsTo(User, { as: 'sender', foreignKey: 'senderId' });
Invitation.belongsTo(User, { as: 'receiver', foreignKey: 'receiverId' });
Invitation.belongsTo(Project, { foreignKey: 'projectId' });

// Initialize Database
export const initDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log('✅ SQL Database (SQLite) synchronized successfully.');
  } catch (error) {
    console.error('❌ SQL Database connection error:', error);
  }
};

export default sequelize;
