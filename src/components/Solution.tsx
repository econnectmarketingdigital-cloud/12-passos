import FadeIn from './FadeIn';
import rafaelTablet from '../assets/rafael-tablet.png';

const Solution = () => {
    return (
        <section className="py-10 md:py-16 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                    <div className="flex-1 text-center md:text-left">
                        <FadeIn>
                            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">
                                A Ponte Entre o <span className="text-brand-green">Desejo</span> e a <span className="text-brand-green">Realização</span>
                            </h2>
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                30 anos de experiência condensados em 12 passos práticos. Sem enrolação, direto ao ponto.
                            </p>
                            <div className="inline-block bg-brand-yellow px-4 py-2 rounded-lg border border-yellow-200">
                                <p className="text-brand-dark font-bold text-sm">
                                    De <span className="line-through text-gray-400">R$ 47,00</span> por apenas <span className="text-green-600 text-xl">R$ 27,00</span>
                                </p>
                            </div>
                        </FadeIn>
                    </div>
                    <div className="flex-1 flex justify-center md:justify-end">
                        <FadeIn direction="left">
                            <div className="relative w-full max-w-xs md:max-w-md aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                                <img
                                    src={rafaelTablet}
                                    alt="Rafael Targino com Tablet"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Solution;
