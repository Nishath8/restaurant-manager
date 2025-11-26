"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const staffController_1 = require("../controllers/staffController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
// Protect all staff routes
router.use(authMiddleware_1.authenticate);
router.get('/tables', staffController_1.getTables);
router.get('/bookings', staffController_1.getBookings);
router.post('/ai/suggest', staffController_1.getAiSuggestion);
exports.default = router;
