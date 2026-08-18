import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { User, UserProps } from '@/domain/users/enterprise/entities/user'

export function makeUser(
  override: Partial<UserProps> = {},
  id?: UniqueEntityID,
) {
  return User.create(
    {
      name: 'Ana Beatriz Souza',
      email: 'ana.souza@exemplo.com',
      cpf: '52998224725',
      phone: '81988887777',
      birthDate: new Date('1998-04-12'),
      ...override,
    },
    id,
  )
}
