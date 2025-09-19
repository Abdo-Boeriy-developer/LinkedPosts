import z from "zod";
export const schema = z
  .object({
    name: z.string().min(5, { message: "min 6 Caretuce " }).max(12),
    email: z.email(),
    password: z
      .string()
      .min(5, { message: "min 6 Caretuce" })
      .max(12, { message: "MUST 12 Caretuce" })
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),

    rePassword: z
      .string()
      .min(5, { message: "min 6 Caretuce" })
      .max(12)
      .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
    dateOfBirth: z.coerce.date("Date is Requerid"),
    gender: z.string(),
    // })
  })
  .refine((value) => value.password === value.rePassword, {
    path: ["rePassword"],
    message: "Password not Match",
  });
