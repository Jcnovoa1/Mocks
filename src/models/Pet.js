import mongoose from 'mongoose';

const petCollection = 'pets';
const petSchema = new mongoose.Schema({
    name: String,
    type: String,
    adopted: { type: Boolean, default: false },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'users', default: null }
});

export const petModel = mongoose.model(petCollection, petSchema);