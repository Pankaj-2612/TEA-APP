"use server"
import razorpay from "razorpay";
import mongoose from "mongoose";
import User from "@/models/Users";
import Payment from "@/models/Payments";
import connectDb from "@/db/connectDb";

export const initiatePayment = async (amount, email) => {
    try {
        await connectDb();
        var instance = new Razorpay({ key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, key_secret: process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET })

        instance.orders.create({
            amount: 50000,
            currency: "<currency>",
            receipt: "receipt#1",
            notes: {
                key1: "value3",
                key2: "value2"
            }
        })
            .then((order) => {
                console.log(order);
                // Save payment details to MongoDB
                const payment = new Payment({
                    name: email,
                    amount: amount,
                    status: "pending"
                });
                payment.save();
            })
            .catch((err) => {
                console.log(err);
            });

    }
    catch (error) {
        console.error("Error initiating payment:", error);
        throw new Error("Failed to initiate payment");
    }
    };  
