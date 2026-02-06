
import { ShieldCheck } from 'lucide-react';

const Guarantee = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-4xl mx-auto bg-brand-cream border border-brand-green/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <div className="flex-shrink-0">
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-brand-green rounded-full flex items-center justify-center">
                            <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-white" />
                        </div>
                    </div>

                    <div className="text-center md:text-left">
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">
                            Garantia Incondicional de 7 Dias
                        </h2>
                        <p className="text-gray-600 text-lg mb-6">
                            Se você não sentir que este conteúdo vale cada centavo investido, devolvemos 100% do seu dinheiro.
                            Sem perguntas, sem burocracia. O risco é todo nosso.
                        </p>
                        <p className="font-bold text-brand-green">
                            Sua satisfação ou seu dinheiro de volta.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Guarantee;
