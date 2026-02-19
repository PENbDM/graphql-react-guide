import './App.css'
import {useQuery} from '@apollo/client/react'
import { gql } from "@apollo/client";

interface User {
  id: string;
  age: number;
  name: string;
  isMarried: boolean;
}
interface GetUsersData {
  getUsers: User[];
}
interface SingleUserData {
  getUserById: User;
}
const GET_USERS=gql`
query GetUsers{
  getUsers{
    id
    age
    name
    isMarried
  }
}`;

const GET_USER_BY_ID=gql`
query getUserById($id:ID!){
  getUserById(id:$id){
    id
    age
    name
    isMarried
    }
}`

function App() {

  const {
    data,
    loading,
    error
  } = useQuery<GetUsersData>(GET_USERS);

  const {
    data: getUserByIdData,
    loading: getUserByIdLoading,
    error: getUserByIdError
  } = useQuery<SingleUserData>(GET_USER_BY_ID, { variables: { id: "3" } });

  if(loading) return <p>Data loading...</p>

  if(error) return  <p>Error: {error.message}</p>

  return (
    <>
      <div>
        {getUserByIdLoading ? (
            <p>Loading...</p>
            ):(
          <>
            <h1>Chosen User:</h1>
            <p>{getUserByIdData.getUserById.name}</p>
          </>
        )}
      </div>
      <h1>Users</h1>
      <div>{data?.getUsers.map((user)=>(
          <div>
            <p>Name: {user.name}</p>
            <p>Age: {user.age}</p>
            <p>Is this user married: {user.isMarried? 'YES' : 'NO'}</p>

          </div>
      ))}
      </div>
    </>
  )
}

export default App
