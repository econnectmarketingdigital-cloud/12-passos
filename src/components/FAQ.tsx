import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
    const faqs = [
        {
            question: "Para quem é este ebook?",
            answer: "Para pessoas que desejam iniciar uma carreira no mercado imobiliário, estudantes de TTI, ou corretores iniciantes que buscam um guia prático e estruturado."
        },
        {
            question: "Preciso ter CRECI para começar?",
            answer: "O ebook orienta sobre o processo de regularização e obtenção do CRECI, que é fundamental para a atuação legal. Você pode começar a estudar e se preparar enquanto tira o registro."
        },
        {
            question: "Quanto tempo leva para ler?",
            answer: "O ebook foi desenhado para ser objetivo. Você pode ler em poucas horas, mas a aplicação dos 12 passos é uma jornada contínua de aprendizado e prática."
        },
        {
            question: "Funciona para qualquer região do Brasil?",
            answer: "Sim! Os princípios, técnicas e estratégias ensinados são universais e aplicáveis em qualquer mercado imobiliário do Brasil."
        },
        {
            question: "Como recebo o ebook?",
            answer: "Logo após a confirmação do pagamento, você receberá um email com o link para download imediato do material em PDF."
        },
        {
            question: "Posso pagar parcelado?",
            answer: "Sim, oferecemos opções de parcelamento no cartão de crédito, além de pagamento via PIX e boleto."
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-16 md:py-24 bg-brand-cream">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center text-brand-dark mb-12">
                    Perguntas Frequentes
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                            <button
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span className="font-bold text-lg text-brand-dark">{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-5 h-5 text-brand-green" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                )}
                            </button>

                            {openIndex === index && (
                                <div className="px-6 pb-6 text-gray-600 animate-fadeIn">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
