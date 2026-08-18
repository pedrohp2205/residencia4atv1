import axios from 'axios'

export class ApiError extends Error {
  fields: Record<string, string>

  constructor(message: string, fields: Record<string, string> = {}) {
    super(message)
    this.fields = fields
  }
}

interface ApiErrorResponse {
  message?: string
  errors?: { field: string; message: string }[]
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3333',
})

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      return Promise.reject(new ApiError('Ocorreu um erro inesperado.'))
    }

    if (!error.response) {
      return Promise.reject(
        new ApiError('Não foi possível conectar à API. Verifique se ela está em execução.'),
      )
    }

    const data = error.response.data as ApiErrorResponse
    const fields: Record<string, string> = {}

    for (const issue of data?.errors ?? []) {
      if (!fields[issue.field]) {
        fields[issue.field] = issue.message
      }
    }

    return Promise.reject(new ApiError(data?.message ?? 'Ocorreu um erro inesperado.', fields))
  },
)
