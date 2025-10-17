import slugify from "slugify";

export const createSlug = (title: any) => {
  return slugify(title, { lower: true, strict: true });
};
