import { Request, Response } from "express";
import { reviewService } from "../service/review.service";

export async function reviewController(req: Request, res: Response){
    try{
        const { content, rating, bookId } = req.body;

        await reviewService({
            content,
            rating,
            bookId,
        });

        res.status(201).json({
            success: true,
            message: "Create review successfully",
            data: null, // replace null with actual review data when implemented
        });

    }catch(error: any){
        res.status(500).json({
            success: false,
            message: error?.message,
            data: null,
        });
    }
}