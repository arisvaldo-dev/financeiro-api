/**
 * 

model Account {
  id           String        @id @default(uuid())
  name         String        // Ex: "Carteira", "Banco XP"
  type         AccountType   @default(CHECKING)
  balance      Decimal       @default(0) @db.Decimal(12, 2)
  userId       String
  user         User          @relation(fields: [userId], references: [id])
  transactions Transaction[]
  createdAt    DateTime      @default(now())
}
 */
export class CreateAccountDto {
  name!: string;
  type?: 'CHECKING' | 'SAVINGS' | 'INVESTMENT' | 'CASH';
  balance?: number;
  userId!: string;
}
