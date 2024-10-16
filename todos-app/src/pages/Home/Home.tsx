import TodoForm from '../../components/TodoForm'
import TodoList from '../../components/TodoList/TodoList'

function Home() {
    return (
        <>
            <h1>Home</h1>
           <TodoForm/> 
            <TodoList/>
        </>
    )
}

export default Home