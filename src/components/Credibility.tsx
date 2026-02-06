import { CheckCircle } from 'lucide-react';
import rafaelPointing from '../assets/rafael-pointing.png';

const Credibility = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 order-2 md:order-1">
                        <div className="relative">
                            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-200 shadow-xl max-w-md mx-auto">
                                <img
                                    src={rafaelPointing}
                                    alt="Rafael Targino"
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>
                            <div className="absolute -bottom-6 -right-6 bg-brand-green text-white p-6 rounded-xl shadow-lg hidden md:block">
                                <p className="text-4xl font-bold">30+</p>
                                <p className="text-sm font-medium">Anos de Experiência</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 order-1 md:order-2 space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">
                            Quem é <span className="text-brand-green">Rafael Targino</span>?
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Empresário, empreendedor e corretor de imóveis com 30 anos de atuação sólida no mercado.
                            Rafael não é apenas um teórico; ele vive o mercado imobiliário diariamente.
                        </p>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Pioneiro na aplicação de Inteligência Artificial no mercado imobiliário e criador da consultoria
                            <strong> Corretor 100 Limites</strong>, ele já orientou milhares de profissionais a alcançarem
                            resultados extraordinários.
                        </p>

                        <div className="space-y-4 pt-4">
                            {[
                                "30 anos de atuação no mercado imobiliário",
                                "Pioneiro em IA para corretores",
                                "Criador do método Corretor 100 Limites",
                                "Milhares de corretores impactados"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <CheckCircle className="w-6 h-6 text-brand-green flex-shrink-0" />
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Credibility;
