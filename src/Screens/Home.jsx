import { useNavigate } from 'react-router-dom';

//stylizaçao do css
import '../Assets/Styles/Home.css';

//imagens dos icones
import iconTarefas from '../Assets/images/icon-tarefas.png';
import iconNoticias from '../Assets/images/icon-noticias.png';
import iconAgenda from '../Assets/images/icon-agenda.png';
import iconCompras from '../Assets/images/icon-compras.png';
import Audio from '../Assets/images/Audio.png';
import Editar from '../Assets/images/Editar.png';

export default function Home({ route, navigation }) {
    const navegar = useNavigate();

    return (
        <div className="homePage">
            <div className="menuContainer">
                <button
                    className="menuItem"
                    onClick={() => navegar('tarefas')}
                >
                    <span className="menuIcon">
                         <img src={iconTarefas} alt="" />
                    </span>
                    <p>Tarefas diárias</p>
                </button>

                <button
                    className="menuItem"
                    onClick={() => navegar('')} 
                >
                    <span className="menuIcon">
                        <img src={iconNoticias} alt="" />
                    </span>
                    <p>Notícias locais / globais</p>
                </button>

                <button
                    className="menuItem"
                    onClick={() => navegar('')}
                >
                    <span className="menuIcon">
                        <img src={iconAgenda} alt="" />
                    </span>
                    <p>Agenda do mês</p>
                </button>

                <button
                    className="menuItem"
                    onClick={() => navegar('')}
                >
                    <span className="menuIcon">
                        <img src={iconCompras} alt="" />
                    </span>
                    <p>Lista de compras</p>
                </button>

                <button
                    className="menuItem"
                    onClick={() => navegar('')}
                >
                    <span className="menuIcon"></span>
                    <p>...</p>
                </button>

                <button
                    className="menuItem"
                    onClick={() => navegar('')}
                >
                    <span className="menuIcon"></span>
                    <p>...</p>
                </button>
            </div>

             <div className="menuActions">
                <button className="personalizarBtn" onClick={() => navegar('')}>
                    <span className="actionIcon">
                        <img src={Editar} alt="" />
                    </span>
                    <p>Personalizar</p>
                </button>

                <button className="micBtn" onClick={() => navegar('')}>
                    <span className="actionIcon">
                        <img src={Audio} alt="" />
                    </span>
                </button>
            </div>
        </div>
    );
}

// Esse componente é a interface (oque é mostrado) o main.jsx inicializa o React e renderiza o componente App e index.html da a estrutura ao elemento root
// Os imports chamam mais componentes desponibilizando para serem usados no return