import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Adjust the base URL as needed
    headers: {
        'Content-Type': 'application/json',
    },
});

// Quality Records API calls
export const getQualityData = async () => {
    const response = await api.get('/quality');
    return response.data;
};

export const createQualityRecord = async (data) => {
    const response = await api.post('/quality', data);
    return response.data;
};

export const updateQualityRecord = async (id, data) => {
    const response = await api.put(`/quality/${id}`, data);
    return response.data;
};

export const deleteQualityRecord = async (id) => {
    const response = await api.delete(`/quality/${id}`);
    return response.data;
};

export default api;