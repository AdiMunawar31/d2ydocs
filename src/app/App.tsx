import { RouterProvider } from 'react-router-dom';
import { StoreProvider } from './providers/store.provider';
import { ThemeProvider } from './providers/theme.provider';
import { DocsProvider } from './providers/docs.provider';
import { router } from './router';

export function App() {
  return (
    <StoreProvider>
      <ThemeProvider>
        <DocsProvider>
          <RouterProvider router={router} />
        </DocsProvider>
      </ThemeProvider>
    </StoreProvider>
  );
}
