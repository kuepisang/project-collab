import { Request, Response } from "express";
import { createBookService } from "../service/book-service";

export async function createBookController(req: Request, res: Response){
    try{
        const {title, author, slug} = req.body;

        await createBookService({
            title,
            author,
            slug,
        })

        res.status(500).json({
            success: true,
            message: "Create book successfully",
            data: {title, author, slug},
        })

    }catch(error: any){
        res.status(500).json({
            success: false,
            message: error?.message,
            data: null,
        })
    }
}