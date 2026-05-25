import mongoose from "mongoose";
import Payment from "@/models/Payments";
import { NextResponse } from "next/server";

// CONNECT DB (reuse pattern optional)
const connectDB = async () => {
  if (mongoose.connections[0].readyState) 
    return;

       await mongoose.connect(process.env.MONGO_URI);
  // await mongoose.connect("mongodb://localhost:27017/tea-stall-management");
};

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    const payment = await Payment.create({
      name: body.name,
      amount: body.amount,
      to_user: body.to_user,
      message: body.message,
      payment_id: body.payment_id,
      status: "completed",
    });

    return NextResponse.json({
      success: true,
      payment,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}

// get request form the database
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const username = searchParams.get("username");

    const payments = await Payment.find({ to_user: username })
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      payments,
    });

  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error.message,
    });
  }
}