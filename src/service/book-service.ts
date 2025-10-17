import { Book } from "../generated/prisma";
import prisma from "../config/prisma-client";

export async function bookService({
    title,
    author,
    slug,
}:Pick<Book, 'title' | 'author' | 'slug'>){
    await prisma.book.create({
        data: {
            title,
            author,
            slug,
        }
    });
}
