import { Check } from 'lucide-react';
import FadeIn from './FadeIn';
import rafaelCrossedArms from '../assets/rafael-crossed-arms.jpg';

const benefits = [
    "Domine a arte da negociação e feche mais vendas.",
    "Construa uma marca pessoal forte e reconhecida.",
    "Aprenda a captar imóveis exclusivos e de alto valor.",
    "Desenvolva uma mentalidade inabalável de sucesso.",
    "Crie uma rede de contatos que trabalha por você.",
    "Entenda a documentação imobiliária sem mistérios.",
    "Utilize o marketing digital para atrair clientes qualificados.",
    "Torne-se uma autoridade na sua região de atuação."
];

const Benefits = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                    <div className="flex-1">
                        <FadeIn direction="right">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[3/4] max-w-md mx-auto">
                                <img
                                    src={rafaelCrossedArms}
                                    alt="Rafael Targino - Sucesso no Mercado Imobiliário"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </FadeIn>
                    </div>

                    <div className="flex-1 space-y-8">
                        <FadeIn>
                            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">
                                Transforme Sua Carreira e Sua Vida
                            </h2>
                            <p className="text-gray-600 text-lg">
                                Não é apenas sobre vender imóveis. É sobre construir um legado, conquistar liberdade financeira e realizar seus sonhos.
                            </p>
                        </FadeIn>

                        <div className="grid grid-cols-1 gap-4">
                            {benefits.map((benefit, index) => (
                                <FadeIn key={index} delay={index * 0.05} direction="left">
                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 bg-green-100 p-1 rounded-full">
                                            <Check className="w-5 h-5 text-brand-green" />
                                        </div>
                                        <span className="text-gray-700 text-lg">{benefit}</span>
                                    </div>
                                </FadeIn>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Benefits;
