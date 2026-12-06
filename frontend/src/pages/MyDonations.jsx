//MELOCOTON: 12/3/2026

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { donationService } from '../services/donationService';
import DonationTrackingModal from '../components/DonationTrackingModal';
import './MyDonations.css';

const MyDonations = () => {
    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedDonation, setSelectedDonation] = useState(null);

    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = storedUser.userId || storedUser.id;

    const loadDonations = async () => {
        if (!userId) {
            setLoading(false);
            setError('Please log in to view your donation history.');
            return;
        }
        try {
            const data = await donationService.getDonationsByUser(userId);
            setDonations(Array.isArray(data) ? data : []);
        } catch (err) {
            setError(err.message || 'Failed to load donations.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDonations();
    }, [userId]);

    const handleCompletePending = async (donationId) => {
        try {
            await donationService.updateDonationStatus(donationId, 'COMPLETED');
            loadDonations();
        } catch (err) {
            setError(err.message || 'Failed to confirm payment.');
        }
    };

    const totalContributed = donations
        .filter((d) => d.paymentStatus === 'COMPLETED')
        .reduce((sum, d) => sum + Number(d.paymentAmount || 0), 0);

    const uniqueCampaigns = new Set(
        donations.map((d) => d.fundraiser?.fundraiserId)
    ).size;

    const estimatedTrees = Math.floor(totalContributed / 100);

    return (
        <div className="bg-donations-page">
            <div className="current-page-indicator" aria-label="Current page">
                <span>{storedUser.role || 'Account'}</span>
                <span aria-hidden="true">/</span>
                <span aria-current="page">My Donations</span>
            </div>
            <div className="bg-page-header">
                <div>
                    <h1>My Donations & Impact</h1>
                    <p>Track how your contributions are helping restore Philippine forests.</p>
                </div>
                <Link to="/user" className="bg-btn-primary" style={{ textDecoration: 'none' }}>
                    + Support a Campaign
                </Link>
            </div>

            <div className="bg-stats-grid">
                <div className="bg-stat-card">
                    <span className="bg-stat-label">Total Completed Donations</span>
                    <strong className="bg-stat-value">₱{totalContributed.toLocaleString()}</strong>
                </div>
                <div className="bg-stat-card">
                    <span className="bg-stat-label">Campaigns Supported</span>
                    <strong className="bg-stat-value">{uniqueCampaigns}</strong>
                </div>
                <div className="bg-stat-card">
                    <span className="bg-stat-label">Est. Seedlings Funded</span>
                    <strong className="bg-stat-value">🌱 {estimatedTrees}</strong>
                </div>
            </div>

            {loading ? (
                <div className="bg-empty-state">Loading your contributions...</div>
            ) : error ? (
                <div className="bg-error-banner">{error}</div>
            ) : donations.length === 0 ? (
                <div className="bg-empty-state">
                    <h3>No donations yet</h3>
                    <p>Your reforestation journey starts with your first contribution.</p>
                    <Link to="/user" className="bg-btn-primary" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '0.75rem' }}>
                        Explore Active Fundraisers
                    </Link>
                </div>
            ) : (
                <div className="bg-donation-list">
                    {donations.map((donation) => (
                        <div key={donation.donationId} className="bg-donation-row-card">
                            <div className="bg-donation-info">
                                <div className="bg-donation-top">
                                    <span className="bg-status-pill">{donation.paymentStatus}</span>
                                    <span className="bg-donation-date">
                                        {donation.donatedAt
                                            ? new Date(donation.donatedAt).toLocaleDateString()
                                            : 'Recent'}
                                    </span>
                                </div>
                                <h3>{donation.fundraiser?.title || 'Reforestation Fundraiser'}</h3>
                                <p className="bg-donation-method">
                                    Paid via <strong>{donation.paymentMethod}</strong>
                                </p>
                            </div>

                            <div className="bg-donation-right">
                                <div className="bg-donation-amount">
                                    ₱{Number(donation.paymentAmount || 0).toLocaleString()}
                                </div>
                                {donation.paymentStatus === 'PENDING' && (
                                    <button
                                        className="bg-btn-primary"
                                        onClick={() => handleCompletePending(donation.donationId)}
                                    >
                                        Confirm Payment
                                    </button>
                                )}
                                <button
                                    className="bg-btn-outline"
                                    onClick={() => setSelectedDonation(donation)}
                                >
                                    Track Impact
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <DonationTrackingModal
                isOpen={Boolean(selectedDonation)}
                onClose={() => setSelectedDonation(null)}
                donation={selectedDonation}
            />
        </div>
    );
};

export default MyDonations;