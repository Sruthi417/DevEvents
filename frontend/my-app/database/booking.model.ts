import mongoose, { Schema, model, models, Document, Types } from 'mongoose';

/**
 * Interface representing a Booking document in MongoDB
 */
export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    eventId: { 
      type: Schema.Types.ObjectId, 
      ref: 'Event', 
      required: [true, 'Event ID is required'],
      index: true // Faster queries for bookings by event
    },
    email: { 
      type: String, 
      required: [true, 'Email is required'], 
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
  },
  { 
    timestamps: true // Auto-generate createdAt and updatedAt
  }
);

/**
 * Pre-save hook to verify the referenced event exists
 */
BookingSchema.pre('save', async function (this: IBooking) {
  // Check if the Event exists in the database
  // We use mongoose.models.Event to avoid circular dependencies in some environments
  const EventModel = mongoose.models.Event || mongoose.model('Event');
  const eventExists = await EventModel.exists({ _id: this.eventId });
  
  if (!eventExists) {
    throw new Error(`Validation failed: Event with ID ${this.eventId} does not exist.`);
  }
});

const Booking = models.Booking || model<IBooking>('Booking', BookingSchema);
export default Booking;
