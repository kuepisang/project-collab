import prisma from "../config/prisma-client";
import { Review } from "../generated/prisma";

export async function reviewService({
    content,
    rating,
    bookId,
}:Pick<Review, 'content' | 'rating' | 'bookId'>){
    await prisma.review.create({
        data: {
            content,
            rating,
            bookId,
        }
    });
}