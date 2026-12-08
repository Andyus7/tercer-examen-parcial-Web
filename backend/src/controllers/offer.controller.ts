import type { Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { Offer } from "../models/index.ts";
import type { IOffer } from "../models/Offer.ts";
import { generateSixDigitCode } from "../utils/generateCode.util.ts";

const MAX_CODE_ATTEMPTS = 10;

function offerResponse(offer: IOffer) {
  return {
    id: offer.id,
    name: offer.name,
    code: offer.code,
    discountPercentage: offer.discountPercentage,
    isUsed: offer.isUsed,
  };
}

export class OfferController {
  public async createOffer(req: Request, res: Response) {
    try {
      const { name, discountPercentage } = req.body;

      let code = generateSixDigitCode();
      let attempts = 1;
      while (await Offer.findOne({ where: { code } })) {
        if (attempts >= MAX_CODE_ATTEMPTS) {
          return res.status(409).json({ message: "could not generate a unique code" });
        }
        code = generateSixDigitCode();
        attempts++;
      }

      const offer = await Offer.create({ name, discountPercentage, code, isUsed: false });
      res.status(201).json(offerResponse(offer));
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return res.status(409).json({ message: "offer code already exists" });
      }
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async getOffers(_req: Request, res: Response) {
    try {
      const offers = await Offer.findAll({
        where: { isUsed: false },
        order: [["id", "ASC"]],
      });
      res.status(200).json(offers.map((offer) => offerResponse(offer)));
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }
}
