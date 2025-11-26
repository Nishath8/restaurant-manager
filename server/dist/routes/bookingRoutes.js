"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const bookingController_1 = require("../controllers/bookingController");
const router = express_1.default.Router();
router.post('/', bookingController_1.createBooking);
router.get('/:id', bookingController_1.getBooking);
router.delete('/:id', bookingController_1.deleteBooking);
router.patch('/:id', bookingController_1.updateBooking);
exports.default = router;
