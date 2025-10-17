import { Request, Response } from "express";
import { createReviewService } from "../service/review-service";

export async function createReviewController(req: Request, res: Response){
    try{
        const {bookId, content, rating} = req.body;

        await createReviewService({
            bookId,
            content,
            rating,
        })

        res.status(500).json({
            success: true,
            message: "Create review successfully",
            data: {bookId, content, rating},
        })

    }catch(error: any){
        res.status(500).json({
            success: false,
            message: error?.message,
            data: null,
        })
    }
}