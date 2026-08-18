import { useCallback, useEffect, useState } from 'react'

import { ConfirmDialog } from './components/ConfirmDialog'
import { UserForm } from './components/UserForm'
import { UsersTable } from './components/UsersTable'
import { ApiError } from './services/api'
import { User, deleteUser, listUsers } from './services/users'

const PER_PAGE = 10

export function App() {
  const [users, setUsers] = useState<User[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [listError, setListError] = useState<string | null>(null)

  const [formOpen, setFormOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const [userToDelete, setUserToDelete] = useState<User | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  const loadUsers = useCallback(async () => {
    setLoading(true)
    setListError(null)

    try {
      const data = await listUsers(page, PER_PAGE, query)

      setUsers(data.users)
      setTotal(data.total)
    } catch (error) {
      setUsers([])
      setTotal(0)
      setListError(error instanceof ApiError ? error.message : 'Erro ao carregar os usuários.')
    } finally {
      setLoading(false)
    }
  }, [page, query])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE))

  function handleSearch(event: React.FormEvent) {
    event.preventDefault()
    setPage(1)
    setQuery(search.trim())
  }

  function openCreateForm() {
    setEditingUser(null)
    setFormOpen(true)
  }

  function openEditForm(user: User) {
    setEditingUser(user)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingUser(null)
  }

  function handleSaved() {
    closeForm()

    if (!editingUser && page !== 1) {
      setPage(1)
      return
    }

    loadUsers()
  }

  async function handleDelete() {
    if (!userToDelete) {
      return
    }

    setDeleting(true)
    setDeleteError(null)

    try {
      await deleteUser(userToDelete.id)

      setUserToDelete(null)

      if (users.length === 1 && page > 1) {
        setPage(page - 1)
      } else {
        loadUsers()
      }
    } catch (error) {
      setDeleteError(error instanceof ApiError ? error.message : 'Erro ao excluir o usuário.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Cadastro de Usuários</h1>
          <p>{total} usuário(s) cadastrado(s)</p>
        </div>
        <button type="button" className="button" onClick={openCreateForm}>
          Novo usuário
        </button>
      </header>

      <form className="search" onSubmit={handleSearch}>
        <input
          type="search"
          placeholder="Buscar por nome, e-mail ou CPF"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button type="submit" className="button ghost">
          Buscar
        </button>
      </form>

      {loading && <p className="feedback">Carregando...</p>}

      {!loading && listError && <p className="feedback error">{listError}</p>}

      {!loading && !listError && users.length === 0 && (
        <p className="feedback">Nenhum usuário encontrado.</p>
      )}

      {!loading && !listError && users.length > 0 && (
        <UsersTable users={users} onEdit={openEditForm} onDelete={setUserToDelete} />
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            type="button"
            className="button ghost small"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Anterior
          </button>
          <span>
            Página {page} de {totalPages}
          </span>
          <button
            type="button"
            className="button ghost small"
            onClick={() => setPage(page + 1)}
            disabled={page >= totalPages}
          >
            Próxima
          </button>
        </div>
      )}

      {formOpen && <UserForm user={editingUser} onClose={closeForm} onSaved={handleSaved} />}

      {userToDelete && (
        <ConfirmDialog
          title="Excluir usuário"
          message={`Tem certeza que deseja excluir ${userToDelete.name}? Esta ação não pode ser desfeita.`}
          loading={deleting}
          error={deleteError}
          onCancel={() => {
            setUserToDelete(null)
            setDeleteError(null)
          }}
          onConfirm={handleDelete}
        />
      )}
    </div>
  )
}
