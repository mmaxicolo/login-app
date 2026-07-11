import mongoose from "mongoose";

const productoSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type : String,
        trim : true
    },
    margen: {
        type : Number,
    },
    packaging: {
        type : Number,
    },
    aggregate: {
        type : Number,
    },
    amountRecipe: {
        type : Number,
    },
    ingredientes: [{
        id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Ingrediente'
        },
        amount: Number,
    }],
}, { timestamps: true });

export default mongoose.model('Producto', productoSchema);