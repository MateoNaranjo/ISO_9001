import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';

const QualityDashboard = () => {
    const [qualityData, setQualityData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQualityData = async () => {
            try {
                const response = await axios.get('/api/quality');
                setQualityData(response.data);
            } catch (error) {
                console.error('Error fetching quality data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchQualityData();
    }, []);

    const chartData = {
        labels: qualityData.map(record => record.title),
        datasets: [
            {
                label: 'Quality Metrics',
                data: qualityData.map(record => record.status),
                backgroundColor: 'rgba(75, 192, 192, 0.6)',
            },
        ],
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h2>Quality Dashboard</h2>
            <Bar data={chartData} />
        </div>
    );
};

export default QualityDashboard;