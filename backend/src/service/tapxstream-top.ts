import axios from "axios";
import { Request, Response, NextFunction } from "express";

export const sendSMS = async (req: Request, res: Response, next: NextFunction) => {
  const { mobile, otp } = req.body;

  try {
    const message = `Dear User, Your OTP for Tap Xstream is ${otp}. The OTP is valid for 10 minutes.`;

    const apiUrl =
      `https://api.voicensms.in/SMSAPI/webresources/CreateSMSCampaignGet` +
      `?ukey=IfbQrsFvMJV51oHPJwbTUOsph` +
      `&msisdn=${mobile}` +
      `&language=0` +
      `&credittype=7` +
      `&senderid=THDAMC` +
      `&templateid=1707172734528334056` +
      `&message=${encodeURIComponent(message)}`;

    await axios.get(apiUrl);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
    });
  } catch (error) {
    next(error);
  }
};
