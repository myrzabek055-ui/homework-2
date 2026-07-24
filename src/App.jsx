import UserList from "./components/UserList";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1 className="app__title">
        Карточки пользователей
      </h1>

      <UserList />
    </main>
  );
}

export default App;