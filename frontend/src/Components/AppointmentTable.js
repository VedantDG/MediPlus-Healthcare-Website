import React, { useState, useEffect } from 'react';
import { Table, Button, Alert } from 'react-bootstrap';
import './AppointmentTable.css';

const AppointmentTable = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const response = await fetch('http://localhost:5000/api/appointments');
            if (!response.ok) {
                throw new Error('Failed to fetch appointments');
            }
            const data = await response.json();
            setAppointments(data);
            setError('');
        } catch (err) {
            setError('Error fetching appointments: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        try {
            const response = await fetch(`http://localhost:5000/api/appointments/${id}/cancel`, {
                method: 'PUT'
            });
            
            if (!response.ok) {
                throw new Error('Failed to cancel appointment');
            }
            
            setSuccess('Appointment cancelled successfully');
            fetchAppointments(); // Refresh the list
        } catch (err) {
            setError('Error cancelling appointment: ' + err.message);
        }
    };

    const formatDate = (dateString) => {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    if (loading) {
        return <div className="text-center mt-5">Loading appointments...</div>;
    }

    return (
        <div className="appointment-table-container">
            <h2 className="text-center mb-4">Appointment List</h2>
            
            {error && <Alert variant="danger">{error}</Alert>}
            {success && <Alert variant="success">{success}</Alert>}

            <Table striped bordered hover responsive>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Service</th>
                        <th>Date</th>
                        <th>Time Slot</th>
                        <th>Contact</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map((appointment) => (
                        <tr key={appointment._id}>
                            <td>{appointment.name}</td>
                            <td>{appointment.service}</td>
                            <td>{formatDate(appointment.date)}</td>
                            <td>{appointment.timeSlot}</td>
                            <td>
                                <div>Email: {appointment.email}</div>
                                <div>Phone: {appointment.phone}</div>
                            </td>
                            <td>
                                <span className={`status-badge status-${appointment.status}`}>
                                    {appointment.status}
                                </span>
                            </td>
                            <td>
                                {appointment.status !== 'cancelled' && (
                                    <Button 
                                        variant="danger" 
                                        size="sm"
                                        onClick={() => handleCancel(appointment._id)}
                                    >
                                        Cancel
                                    </Button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default AppointmentTable; 