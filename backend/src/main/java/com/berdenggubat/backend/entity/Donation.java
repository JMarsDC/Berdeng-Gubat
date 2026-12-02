//MELOCOTON: 12/2/2026

package com.berdenggubat.backend.entity;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "donations")
public class Donation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int donationId;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "fundraiser_id", nullable = false)
    private Fundraiser fundraiser;

    private Double paymentAmount;
    private String paymentMethod;
    private String paymentStatus;
    private LocalDateTime donatedAt;

    public Donation(){}

    //donationId getter & setter
    public int getDonationId(){
        return donationId;
    }
    public void setDonationId(
            int donationId
    ){
        this.donationId = donationId;
    }

    //user getter & setter
    public User getUser(){
        return user;
    }
    public void setUser(
            User user
    ){
        this.user = user;
    }

    //fundraiser getter & setter
    public Fundraiser getFundraiser(){
        return fundraiser;
    }
    public void setFundraiser(
            Fundraiser fundraiser
    ){
        this.fundraiser = fundraiser;
    }

    //paymentAmount getter & setter
    public Double getPaymentAmount(){
        return paymentAmount;
    }
    public void setPaymentAmount(
            Double paymentAmount
    ){
        this.paymentAmount = paymentAmount;
    }

    //paymentMethod getter & setter
    public String getPaymentMethod(){
        return paymentMethod;
    }
    public void setPaymentMethod(
            String paymentMethod
    ){
        this.paymentMethod = paymentMethod;
    }

    //paymentStatus getter & setter
    public String getPaymentStatus(){
        return paymentStatus;
    }
    public void setPaymentStatus(
            String paymentStatus
    ){
        this.paymentStatus = paymentStatus;
    }

    //donatedAt getter & setter
    public LocalDateTime getDonatedAt(){
        return donatedAt;
    }
    public void setDonatedAt(
            LocalDateTime donatedAt
    ){
        this.donatedAt = donatedAt;
    }

}
