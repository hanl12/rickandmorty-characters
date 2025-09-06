import { gql } from '@apollo/client'

export const GET_CHARACTERS = gql`
  query GetCharacters($page: Int, $name: String, $species: String) {
    characters(page: $page, filter: { name: $name, species: $species }) {
      info {
        count
      }
      results {
        id
        name
        status
        species
        image
      }
    }
  }
`

export const GET_CHARACTER = gql`
  query GetCharacter($id: ID!) {
    character(id: $id) {
      id
      name
      status
      species
      image
    }
  }
`
