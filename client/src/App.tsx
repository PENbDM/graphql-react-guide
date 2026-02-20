import './App.css'
import {useQuery,useMutation } from '@apollo/client/react'
import { gql } from "@apollo/client";
import {useState} from "react";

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
// At the top of your component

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

const CREATE_USER=gql`
mutation CreateUser($name:String!, $age:Int!, $isMarried:Boolean!){
  createUser(name:$name, age:$age, isMarried:$isMarried){
    name
    }
}`

function App() {
  const [newUser,setNewUser]=useState<User>({});
  const {
    data,
    loading,
    error
  } = useQuery<GetUsersData>(GET_USERS);

  const {
    data: getUserByIdData,
    loading: getUserByIdLoading,
  } = useQuery<SingleUserData>(GET_USER_BY_ID, { variables: { id: "3" } });

  const handleCreateUser=async ()=>{
    createUser({
      variables:{
        name:newUser.name,
        age:Number(newUser.age),
        isMarried:false}})
  }
  const [createUser] = useMutation(CREATE_USER)

  if(loading) return <p>Data loading...</p>

  if(error) return  <p>Error: {error.message}</p>


  return (
    <>
      <div>
        <input placeholder='Name...'
               onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}/>
        <input placeholder='Age...' type='number'
               onChange={(e) => setNewUser((prev) => prev ? { ...prev, age: Number(e.target.value) } : prev)}/>
        <button onClick={handleCreateUser}>Create User</button>
      </div>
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
