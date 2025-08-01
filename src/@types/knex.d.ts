// eslint-disable-next-line
import { Knex } from 'knex'

// - Deixar o Knex mais esperto para identificar quais colunas existem em cada tabela:
//   - Necessário criar um arquivo com a extensão .d.ts (<nome_arquivo>d.ts), geralmente chamado de em src/@types
//     - Nele somenete existe código de tipagem, portanto somente configuração em typescript
//     - Quando queremos sobreescrever um tipo que já existe, precisamos:
//       - Importar a biblioteca que contém o tipo que queremos sobreescrever
//       - Utilizar:
//         - declare module 'nome_da_biblioteca' {
//             export interface NomeDaInterface {
//               nome_objeto: {
//                 nome_do_atributo: tipo_do_atributo
//               }
//             }
//           }

declare module 'knex/types/tables' {
  export interface Tables {
    transactions: {
      id: string
      title: string
      amount: number
      created_at: string
      session_id?: string
    }
  }
}
