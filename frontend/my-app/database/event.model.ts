import mongoose, { Schema, model, models, Document } from 'mongoose';

/**
 * Interface representing an Event document in MongoDB
 */
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { 
      type: String, 
      required: [true, 'Title is required'], 
      trim: true 
    },
    slug: { 
      type: String, 
      unique: true, 
      index: true 
    },
    description: { 
      type: String, 
      required: [true, 'Description is required'] 
    },
    overview: { 
      type: String, 
      required: [true, 'Overview is required'] 
    },
    image: { 
      type: String, 
      required: [true, 'Image URL is required'] 
    },
    venue: { 
      type: String, 
      required: [true, 'Venue is required'] 
    },
    location: { 
      type: String, 
      required: [true, 'Location is required'] 
    },
    date: { 
      type: String, 
      required: [true, 'Date is required'] 
    },
    time: { 
      type: String, 
      required: [true, 'Time is required'] 
    },
    mode: { 
      type: String, 
      required: [true, 'Mode is required'] 
    },
    audience: { 
      type: String, 
      required: [true, 'Audience is required'] 
    },
    agenda: { 
      type: [String], 
      required: [true, 'Agenda is required'],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'Agenda must contain at least one item'
      }
    },
    organizer: { 
      type: String, 
      required: [true, 'Organizer is required'] 
    },
    tags: { 
      type: [String], 
      required: [true, 'Tags are required'],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'Tags must contain at least one item'
      }
    },
  },
  { 
    timestamps: true, // Auto-generate createdAt and updatedAt
    strict: true 
  }
);

/**
 * Pre-save hook for slug generation, date normalization, and time formatting
 */
EventSchema.pre('save', async function (this: IEvent) {
  // Generate URL-friendly slug from title if title is modified
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove non-word chars
      .replace(/[\s_-]+/g, '-') // Replace spaces/underscores with hyphens
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  }

  // Normalize date to ISO format for consistency
  if (this.isModified('date')) {
    const dateObj = new Date(this.date);
    if (isNaN(dateObj.getTime())) {
      throw new Error('Invalid date provided. Please provide a valid date string.');
    }
    this.date = dateObj.toISOString();
  }

  // Ensure time is stored in a consistent trimmed uppercase format
  if (this.isModified('time')) {
    this.time = this.time.trim().toUpperCase();
  }
});

const Event = models.Event || model<IEvent>('Event', EventSchema);
export default Event;
