import { ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';
import rafaelPresenting from '../assets/rafael-presenting.png';

const FinalCTA = () => {
    return (
        <section className="py-16 md:py-24 bg-brand-dark text-white text-center">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
                    <div className="flex-1 text-center md:text-left order-2 md:order-1">
                        <FadeIn>
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">
                                Sua Nova Carreira Começa Hoje
                            </h2>
                            <p className="text-xl text-gray-300 mb-12">
                                Por apenas <span className="text-brand-green font-bold text-2xl">R$ 27,00</span>, você tem acesso a 30 anos de experiência condensados em um guia prático.
                            </p>

                            <div className="flex flex-col items-center md:items-start gap-6">
                                <a
                                    href="https://pay.hotmart.com/T103379720N"
                                    className="group bg-brand-green hover:bg-green-600 text-white font-bold py-5 px-10 rounded-lg text-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-3"
                                >
                                    GARANTIR MEU EBOOK AGORA
                                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                </a>

                                <p className="text-sm text-gray-400">
                                    Compra 100% segura • Acesso imediato • Garantia de 7 dias
                                </p>
                            </div>
                        </FadeIn>
                    </div>

                    <div className="flex-1 order-1 md:order-2 flex justify-center">
                        <FadeIn direction="left" delay={0.2}>
                            <div className="relative w-full max-w-md">
                                <img
                                    src={rafaelPresenting}
                                    alt="Rafael Targino"
                                    className="w-full h-auto object-contain drop-shadow-2xl"
                                />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
