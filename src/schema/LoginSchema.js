import z from "zod";
export const schema = z.object({
  email: z.email(),
  password: z
    .string()
    .min(5, { message: "min 6 Caretuce" })
    .max(12, { message: "MUST 12 Caretuce" })
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
});

