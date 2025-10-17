import { Book } from "../generated/prisma";
import prisma from "../config/prisma-client";
import slugify from "slugify";

export async function createBookService({
    title,
    author,
    slug,
}:Pick<Book, 'title' | 'author' | 'slug'>){

    const finalSlug = slug || slugify(title, { lower: true, strict: true });

    await prisma.book.create({
        data: {
            title,
            author,
            slug: finalSlug,
        }
    });
}
