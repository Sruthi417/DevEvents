'use server';

import Booking  from "@/database/booking.model";

import connectDB from "../mongodb";

export const createBooking = async({eventId,slug,email}:{eventId:string,slug:string,email:string})=>{
    try{
        await connectDB();
        const booking = (await Booking.create({eventId,slug,email}));

    }
    catch(e){
    console.error('create booking fsiled',e);
    return {success:false,error:e};
    }
}