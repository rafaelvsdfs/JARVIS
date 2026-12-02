import { useNavigate } from 'react-router-dom';

export default function Home({ route, navigation }) {
    const navegar = useNavigate();

    return (
        <div>
            <button
                className="menuItem"
                onClick={() => navegar('tarefas')}
                >
                <p>Tarefas</p>
            </button>
        </div>
    );
}

// Esse componente é a interface (oque é mostrado) o main.jsx inicializa o React e renderiza o componente App e index.html da a estrutura ao elemento root
// Os imports chamam mais componentes desponibilizando para serem usados no return