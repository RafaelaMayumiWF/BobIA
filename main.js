// importando os bibliotecas necessárias
const { GoogleGenAI } = require("@google/genai");
const express = require("express");
const path = require("path");
const documentation = `
//Introdução 

O cultivo do tomate italiano (Solanum lycopersicum L.) representa um dos segmentos mais dinâmicos e, simultaneamente, desafiadores do agronegócio brasileiro. Projeções indicam que o mercado global de sementes de tomate deve atingir a marca de US$ 1,61 bilhão até 2031, impulsionado pela demanda por frutos de alta qualidade e resistência. No entanto, essa rentabilidade está intrinsecamente ligada ao controle rigoroso do microclima. Por ser uma cultura de origem tropical, o tomateiro exige faixas térmicas e de umidade extremamente restritas, qualquer desvio, como temperaturas abaixo de 10°C ou umidade relativa acima de 90%, pode resultar em perdas irreversíveis, desde o abortamento de flores até a proliferação fulminante de patógenos como a Phytophthora. 

Atualmente, a gestão de muitas estufas ainda carece de precisão digital, dependendo de coletas manuais e inspeções visuais que, muitas vezes, identificam o problema apenas quando o dano econômico já ocorreu. Estimativas da FAO e da Embrapa apontam que a falta de monitoramento inteligente pode levar ao descarte de até 60% da produção, gerando prejuízos que ultrapassam a escala de milhões de reais em grandes propriedades. Essa defasagem tecnológica evidencia a necessidade de soluções que integrem o campo ao ecossistema de dados. 

Nesse cenário, surge o Tomato Metric, um projeto integrador que aplica os fundamentos da Ciência da Computação e da Internet das Coisas (IoT) para transformar o manejo agrícola. O sistema consiste no desenvolvimento de uma infraestrutura de monitoramento em tempo real, utilizando sensores de temperatura e umidade (do ar e do solo) conectados a uma plataforma de gestão web. O objetivo central é converter variáveis ambientais brutas em insights estratégicos, permitindo que o produtor antecipe riscos biológicos e otimize o uso de recursos. Ao unir a precisão dos algoritmos à sensibilidade do cultivo protegido, o Tomato Metric busca não apenas mitigar perdas, mas garantir que o tomate italiano atinja seu máximo potencial produtivo e financeiro através da tecnologia. 

// . MANUAL DE INSTALAÇÃO DO HARDWARE (IoT)

1.1	Componentes e Infraestrutura Mínima

Para colocar a unidade de coleta em operação física na estufa, certifique-se de validar as seguintes premissas de infraestrutura:
•	Microcontrolador: Placa de processamento (compatível com desenvolvimento em C++ via Arduino IDE) com módulo Wi-Fi integrado.
•	Sensor de Clima (DHT-11): Sensor responsável pela leitura acoplada da temperatura do ar e umidade relativa.
•	Sensor de Solo (Tipo Capacitivo): Sensor com alta resistência à corrosão, encarregado de medir a umidade da terra.
•	Rede local: Conectividade estável de internet sem fio (Wi-Fi) ou sinal celular ativo no perímetro da estufa para a transmissão em nuvem.
•	Alimentação: Fornecimento contínuo de energia elétrica na estufa para alimentar os módulos sensores.

1.2 Regras Críticas de Posicionamento Físico

O posicionamento correto é vital para impedir que fatores externos distorçam a inteligência de dados:
1.	Sensor DHT-11 (Ar): Deve ser instalado rigorosamente na altura do dossel da planta (região onde se concentra a massa de folhas e frutos). Atenção: Proibido instalar diretamente sob a luz solar direta ou nas proximidades de fontes de vento (portas e exaustores), evitando zonas de anomalia térmica.
2.	Sensor Capacitivo (Solo): Insira o sensor no solo perto das raízes da planta. Regra de Conflito com Irrigação: A irrigação por gotejamento nunca deve molhar diretamente os componentes eletrônicos expostos do sensor de solo para não gerar dados falsos de saturação hídrica.

Limitação Importante: O sistema realiza estritamente o monitoramento analítico do microclima. O projeto não inclui automação de atuadores (acionamento automático de exaustores ou válvulas de irrigação), análise química de nutrientes, soluções de combate direto a pragas/vetores ou logística pós-colheita.

2. MANUAL DE NAVEGAÇÃO DA PLATAFORMA WEB

2.1 Rotina de Transmissão de Dados

O sistema web do Tomato Metric opera sob uma diretriz rígida de tempo: a placa IoT realiza a leitura e envia o pacote de informações de 10 em 10 minutos de forma fixa, alimentando a base de dados em nuvem. A sua dashboard web atualizará os indicadores na tela respeitando essa mesma janela temporal.

2.2 Principais Seções da Interface

Ao acessar o site com as suas credenciais, a navegação é dividida em três frentes:
•	Painel Central em Tempo Real: Exibe os últimos índices reportados pelo sensor DHT-11 e pelo sensor capacitivo.
•	Módulo de Diagnóstico e Histórico: Gráficos estruturados de linhas temporais que permitem acompanhar se o ambiente está se mantendo equilibrado ou sofrendo oscilações extremas.
•	Painel de Alertas de Anomalias: Área visual que chama a atenção do produtor imediatamente caso alguma variável saia das margens de segurança biológica do tomate italiano.

3. OPERAÇÃO E INTERPRETAÇÃO DA DASHBOARD

3.1 Objetivo Agro-Econômico do Painel
A leitura diária dos gráficos elimina a lentidão das inspeções manuais (com termômetros e tensiômetros), que historicamente causam o descarte de até 60% da produção antes de chegar ao varejo. Com os dados do Tomato Metric, o produtor responde rápido às ameaças, visando uma expansão de até 30% na produtividade se comparado ao cultivo em campo aberto.
3.2 Tabela de Parâmetros de Alerta (Dicionário da Dashboard)
A dashboard interpretará os dados de 10 em 10 minutos usando os seguintes parâmetros críticos de cultivo do tomate italiano coletados pelo grupo:


Variável Monitorada	Faixa Ideal de Operação	Zona Crítica / Alerta de Perigo	Impacto Direto na Planta e no Fruto
Temperatura do Ar	20°C a 25°C (Diurno: 27 \ 4°C / Noturno: 18 \ 2°C)	Abaixo de 10°C	Temperaturas baixas afetam severamente processos vitais como a germinação e emergência da cultura tropical.
Umidade Relativa do Ar	Abaixo de 70%	Acima de 90%	Em níveis acima de 90%, ocorre a condensação nas folhas (Ponto de Orvalho), gatilho para a germinação de esporos do fungo Phytophthora (Requeima), além de impedir o transporte de cálcio para o fruto.
Umidade do Solo	20% a 60%	Fora da margem de turgidez	Evita o estresse hídrico severo que causa rompimento de tecidos internos, má formação do fruto e desequilíbrios na absorção de nutrientes.

3.3 Recursos Interativos e Apoio à Decisão
•	Alertas Visuais: Caso o sistema detecte uma temperatura menor que 10°C ou umidade do ar batendo 92%, a tela principal emitirá um aviso de anomalia destacando qual estufa está em risco térmico ou fúngico.
•	Exportação Analítica: Utilize o menu de opções dos gráficos para extrair o histórico de dados microclimáticos em formato CSV. Esse arquivo servirá como relatório técnico para apresentar ao seu consultor agronômico, otimizando as tomadas de decisões e o manejo operacional da fazenda.

`


