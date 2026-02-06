import { useEffect } from 'react';

const TermsOfUse = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-brand-cream min-h-screen pt-20 pb-20 px-4 md:px-8 text-brand-dark">
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
                <h1 className="text-3xl font-bold mb-6 text-brand-green">Termos de Uso</h1>

                <div className="prose max-w-none text-gray-700 space-y-4">
                    <p><strong>Última atualização: {new Date().toLocaleDateString('pt-BR')}</strong></p>

                    <h2 className="text-xl font-bold mt-4">1. Termos</h2>
                    <p>Ao acessar ao site Rafael Targino, concorda em cumprir estes termos de serviço, todas as leis e regulamentos aplicáveis ​​e concorda que é responsável pelo cumprimento de todas as leis locais aplicáveis. Se você não concordar com algum desses termos, está proibido de usar ou acessar este site. Os materiais contidos neste site são protegidos pelas leis de direitos autorais e marcas comerciais aplicáveis.</p>

                    <h2 className="text-xl font-bold mt-4">2. Uso de Licença</h2>
                    <p>É concedida permissão para baixar temporariamente uma cópia dos materiais (informações ou software) no site Rafael Targino , apenas para visualização transitória pessoal e não comercial. Esta é a concessão de uma licença, não uma transferência de título e, sob esta licença, você não pode:</p>
                    <ul className="list-disc pl-5">
                        <li>modificar ou copiar os materiais;</li>
                        <li>usar os materiais para qualquer finalidade comercial ou para exibição pública (comercial ou não comercial);</li>
                        <li>tentar descompilar ou fazer engenharia reversa de qualquer software contido no site Rafael Targino;</li>
                        <li>remover quaisquer direitos autorais ou outras notações de propriedade dos materiais; ou</li>
                        <li>transferir os materiais para outra pessoa ou 'espelhe' os materiais em qualquer outro servidor.</li>
                    </ul>
                    <p>Esta licença será automaticamente rescindida se você violar alguma dessas restrições e poderá ser rescindida por Rafael Targino a qualquer momento. Ao encerrar a visualização desses materiais ou após o término desta licença, você deve apagar todos os materiais baixados em sua posse, seja em formato eletrônico ou impresso.</p>

                    <h2 className="text-xl font-bold mt-4">3. Isenção de responsabilidade</h2>
                    <p>Os materiais no site da Rafael Targino são fornecidos 'como estão'. Rafael Targino não oferece garantias, expressas ou implícitas, e, por este meio, isenta e nega todas as outras garantias, incluindo, sem limitação, garantias implícitas ou condições de comercialização, adequação a um fim específico ou não violação de propriedade intelectual ou outra violação de direitos.</p>
                    <p>Além disso, o Rafael Targino não garante ou faz qualquer representação relativa à precisão, aos resultados prováveis ​​ou à confiabilidade do uso dos materiais em seu site ou de outra forma relacionado a esses materiais ou em sites vinculados a este site.</p>

                    <h2 className="text-xl font-bold mt-4">4. Limitações</h2>
                    <p>Em nenhum caso o Rafael Targino ou seus fornecedores serão responsáveis ​​por quaisquer danos (incluindo, sem limitação, danos por perda de dados ou lucro ou devido a interrupção dos negócios) decorrentes do uso ou da incapacidade de usar os materiais em Rafael Targino, mesmo que Rafael Targino ou um representante autorizado da Rafael Targino tenha sido notificado oralmente ou por escrito da possibilidade de tais danos.</p>

                    <h2 className="text-xl font-bold mt-4">5. Precisão dos materiais</h2>
                    <p>Os materiais exibidos no site da Rafael Targino podem incluir erros técnicos, tipográficos ou fotográficos. Rafael Targino não garante que qualquer material em seu site seja preciso, completo ou atual. Rafael Targino pode fazer alterações nos materiais contidos em seu site a qualquer momento, sem aviso prévio. No entanto, Rafael Targino não se compromete a atualizar os materiais.</p>

                    <h2 className="text-xl font-bold mt-4">6. Links</h2>
                    <p>O Rafael Targino não analisou todos os sites vinculados ao seu site e não é responsável pelo conteúdo de nenhum site vinculado. A inclusão de qualquer link não implica endosso por Rafael Targino do site. O uso de qualquer site vinculado é por conta e risco do usuário.</p>

                    <h2 className="text-xl font-bold mt-4">Modificações</h2>
                    <p>O Rafael Targino pode revisar estes termos de serviço do site a qualquer momento, sem aviso prévio. Ao usar este site, você concorda em ficar vinculado à versão atual desses termos de serviço.</p>

                    <h2 className="text-xl font-bold mt-4">Lei aplicável</h2>
                    <p>Estes termos e condições são regidos e interpretados de acordo com as leis do Rafael Targino e você se submete irrevogavelmente à jurisdição exclusiva dos tribunais naquele estado ou localidade.</p>
                </div>
            </div>
        </div>
    );
};

export default TermsOfUse;
