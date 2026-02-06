import { AlertCircle } from 'lucide-react';
import FadeIn from './FadeIn';

const Problem = () => {
    return (
        <section className="py-10 md:py-16 bg-brand-cream">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <FadeIn>
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark">
                            Você Sente Que Está <span className="text-red-500">Perdendo Tempo e Dinheiro?</span>
                        </h2>
                    </FadeIn>

                    <div className="grid gap-4 text-left">
                        {[
                            "Tenta vender mas não tem segurança na negociação?",
                            "Não sabe como captar clientes qualificados?",
                            "Sente que falta um método claro para seguir?",
                            "Tem medo de cometer erros na documentação?"
                        ].map((item, index) => (
                            <FadeIn key={index} delay={index * 0.1}>
                                <div className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                                    <span className="text-gray-700 font-medium text-sm md:text-base">{item}</span>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Problem;
