//MELOCOTON: 12/3/2026

import React, { useState } from 'react';
import { donationService } from '../services/donationService';
import './DonationModal.css';

const PRESET_AMOUNTS = [100, 500, 1000, 2500];
const PAYMENT_METHODS = [
    { value: 'GCASH', label: 'GCash' },
    { value: 'PAYMAYA', label: 'PayMaya' },
    { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
];

const DonationModal = ({ isOpen, onClose, fundraiser, userId, onDonationSuccess }) => {
    const [amount, setAmount] = useState(500);
    const [customAmount, setCustomAmount] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('GCASH');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const finalAmount = customAmount ? parseFloat(customAmount) : amount;

    const handlePresetClick = (preset) => {
        setAmount(preset);
        setCustomAmount('');
        setError('');
    };

    const handleCustomAmountChange = (e) => {
        setCustomAmount(e.target.value);
        setAmount(null);
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!userId) {
            setError('Please log in to make a donation.');
            return;
        }

        if (!finalAmount || finalAmount <= 0) {
            setError('Please enter a valid donation amount greater than ₱0.');
            return;
        }

        setIsSubmitting(true);
        try {
            // Matches Donation.java entity fields exactly
            const payload = {
                user: { userId: Number(userId) },
                fundraiser: { fundraiserId: Number(fundraiser.fundraiserId || fundraiser.id) },
                paymentAmount: finalAmount,
                paymentMethod,
            };

            // 1. Create the PENDING donation record
            const savedDonation = await donationService.createDonation(payload);

            // 2. Confirm payment so status becomes COMPLETED and fundraiser currentAmount updates
            await donationService.updateDonationStatus(savedDonation.donationId, 'COMPLETED');

            setCustomAmount('');
            if (onDonationSuccess) onDonationSuccess();
            onClose();
        } catch (err) {
            setError(err.message || 'Something went wrong while processing your donation.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="bg-modal-overlay" onClick={onClose}>
            <div className="bg-modal-card" onClick={(e) => e.stopPropagation()}>
                <div className="bg-modal-header">
                    <div>
                        <span className="bg-modal-badge">Support Reforestation</span>
                        <h2>Donate to {fundraiser?.title || 'Campaign'}</h2>
                    </div>
                    <button className="bg-close-btn" onClick={onClose} aria-label="Close modal">
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="bg-donation-form">
                    {error && <div className="bg-error-banner">{error}</div>}

                    {/* Amount Selection */}
                    <div className="bg-form-group">
                        <label>Select Amount (PHP)</label>
                        <div className="bg-preset-grid">
                            {PRESET_AMOUNTS.map((preset) => (
                                <button
                                    type="button"
                                    key={preset}
                                    className={`bg-preset-chip ${amount === preset && !customAmount ? 'active' : ''}`}
                                    onClick={() => handlePresetClick(preset)}
                                >
                                    ₱{preset.toLocaleString()}
                                </button>
                            ))}
                        </div>
                        <input
                            type="number"
                            min="1"
                            step="any"
                            placeholder="Or enter custom amount (₱)"
                            value={customAmount}
                            onChange={handleCustomAmountChange}
                            className="bg-input"
                        />
                    </div>

                    {/* Payment Method */}
                    <div className="bg-form-group">
                        <label>Payment Method</label>
                        <div className="bg-payment-grid">
                            {PAYMENT_METHODS.map((method) => (
                                <label
                                    key={method.value}
                                    className={`bg-payment-option ${paymentMethod === method.value ? 'selected' : ''}`}
                                >
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value={method.value}
                                        checked={paymentMethod === method.value}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <span>{method.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Summary & Submit */}
                    <div className="bg-donation-summary">
                        <span>Total Contribution:</span>
                        <strong>₱{finalAmount ? finalAmount.toLocaleString() : '0'}</strong>
                    </div>

                    <div className="bg-modal-actions">
                        <button type="button" className="bg-btn-secondary" onClick={onClose} disabled={isSubmitting}>
                            Cancel
                        </button>
                        <button type="submit" className="bg-btn-primary" disabled={isSubmitting}>
                            {isSubmitting ? 'Processing...' : 'Confirm Donation'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DonationModal;