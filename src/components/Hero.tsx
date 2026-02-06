import { ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';
import ebookCover from '../assets/ebook-cover.png';

const Hero = () => {
    return (
        <section className="relative bg-brand-cream overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
                    <div className="flex-1 text-center md:text-left space-y-8">
                        <FadeIn delay={0.1}>
                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-brand-dark leading-tight">
                                <span className="text-brand-green">12 Passos Práticos</span> para Iniciar no Mercado Imobiliário
                            </h1>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <p className="text-lg text-gray-600 max-w-xl mx-auto md:mx-0 leading-relaxed">
                                O guia definitivo de Rafael Targino (30 anos de mercado) para você começar do zero com segurança.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.3}>
                            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                                <a
                                    href="https://pay.hotmart.com/T103379720N"
                                    className="group bg-brand-green hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center gap-2 w-full md:w-auto justify-center"
                                >
                                    QUERO COMEÇAR POR R$ 27
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </FadeIn>
                        <FadeIn delay={0.4}>
                            <p className="text-sm text-gray-500 flex items-center justify-center md:justify-start gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                Oferta por tempo limitado
                            </p>
                        </FadeIn>
                    </div>

                    <div className="flex-1 relative w-full max-w-md md:max-w-full">
                        <FadeIn delay={0.5} direction="left">
                            <div className="relative z-10 bg-white p-4 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                                {/* Ebook Mockup */}
                                <div className="aspect-[3/4] rounded-lg flex items-center justify-center overflow-hidden shadow-2xl">
                                    <img
                                        src={ebookCover}
                                        alt="Ebook 12 Passos para Entrar no Mercado Imobiliário"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </FadeIn>
                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-green/10 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-dark/5 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
