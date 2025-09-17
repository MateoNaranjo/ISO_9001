import React, { useState, useEffect } from 'react';
import { getQualityData, createQualityRecord, updateQualityRecord } from '../services/api';

const QualityPage = () => {
    const [qualityRecords, setQualityRecords] = useState([]);
    const [formData, setFormData] = useState({ title: '', description: '', status: '' });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchQualityData();
    }, []);

    const fetchQualityData = async () => {
        const data = await getQualityData();
        setQualityRecords(data);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await updateQualityRecord(editingId, formData);
        } else {
            await createQualityRecord(formData);
        }
        setFormData({ title: '', description: '', status: '' });
        setEditingId(null);
        fetchQualityData();
    };

    const handleEdit = (record) => {
        setFormData({ title: record.title, description: record.description, status: record.status });
        setEditingId(record.id);
    };

    return (
        <div>
            <h1>Quality Management</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Title"
                    required
                />
                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Description"
                    required
                />
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                >
                    <option value="">Select Status</option>
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Closed">Closed</option>
                </select>
                <button type="submit">{editingId ? 'Update' : 'Create'} Record</button>
            </form>
            <ul>
                {qualityRecords.map(record => (
                    <li key={record.id}>
                        <h2>{record.title}</h2>
                        <p>{record.description}</p>
                        <p>Status: {record.status}</p>
                        <button onClick={() => handleEdit(record)}>Edit</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default QualityPage;