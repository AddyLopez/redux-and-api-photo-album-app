import UsersList from "./components/UsersList";

function App() {
  return (
    <main className="container mx-auto p-4">
      <h1 className="font-bold text-2xl text-center mt-9 mb-9">
        Redux Toolkit Query Photo Album App
      </h1>
      <UsersList />
      <footer className="text-center text-xs underline text-blue-700 mt-8 mb-8">
        <a
          href="https://github.com/AddyLopez/redux-and-api-photo-album-app"
          title="To GitHub repository"
          target="_blank"
          rel="noreferrer"
        >
          Coded by Addy López
        </a>
      </footer>
    </main>
  );
}

export default App;
