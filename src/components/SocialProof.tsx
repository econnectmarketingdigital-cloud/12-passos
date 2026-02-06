
import { Star } from 'lucide-react';

const SocialProof = () => {
    const testimonials = [
        {
            name: "Marcos Sheets Park S A",
            role: "Aluno do Método",
            content: "Quando me falaram do método, eu não acreditei que fosse possível. Porém, quando comecei a participar dos treinamentos, percebi que aqui tudo era diferente e que, realmente, para quem segue o método, o resultado vem. Antes do método, eu era CLT e ganhava um salário mínimo. Seguindo o método, no meu primeiro mês ganhei 2 mil reais, no segundo 5 mil, no terceiro 10 mil e no meu melhor mês 45 mil reais!"
        },
        {
            name: "João Silva",
            role: "Corretor Iniciante",
            content: "O conteúdo do Rafael abriu minha mente. Eu estava perdido, sem saber por onde começar. Hoje tenho clareza e já fechei minha primeira venda!"
        },
        {
            name: "Maria Santos",
            role: "Transição de Carreira",
            content: "Mudar de área é difícil, mas com o guia do Rafael me senti segura. A parte sobre regularização e nicho foi fundamental para mim."
        },
        {
            name: "Pedro Oliveira",
            role: "Estudante de TTI",
            content: "Melhor investimento que fiz. A faculdade ensina a teoria, mas o Rafael ensina a prática do dia a dia. Recomendo demais!"
        }
    ];

    return (
        <section className="py-16 md:py-24 bg-brand-cream">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-16">
                    O Que Dizem Sobre a Mentoria de <span className="text-brand-green">Rafael Targino</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                ))}
                            </div>
                            <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                            <div>
                                <p className="font-bold text-brand-dark">{testimonial.name}</p>
                                <p className="text-sm text-gray-500">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
