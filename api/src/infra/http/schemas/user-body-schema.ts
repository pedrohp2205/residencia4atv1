import { z } from 'zod'

export const userBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'O nome deve ter no mínimo 3 caracteres.')
    .max(120, 'O nome deve ter no máximo 120 caracteres.'),
  email: z.email('E-mail inválido.').max(180),
  cpf: z
    .string()
    .refine(
      (value) => value.replace(/\D/g, '').length === 11,
      'O CPF deve conter 11 dígitos.',
    ),
  phone: z
    .string()
    .refine(
      (value) => [10, 11].includes(value.replace(/\D/g, '').length),
      'O telefone deve conter DDD e 8 ou 9 dígitos.',
    ),
  birthDate: z.coerce
    .date('Data de nascimento inválida.')
    .refine(
      (value) => value <= new Date(),
      'A data de nascimento deve ser anterior à data atual.',
    ),
})

export type UserBody = z.infer<typeof userBodySchema>
