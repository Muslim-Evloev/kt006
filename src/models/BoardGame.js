import mongoose from "mongoose";

const boardGameSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Укажите название настольной игры!"],
        trim: true
    },
    playersMin: {
        type: Number,
        required: [true, "Укажите минимальное количество игроков!"],
        min: [1, "Минимальное количество игроков не может быть меньше 1!"]
    },
    playersMax: {
        type: Number,
        required: [true, "Укажите максимальное количество игроков!"],
        min: [1, "Максимальное количество игроков не может быть меньше 1!"]
    },
    ageLimit: {
        type: Number,
        required: [true, "Укажите возрастное ограничение!"],
        min: [0, "Возрастное ограничение не может быть отрицательным!"]
    },
    price: {
        type: Number,
        required: [true, "Укажите цену настольной игры!"],
        min: [0, "Цена не может быть отрицательной!"]
    },
    images: {
        type: [String],
        default: []
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
    }
});

export default mongoose.model("BoardGame", boardGameSchema);
