import axios from 'axios';

const API_BASE = 'http://localhost:8080/api';

export const getAllGroups = () => axios.get(`${API_BASE}/groups`);
export const addGroup = (groupData) => axios.post(`${API_BASE}/groups`, groupData);
// Add more service functions as needed
queueMicrotas