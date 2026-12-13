import { ThemeProvider } from 'styled-components'
import theme from './theme'
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import './styles/global.css'
import './styles/animations.css'
import './styles/home.css'

const Home = lazy(() => import('./pages/Home'));
const Produtos = lazy(() => import('./pages/Products'));
const Carrinho = lazy(() => import('./pages/Cart'));

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
				<Suspense fallback={<p>Carregando tela...</p>}>	
					<main>
						<div className='grid-bg'></div>
						<Navbar />
						<Routes>
							<Route path="/" element={<Home />} />
							<Route path="/produtos" element={<Produtos />} />
							<Route path="/carrinho" element={<Carrinho />} />
						</Routes>
					</main>
				</Suspense>
			</BrowserRouter>
    </ThemeProvider>
  )
}

export default App