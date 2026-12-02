//MELOCOTON: 12/3/2026
const API_BASE_URL = 'http://localhost:8080/api';

export const donationService = {
    // 1. Submit a new donation (creates Donation + DonationTracking as PENDING)
    createDonation: async (donationPayload) => {
        const response = await fetch(`${API_BASE_URL}/donations`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(donationPayload),
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to process donation');
        }
        return response.json();
    },

    // 2. Confirm or fail a donation (updates status to COMPLETED and adds funds to fundraiser)
    updateDonationStatus: async (donationId, paymentStatus) => {
        const response = await fetch(`${API_BASE_URL}/donations/${donationId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ paymentStatus }),
        });
        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Failed to update donation status');
        }
        return response.json();
    },

    // 3. Get all donations made by a specific user
    getDonationsByUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/donations/user/${userId}`);
        if (!response.ok) {
            throw new Error('Failed to load your donation history');
        }
        return response.json();
    },

    // 4. Get all donations for a specific fundraiser campaign
    getDonationsByFundraiser: async (fundraiserId) => {
        const response = await fetch(`${API_BASE_URL}/donations/fundraiser/${fundraiserId}`);
        if (!response.ok) {
            throw new Error('Failed to load fundraiser donations');
        }
        return response.json();
    },

    // 5. Get all donation tracking records for a specific user
    getTrackingByUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/donation-tracking/user/${userId}`);
        if (!response.ok) {
            throw new Error('Failed to load donation tracking details');
        }
        return response.json();
    },

    // 6. Get total completed donations for a user
    getTotalCompletedByUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/donation-tracking/user/${userId}/total`);
        if (!response.ok) {
            throw new Error('Failed to load total completed donations');
        }
        return response.json();
    },
};