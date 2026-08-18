import { z } from 'zod'

import { isValidCpf, onlyDigits } from '../utils/format'

export const userSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Informe o nome.')
    .min(3, 'O nome deve ter no mínimo 3 caracteres.')
    .max(120, 'O nome deve ter no máximo 120 caracteres.'),
  email: z
    .string()
    .trim()
    .min(1, 'Informe o e-mail.')
    .max(180, 'O e-mail deve ter no máximo 180 caracteres.')
    .pipe(z.email('Informe um e-mail válido.')),
  cpf: z
    .string()
    .min(1, 'Informe o CPF.')
    .refine(isValidCpf, 'CPF inválido.')
    .transform(onlyDigits),
  phone: z
    .string()
    .min(1, 'Informe o telefone.')
    .refine(
      (value) => [10, 11].includes(onlyDigits(value).length),
      'Informe o DDD e o número completo.',
    )
    .transform(onlyDigits),
  birthDate: z
    .string()
    .min(1, 'Informe a data de nascimento.')
    .refine(
      (value) => new Date(value) <= new Date(),
      'A data deve ser anterior à data atual.',
    ),
})

export type UserSchema = z.infer<typeof userSchema>