// carregando as variáveis de ambiente do projeto do arquivo .env
require("dotenv").config();

// configurando o servidor express
const app = express();
const PORTA_SERVIDOR = process.env.PORTA;

// configurando o gemini (IA)
const chatIA = new GoogleGenAI({ apiKey: process.env.MINHA_CHAVE });

// configurando o servidor para receber requisições JSON
app.use(express.json());

// configurando o servidor para servir arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// configurando CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
    next();
});

// inicializando o servidor
app.listen(PORTA_SERVIDOR, () => {
    console.info(
        `
        ######                ###    #    
        #     #  ####  #####   #    # #   
        #     # #    # #    #  #   #   #  
        ######  #    # #####   #  #     # 
        #     # #    # #    #  #  ####### 
        #     # #    # #    #  #  #     # 
        ######   ####  #####  ### #     # 
        `
    );
    console.info(`A API BobIA iniciada, acesse http://localhost:${PORTA_SERVIDOR}`);
});

// rota para receber perguntas e gerar respostas
app.post("/perguntar", async (req, res) => {
    const pergunta = req.body.pergunta;

    try {
        const resultado = await gerarResposta(pergunta);
        res.json({ resultado });
    } catch (error) {
        res.status(500).json({ error: 'Erro interno do servidor' });
    }

});

// função para gerar respostas usando o gemini
async function gerarResposta(mensagem) {

    try {
        // gerando conteúdo com base na pergunta
        const modeloIA = chatIA.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Em um paragráfo ou em tópicos, responda de forma técnica e direta a: ${mensagem}, utilizando como base a ${documentation}`

        });
        const resposta = (await modeloIA).text;
        const tokens = (await modeloIA).usageMetadata;

        console.log(resposta);
        console.log("Uso de Tokens:", tokens);

        return resposta;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
