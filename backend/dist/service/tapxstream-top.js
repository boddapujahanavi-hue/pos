"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendSMS = void 0;
const axios_1 = __importDefault(require("axios"));
const sendSMS = async (req, res, next) => {
    const { mobile, otp } = req.body;
    try {
        const message = `Dear User, Your OTP for Tap Xstream is ${otp}. The OTP is valid for 10 minutes.`;
        const apiUrl = `https://api.voicensms.in/SMSAPI/webresources/CreateSMSCampaignGet` +
            `?ukey=IfbQrsFvMJV51oHPJwbTUOsph` +
            `&msisdn=${mobile}` +
            `&language=0` +
            `&credittype=7` +
            `&senderid=THDAMC` +
            `&templateid=1707172734528334056` +
            `&message=${encodeURIComponent(message)}`;
        await axios_1.default.get(apiUrl);
        return res.status(200).json({
            success: true,
            message: "OTP sent successfully",
        });
    }
    catch (error) {
        next(error);
    }
};
exports.sendSMS = sendSMS;
