import { FormEvent, useState } from 'react'

import { UserSchema, userSchema } from '../schemas/user-schema'
import { ApiError } from '../services/api'
import { User, createUser, updateUser } from '../services/users'
import { formatCpf, formatPhone } from '../utils/format'
import { Modal } from './Modal'

interface UserFormProps {
  user: User | null
  onClose: () => void
  onSaved: () => void
}

type FormValues = Record<keyof UserSchema, string>
type FormErrors = Partial<Record<keyof UserSchema, string>>

export function UserForm({ user, onClose, onSaved }: UserFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: user?.name ?? '',
    email: user?.email ?? '',
    cpf: user ? formatCpf(user.cpf) : '',
    phone: user ? formatPhone(user.phone) : '',
    birthDate: user?.birthDate ?? '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  function setValue(field: keyof FormValues, value: string) {
    setValues((state) => ({ ...state, [field]: value }))
    setErrors((state) => ({ ...state, [field]: undefined }))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const result = userSchema.safeParse(values)

    if (!result.success) {
      const fieldErrors: FormErrors = {}

      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof FormValues

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message
        }
      }

      setErrors(fieldErrors)
      return
    }

    setSaving(true)
    setFormError(null)

    try {
      if (user) {
        await updateUser(user.id, result.data)
      } else {
        await createUser(result.data)
      }

      onSaved()
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(error.fields as FormErrors)
        setFormError(error.message)
      } else {
        setFormError('Ocorreu um erro inesperado.')
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal title={user ? 'Editar usuário' : 'Novo usuário'} onClose={onClose}>
      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            value={values.name}
            maxLength={120}
            onChange={(event) => setValue('name', event.target.value)}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            value={values.email}
            maxLength={180}
            onChange={(event) => setValue('email', event.target.value)}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="cpf">CPF</label>
            <input
              id="cpf"
              inputMode="numeric"
              placeholder="000.000.000-00"
              value={values.cpf}
              onChange={(event) => setValue('cpf', formatCpf(event.target.value))}
            />
            {errors.cpf && <span className="field-error">{errors.cpf}</span>}
          </div>

          <div className="field">
            <label htmlFor="phone">Telefone</label>
            <input
              id="phone"
              inputMode="numeric"
              placeholder="(00) 00000-0000"
              value={values.phone}
              onChange={(event) => setValue('phone', formatPhone(event.target.value))}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>
        </div>

        <div className="field">
          <label htmlFor="birthDate">Data de nascimento</label>
          <input
            id="birthDate"
            type="date"
            value={values.birthDate}
            onChange={(event) => setValue('birthDate', event.target.value)}
          />
          {errors.birthDate && <span className="field-error">{errors.birthDate}</span>}
        </div>

        {formError && <p className="form-error">{formError}</p>}

        <footer className="modal-footer">
          <button type="button" className="button ghost" onClick={onClose} disabled={saving}>
            Cancelar
          </button>
          <button type="submit" className="button" disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar'}
          </button>
        </footer>
      </form>
    </Modal>
  )
}
