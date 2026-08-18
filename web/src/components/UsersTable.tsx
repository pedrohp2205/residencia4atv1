import { User } from '../services/users'
import { formatCpf, formatDate, formatPhone } from '../utils/format'

interface UsersTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}

export function UsersTable({ users, onEdit, onDelete }: UsersTableProps) {
  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>CPF</th>
            <th>Telefone</th>
            <th>Nascimento</th>
            <th>Cadastro</th>
            <th aria-label="Ações" />
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td data-label="Nome">{user.name}</td>
              <td data-label="E-mail">{user.email}</td>
              <td data-label="CPF">{formatCpf(user.cpf)}</td>
              <td data-label="Telefone">{formatPhone(user.phone)}</td>
              <td data-label="Nascimento">{formatDate(user.birthDate)}</td>
              <td data-label="Cadastro">
                {new Date(user.createdAt).toLocaleDateString('pt-BR')}
              </td>
              <td className="actions">
                <button type="button" className="button small ghost" onClick={() => onEdit(user)}>
                  Editar
                </button>
                <button
                  type="button"
                  className="button small danger"
                  onClick={() => onDelete(user)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
