
import { Gift } from 'lucide-react';

const Bonus = () => {
    const bonuses = [
        {
            title: "Checklist do Corretor Iniciante",
            description: "Um guia rápido para você não esquecer de nada importante no seu dia a dia."
        },
        {
            title: "Template de Apresentação de Imóveis",
            description: "Modelos prontos para você apresentar imóveis com profissionalismo."
        },
        {
            title: "Guia de Regularização CRECI",
            description: "O passo a passo para você atuar dentro da lei sem dores de cabeça."
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-brand-dark text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Bônus Exclusivos para Você
                    </h2>
                    <p className="text-gray-300">
                        Além do ebook completo, você recebe gratuitamente:
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {bonuses.map((bonus, index) => (
                        <div key={index} className="bg-white/10 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:bg-white/20 transition-colors">
                            <div className="w-12 h-12 bg-brand-green rounded-lg flex items-center justify-center mb-6">
                                <Gift className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">{bonus.title}</h3>
                            <p className="text-gray-300">{bonus.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Bonus;
