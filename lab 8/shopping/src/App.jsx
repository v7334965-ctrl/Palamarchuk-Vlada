import Shopping from './Shopping';
import './App.css';

export default function App() {
    return (
        <>
            <header className="header">
                <div className="header-inner">
                    <div className="logo">
                        everyday<span>.</span>
                    </div>
                </div>
            </header>

            <main className="container">
                <Shopping />
            </main>

            <footer>
                
    everyday. - спокойные покупки

            </footer>
        </>
    );
}
