//MELOCOTON: 12/3/2026

import { useEffect, useState } from 'react';
import { donationService } from '../services/donationService';
import './DonationModal.css';
import './DonationTrackingModal.css';

const TRACKING_STEPS = [
    { key: 'PENDING', label: 'Donation Recorded', desc: 'Your pledge has been logged in Donation Tracking.' },
    { key: 'COMPLETED', label: 'Payment Verified & Allocated', desc: 'Funds have been added to the fundraiser goal.' },
    { key: 'SITE_ACTIVE', label: 'Reforestation Site Active', desc: 'Partner organization is managing site planting.' },
];

const DonationTrackingModal = ({ isOpen, onClose, donation }) => {
    const [trackingRecord, setTrackingRecord] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = storedUser.userId || storedUser.id;

    useEffect(() => {
        if (!isOpen || !donation || !userId) return;

        const fetchTracking = async () => {
            setLoading(true);
            setError('');
            try {
                const records = await donationService.getTrackingByUser(userId);
                const match = Array.isArray(records)
                    ? records.find((r) => r.donation?.donationId === donation.donationId)
                    : null;
                setTrackingRecord(match || null);
            } catch {
                setError('Unable to load tracking updates right now.');
            } finally {
                setLoading(false);
            }
        };

        fetchTracking();
    }, [isOpen, donation, userId]);

    if (!isOpen || !donation) return null;

    const currentStatus = (trackingRecord?.paymentStatus || donation.paymentStatus || 'PENDING').toUpperCase();
    const activeStepIndex = currentStatus === 'COMPLETED' ? 1 : 0;

    return (
        <div className="bg-modal-overlay" onClick={onClose}>
            <div className="bg-modal-card bg-tracking-card" onClick={(e) => e.stopPropagation()}>
                <div className="bg-modal-header">
                    <div>
                        <span className="bg-modal-badge">Impact Tracker</span>
                        <h2>Donation #{donation.donationId}</h2>
                    </div>
                    <button type="button" className="bg-close-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="bg-tracking-meta">
                    <div>
                        <small>Campaign</small>
                        <p>{donation.fundraiser?.title || 'Reforestation Fundraiser'}</p>
                    </div>
                    <div>
                        <small>Amount Contributed</small>
                        <p className="bg-green-text">₱{Number(donation.paymentAmount || 0).toLocaleString()}</p>
                    </div>
                </div>

                {loading ? (
                    <p className="bg-status-msg">Loading reforestation progress...</p>
                ) : error ? (
                    <div className="bg-error-banner">{error}</div>
                ) : (
                    <>
                        <div className="bg-stepper">
                            {TRACKING_STEPS.map((step, index) => {
                                const isCompleted = currentStatus !== 'FAILED' && index <= activeStepIndex;
                                return (
                                    <div key={step.key} className={`bg-step-item ${isCompleted ? 'completed' : ''}`}>
                                        <div className="bg-step-indicator">
                                            {isCompleted ? '✓' : index + 1}
                                        </div>
                                        <div className="bg-step-content">
                                            <h4>{step.label}</h4>
                                            <p>{step.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {donation.fundraiser?.site?.progressReport && (
                            <div className="bg-remarks-box">
                                <strong>Site Progress Report:</strong>
                                <p>{donation.fundraiser.site.progressReport}</p>
                            </div>
                        )}
                    </>
                )}

                <div className="bg-modal-actions" style={{ marginTop: '1.25rem' }}>
                    <button type="button" className="bg-btn-primary" onClick={onClose}>Done</button>
                </div>
            </div>
        </div>
    );
};

export default DonationTrackingModal;