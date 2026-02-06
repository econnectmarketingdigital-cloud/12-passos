import { BookOpen, Target, Users, TrendingUp, Shield, Award, Briefcase, DollarSign, Key, Home, Star, CheckCircle } from 'lucide-react';
import FadeIn from './FadeIn';

const steps = [
    { icon: Target, title: "Mentalidade de Sucesso", description: "Prepare sua mente para os desafios e vitórias do mercado." },
    { icon: BookOpen, title: "Fundamentos do Mercado", description: "Entenda como o setor realmente funciona, sem achismos." },
    { icon: Briefcase, title: "Regularização Profissional", description: "O passo a passo para tirar o CRECI e atuar legalmente." },
    { icon: Users, title: "Networking Poderoso", description: "Como construir uma rede de contatos que gera negócios." },
    { icon: Home, title: "Captação de Imóveis", description: "Técnicas para encontrar os melhores imóveis para sua carteira." },
    { icon: DollarSign, title: "Precificação Assertiva", description: "Aprenda a avaliar imóveis com precisão e segurança." },
    { icon: Key, title: "O Segredo da Venda", description: "Estratégias de negociação e fechamento infalíveis." },
    { icon: Shield, title: "Segurança Jurídica", description: "Proteja você e seu cliente em todas as transações." },
    { icon: TrendingUp, title: "Marketing Imobiliário", description: "Como divulgar e atrair clientes qualificados." },
    { icon: Star, title: "Atendimento de Excelência", description: "Fidelize clientes e gere indicações constantes." },
    { icon: Award, title: "Construção de Autoridade", description: "Torne-se uma referência na sua região." },
    { icon: CheckCircle, title: "Plano de Ação", description: "Seu roteiro prático para os primeiros 30 dias." },
];

const Steps = () => {
    return (
        <section className="py-16 md:py-24 bg-brand-yellow">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <FadeIn>
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-4">
                            O Que Você Vai Aprender?
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Um roteiro completo, do zero ao primeiro milhão em vendas.
                        </p>
                    </FadeIn>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {steps.map((step, index) => (
                        <FadeIn key={index} delay={index * 0.05} className="h-full">
                            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 h-full border border-gray-100 group">
                                <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-green/20 transition-colors">
                                    <step.icon className="w-6 h-6 text-brand-green" />
                                </div>
                                <h3 className="text-xl font-bold text-brand-dark mb-3">{index + 1}. {step.title}</h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Steps;
