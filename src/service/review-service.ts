import { Review } from "../generated/prisma";
import prisma from "../config/prisma-client"

export async function createReviewService({
    bookId,
    content,
    rating,

}: Pick<Review, 'bookId' | 'content' | 'rating'>)
{
        await prisma.review.create({
            data: { 
                bookId,
                content,
                rating,  
            },
        });
}