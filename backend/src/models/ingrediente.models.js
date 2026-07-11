import mongoose from "mongoose";

const ingredienteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type : String,
        trim : true,
    },
    cost: {
        type : Number,
    },
    unit: {
        type : String,
        trim : true
    },
    amount: {
        type : Number,
    }
}, { timestamps: true });

export default mongoose.model('Ingrediente', ingredienteSchema);