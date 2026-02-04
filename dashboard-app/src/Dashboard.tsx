import { useEffect, useState } from 'react';
import { socket } from './socket';
import type { DashboardData } from './types';

const DASHBOARD_API = 'http://localhost:3000/dashboard';

const Dashboard = () => {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchDashboard = async (): Promise<void> => {
        setLoading(true);
        try {
            const res = await fetch(DASHBOARD_API);
            if (!res.ok) throw new Error('Failed to fetch dashboard data');
            const json: DashboardData = await res.json();
            setData(json);
        } catch (error) {
            console.error('Error fetching dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
        console.log('Dashboard mounted');

        const handleDashboardUpdate = (): void => {
            console.log('Dashboard updated....');
            fetchDashboard();
        };

        // Listening websocket event
        socket.on('DASHBOARD_DATA_UPDATED', handleDashboardUpdate);

        // Stop Listening websocket event
        return () => {
            console.log('Dashboard unmounted, removing listener');
            socket.off('DASHBOARD_DATA_UPDATED', handleDashboardUpdate);
        };
    }, []);

    if (loading) return <p>Loading...</p>;
    if (!data) return <p>No data available</p>;

    return (
        <div>
            <h1>Dashboard</h1>
            <p>Total Sales: {data.totalSales}</p>
            <p>Orders: {data.orders}</p>
        </div>
    );
}

export default Dashboard;