import { Request, Response } from "express";
import { bookService } from "../service/book-service";

export async function bookController(req: Request, res: Response){
    try{
        const {title, author, slug} = req.body;

        await bookService({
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