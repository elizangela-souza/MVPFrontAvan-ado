import logo from './logo.png';
import './HeaderApp.module.css';

function HeaderApp() {
    return (
        <>
            <header>
                <div>
                    <img src={logo} alt="Banner com a logo escrita Cooperativa de reciclagem" />
                </div>
                <nav>
                    <ul>
                        <li><a>Início</a></li>
                        <li><a>Cooperados/as</a></li>
                        <li><a>Estoque</a></li>
                        <li><a>Triagem</a></li>
                    </ul>
                </nav>
            </header>
        </>
    )

}

export default HeaderApp;