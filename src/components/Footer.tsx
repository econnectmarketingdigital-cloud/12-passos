import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-black text-gray-400 py-12 border-t border-gray-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <h3 className="text-white font-bold text-xl mb-2">Rafael Targino</h3>
                        <p className="text-sm">Corretor 100 Limites</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-sm">
                        <Link to="/politica-de-privacidade" className="hover:text-brand-green transition-colors">Política de Privacidade</Link>
                        <Link to="/termos-de-uso" className="hover:text-brand-green transition-colors">Termos de Uso</Link>
                        <a href="https://wa.me/556196707337" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">WhatsApp</a>
                        <a href="https://www.instagram.com/rafaeltarginooficial?igsh=MW5pNTd4bHBxNTFsMg==" target="_blank" rel="noopener noreferrer" className="hover:text-brand-green transition-colors">Instagram</a>
                        <a href="mailto:rafaeltarginooficial@gmail.com" className="hover:text-brand-green transition-colors">Suporte</a>
                    </div>

                    <div className="text-center md:text-right text-sm">
                        <p>&copy; {new Date().getFullYear()} Rafael Targino.</p>
                        <p>Todos os direitos reservados.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
