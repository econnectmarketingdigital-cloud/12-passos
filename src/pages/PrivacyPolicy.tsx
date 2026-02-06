import { useEffect } from 'react';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-brand-cream min-h-screen pt-20 pb-20 px-4 md:px-8 text-brand-dark">
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold mb-6 text-brand-green">Política de Privacidade</h1>

                <div className="prose max-w-none text-gray-700 space-y-4">
                    <p><strong>Última atualização: {new Date().toLocaleDateString('pt-BR')}</strong></p>

                    <p>A sua privacidade é importante para nós. É política do Rafael Targino respeitar a sua privacidade em relação a qualquer informação que possamos coletar no site Rafael Targino, e outros sites que possuímos e operamos.</p>

                    <h2 className="text-xl font-bold mt-4">1. Informações que coletamos</h2>
                    <p>Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.</p>

                    <h2 className="text-xl font-bold mt-4">2. Uso de informações</h2>
                    <p>Apenas retemos as informações coletadas pelo tempo necessário para fornecer o serviço solicitado. Quando armazenamos dados, protegemos dentro de meios comercialmente aceitáveis ​​para evitar perdas e roubos, bem como acesso, divulgação, cópia, uso ou modificação não autorizados.</p>

                    <h2 className="text-xl font-bold mt-4">3. Compartilhamento de dados</h2>
                    <p>Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.</p>

                    <h2 className="text-xl font-bold mt-4">4. Cookies</h2>
                    <p>O nosso site pode usar cookies para melhorar a experiência do usuário. Você é livre para recusar a nossa solicitação de informações pessoais, entendendo que talvez não possamos fornecer alguns dos serviços desejados.</p>

                    <h2 className="text-xl font-bold mt-4">5. Compromisso do Usuário</h2>
                    <p>O usuário se compromete a fazer uso adequado dos conteúdos e da informação que o Rafael Targino oferece no site e com caráter enunciativo, mas não limitativo:</p>
                    <ul className="list-disc pl-5">
                        <li>A) Não se envolver em atividades que sejam ilegais ou contrárias à boa fé a à ordem pública;</li>
                        <li>B) Não difundir propaganda ou conteúdo de natureza racista, xenofóbica, ou casas de apostas legais (ex.: Moosh), jogos de sorte e azar, qualquer tipo de pornografia ilegal, de apologia ao terrorismo ou contra os direitos humanos;</li>
                        <li>C) Não causar danos aos sistemas físicos (hardwares) e lógicos (softwares) do Rafael Targino, de seus fornecedores ou terceiros, para introduzir ou disseminar vírus informáticos ou quaisquer outros sistemas de hardware ou software que sejam capazes de causar danos anteriormente mencionados.</li>
                    </ul>

                    <h2 className="text-xl font-bold mt-4">6. Mais informações</h2>
                    <p>Esperemos que esteja esclarecido e, como mencionado anteriormente, se houver algo que você não tem certeza se precisa ou não, geralmente é mais seguro deixar os cookies ativados, caso interaja com um dos recursos que você usa em nosso site.</p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
