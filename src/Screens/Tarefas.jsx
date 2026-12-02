import { useNavigate } from 'react-router-dom';

export default function Tarefas({ route, navigation }) {
    const navegar = useNavigate();
    return (
        <div>
            <button
                className="menuItem"
                onClick={() => navegar('/')}
                >
                <p>home</p>
            </button>
        </div>
    );
}