import { createBrowserRouter, RouterProvider, } from 'react-router-dom';
import { routes } from './routes';
import { useAppSelector } from './hooks';

function App() {
  const isLoggedIn = useAppSelector(state => state.session.isLoggedIn)
  const content = createBrowserRouter(routes(isLoggedIn));
  return (
    <>
      <RouterProvider router={content} />
    </>
  );
}

export default App;
