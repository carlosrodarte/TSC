/*
  ARTIGOS DO TSC
  Para publicar um novo artigo, copie um bloco { ... } e cole no INÍCIO da lista.
  Campos:
    id      identificador da URL (letras minúsculas, números e hífens)
    tk      ticker exibido
    nome    nome da empresa ou tema
    data    AAAA-MM-DD (ou AAAA-MM quando o dia não importa)
    setor   setor para o filtro do arquivo
    pilar   Expertise técnica | Posição dominante | Fronteira da inovação | Renda e dividendos
    titulo  título do artigo
    resumo  tese em uma frase (aparece na capa e no arquivo)
    conf    nível de confiança (opcional)
    horiz   horizonte (opcional)
    corpo   lista de blocos: ["h","subtítulo"], ["p","parágrafo"], ["ul",["item","item"]],
            ["t",["coluna","coluna"],[["linha","linha"],...]]
            ["sankey",{titulo,periodo,fonte,destaques:[[rótulo,valor,var%]],nos:[{id,rotulo,valor,var,tipo:"in|pos|neg",col}],fluxos:[[de,para,valor]]}]
            (gráfico de como a empresa ganha dinheiro; valores em US$ milhões)
*/
window.ARTIGOS = [
{
id:"crowdstrike-2026-12", tk:"CRWD", nome:"CrowdStrike", data:"2026-12", setor:"Cibersegurança", pilar:"Posição dominante",
titulo:"CrowdStrike: a plataforma que virou padrão em cibersegurança agora quer proteger também os agentes de IA",
resumo:"O melhor trimestre da história, crescimento de ARR acelerando há cinco trimestres e a compra da Zscaler colocam a CrowdStrike no caminho de se tornar a plataforma central de segurança das empresas.",
conf:"Moderada a alta", horiz:"24 a 36 meses",
corpo:[
["h","Quem é a CrowdStrike"],
["p","A CrowdStrike é uma das líderes globais em cibersegurança. Sua plataforma Falcon, nativa em nuvem, protege dispositivos, servidores, cargas em nuvem e identidades a partir de um único agente e de uma base de dados centralizada. O modelo é de assinatura, com receita recorrente e alta previsibilidade."],
["p","Nos últimos anos, a empresa ampliou o portfólio para segurança em nuvem, gestão de identidades, SIEM de nova geração e, mais recentemente, proteção de agentes de IA com o Falcon Guardian."],
["h","Minha tese"],
["p","Segurança é uma das poucas despesas de tecnologia que as empresas não cortam, e a IA aumenta tanto a superfície de ataque quanto a sofisticação dos ataques. Nesse cenário, os clientes estão consolidando fornecedores em poucas plataformas, e a CrowdStrike é uma das principais beneficiárias desse movimento."],
["p","O modelo Falcon Flex, que permite ao cliente contratar um volume de créditos e ativar novos módulos sem um novo contrato, está acelerando essa consolidação: o ARR das contas Flex passou de US$ 2,79 bilhões, o dobro do ano anterior."],
["p","O ponto que mais me chamou atenção foi o Falcon Guardian, solução para descobrir, governar e proteger agentes de IA dentro das empresas. Ele passou de US$ 100 milhões de ARR menos de um ano após o lançamento e já é o produto de crescimento mais rápido da história da companhia. Proteger agentes de IA tende a ser uma categoria nova e grande."],
["h","Resultados do 3º trimestre do ano fiscal 2027"],
["t",["Métrica","3T FY27","Variação anual"],[["Receita","US$ 1,58 bi","+28%"],["Receita de assinaturas","US$ 1,50 bi","+29%"],["ARR","US$ 6,26 bi","+27%"],["Novo ARR líquido","US$ 419 mi (recorde)","+58%"],["Fluxo de caixa livre","US$ 474 mi (30% da receita)","+60%"],["Margem bruta de assinaturas não GAAP","82%",""]]],
["p","Foi o quinto trimestre seguido de aceleração do crescimento do ARR. A empresa elevou a projeção de crescimento do novo ARR líquido do ano fiscal para 45% no ponto médio e encerrou o trimestre com cerca de US$ 5,4 bilhões em caixa."],
["h","A compra da Zscaler"],
["p","No mesmo dia do resultado, a CrowdStrike anunciou a compra da Zscaler, líder em segurança de rede no modelo zero trust, em uma operação toda em ações avaliada em cerca de US$ 43,9 bilhões: cada ação da Zscaler será trocada por 1,135 ação da CrowdStrike. É a maior aquisição já feita no setor."],
["p","Estrategicamente, faz muito sentido: une a proteção de dispositivos, nuvem e identidade da CrowdStrike à segurança de acesso e de rede da Zscaler, cobrindo praticamente toda a superfície de ataque de uma empresa em uma só plataforma. A conclusão está prevista para o segundo semestre do ano fiscal 2028, sujeita à aprovação dos acionistas e dos reguladores."],
["h","Valuation"],
["p","A CrowdStrike nunca foi barata e continua sendo negociada com prêmio em relação ao setor. Mesmo com um trimestre forte, a ação caiu perto de 9% no dia seguinte ao resultado, em parte pela reação típica do mercado a grandes aquisições pagas em ações e em parte porque as expectativas já estavam elevadas. Para mim, essa queda abriu uma janela melhor de entrada."],
["h","O que pode dar certo"],
["ul",["Consolidação de fornecedores de segurança em poucas plataformas, com a CrowdStrike entre as líderes.","Aceleração do ARR por cinco trimestres seguidos e projeção de novo ARR elevada.","Falcon Flex ampliando o número de módulos por cliente.","Falcon Guardian abrindo uma categoria nova: segurança de agentes de IA.","Geração de caixa forte, com margem de fluxo de caixa livre de 30%.","Zscaler completando a plataforma com segurança de rede."]],
["h","O que pode dar errado"],
["ul",["Risco de integração e de execução na maior aquisição da história do setor.","Diluição dos acionistas, já que a compra é paga em ações.","Aprovação regulatória e dos acionistas ainda pendente.","Remuneração em ações elevada: o resultado GAAP ainda está perto do zero, apesar do forte lucro ajustado.","Valuation exigente, que pune qualquer frustração com o crescimento.","Concorrência de Microsoft, Palo Alto Networks e novas plataformas de segurança baseadas em IA."]],
["h","Minha decisão"],
["p","Estou comprando. Vejo a CrowdStrike como uma empresa de posição dominante em um setor que só ganha importância com a IA, e a queda após o resultado me deu um ponto de entrada mais confortável. Vou montar a posição de forma gradual, porque a integração com a Zscaler vai trazer volatilidade nos próximos trimestres."],
["h","Horizonte e acompanhamento"],
["p","Horizonte de 24 a 36 meses. Vou acompanhar a evolução do novo ARR líquido e do Falcon Flex, o crescimento do Falcon Guardian, o andamento das aprovações da compra da Zscaler e a evolução da margem operacional GAAP."]
]},
{
id:"bloom-energy-2026-12", tk:"BE", nome:"Bloom Energy", data:"2026-12", setor:"Energia para data centers", pilar:"Fronteira da inovação",
titulo:"Bloom Energy: a energia virou o novo gargalo da IA, e a Bloom entrega onde a rede elétrica não chega",
resumo:"Data centers de IA precisam de energia já, não daqui a cinco anos; as células a combustível da Bloom geram eletricidade no próprio local e transformaram a empresa em infraestrutura crítica.",
conf:"Moderada, risco alto", horiz:"24 a 36 meses",
corpo:[
["h","Quem é a Bloom Energy"],
["p","Sediada em San José, na Califórnia, a Bloom Energy fabrica servidores de energia baseados em células a combustível de óxido sólido. Eles geram eletricidade por reação eletroquímica, sem combustão, normalmente a partir de gás natural, e podem ser instalados diretamente no terreno do data center. É a chamada energia atrás do medidor: o cliente não depende da fila de conexão à rede elétrica."],
["p","Em 2026, a empresa entrou no S&P 500 e passou de uma história de prejuízos recorrentes para uma companhia lucrativa e em forte crescimento."],
["h","Minha tese"],
["p","O gargalo da inteligência artificial deixou de ser apenas chip e passou a ser energia. Conseguir uma nova conexão à rede elétrica pode levar anos, e os grandes projetos de IA não podem esperar. A Bloom resolve exatamente esse problema: entrega capacidade de geração no local, de forma modular e rápida. Como disse o CEO K.R. Sridhar, o tempo até ter energia deixou de ser uma questão de compras e virou uma necessidade existencial."],
["p","Isso se reflete nos parceiros. A Oracle tem acordo de até 2,8 GW, dos quais 1,2 GW já contratados. A AEP tem acordo de até 1 GW. A Brookfield ampliou para US$ 25 bilhões o seu programa de financiamento de projetos com a Bloom, cinco vezes o valor original. E, no fim de novembro, a imprensa noticiou que a SpaceX pediu licença ambiental no Texas para instalar cerca de 4,3 GW de células da Bloom em um complexo de data centers de IA. Ainda não é um contrato assinado, mas mostra o tamanho da demanda."],
["h","Resultados do 3º trimestre de 2026"],
["t",["Métrica","3T25","3T26"],[["Receita","US$ 519 mi","US$ 1.236 mi (+138%)"],["Receita de produtos","US$ 384 mi","US$ 1.074 mi (+179%)"],["Margem bruta não GAAP","30,4%","34,5%"],["Margem operacional GAAP","1,5%","18,2%"],["Lucro líquido","-US$ 23 mi","US$ 250 mi"],["EPS ajustado","US$ 0,15","US$ 0,94"]]],
["sankey",{titulo:"Bloom Energy: como a empresa ganha dinheiro",periodo:"3º trimestre de 2026 (GAAP, em US$ milhões)",fonte:"Bloom Energy, resultado do 3T26 (8-K). Variações calculadas sobre o 3T25.",
destaques:[["Receita",1235.8,138],["Lucro bruto",417.1,175],["Custo da receita",818.7,123],["Lucro líquido",250.3,null]],
nos:[{id:"prod",rotulo:"Produtos",valor:1073.6,var:179,tipo:"in",col:0},{id:"serv",rotulo:"Serviços e outros",valor:162.2,var:20,tipo:"in",col:0},
{id:"rec",rotulo:"Receita total",valor:1235.8,var:138,tipo:"in",col:1},
{id:"lb",rotulo:"Lucro bruto",valor:417.1,var:175,tipo:"pos",col:2},{id:"cr",rotulo:"Custo da receita",valor:818.7,var:123,tipo:"neg",col:2},
{id:"oper",rotulo:"Lucro operacional",valor:225.4,var:"revertido de quase zero",tipo:"pos",col:3},{id:"fin",rotulo:"Outros itens líquidos",valor:24.9,var:null,tipo:"pos",col:3},{id:"desp",rotulo:"Despesas operacionais",valor:191.7,var:null,tipo:"neg",col:3},

{id:"ll",rotulo:"Lucro líquido",valor:250.3,var:"revertido de prejuízo",tipo:"pos",col:4}],
fluxos:[["prod","rec",1073.6],["serv","rec",162.2],["rec","lb",417.1],["rec","cr",818.7],["lb","oper",225.4],["lb","desp",191.7],["oper","ll",225.4],["fin","ll",24.9]]}],
["p","A empresa elevou pela terceira vez no ano o guidance de receita de 2026, agora para US$ 4,4 a 4,6 bilhões, um crescimento de cerca de 122% no ponto médio. O caixa ao fim do trimestre era de aproximadamente US$ 2,5 bilhões."],
["h","Valuation"],
["p","Não é uma ação barata. Com o preço perto de US$ 227 no início de dezembro e cerca de 295 milhões de ações, o valor de mercado fica na faixa de US$ 67 bilhões, algo como 15 vezes a receita prevista para 2026. É um múltiplo que só se sustenta se o crescimento e a melhora de margem continuarem. A ação também é muito volátil: subiu cerca de 36% em duas sessões com a notícia da SpaceX e tem histórico de quedas fortes em meses de realização de lucro."],
["h","O que pode dar certo"],
["ul",["Demanda estrutural por energia para IA, maior do que a capacidade da rede de atender no prazo.","Parcerias de grande porte com Oracle, AEP e Brookfield, que dão visibilidade de receita.","Possível contrato com a SpaceX, que seria um dos maiores pedidos da história da empresa.","Alavancagem operacional comprovada: a margem operacional saiu de 1,5% para 18,2% em um ano.","Tecnologia modular e instalada no local, uma vantagem de prazo difícil de igualar."]],
["h","O que pode dar errado"],
["ul",["Fluxo de caixa: o fluxo de caixa livre do 3T26 foi negativo em cerca de US$ 180 milhões, com dinheiro preso em estoque e contas a receber. A ação caiu perto de 9% no dia do resultado por isso.","Valuation exigente, que deixa pouco espaço para decepções.","Concentração em clientes ligados à IA: se os investimentos em data centers desacelerarem, a demanda sente rápido.","Diluição: o número de ações cresceu, e a empresa tem notas conversíveis em circulação.","Risco de execução na expansão da fábrica e em projetos de vários gigawatts.","O acordo com a SpaceX ainda não tem preço nem cronograma divulgados."]],
["h","Minha decisão"],
["p","Estou comprando. A Bloom deixou de ser uma aposta em energia limpa e passou a ser parte da infraestrutura que viabiliza a IA. Ainda assim, entro com disciplina: a volatilidade é alta e o preço já embute muito otimismo, então prefiro montar a posição aos poucos, aproveitando as quedas."],
["h","Horizonte e acompanhamento"],
["p","Horizonte de 24 a 36 meses. O próximo gatilho é o resultado do 4º trimestre, previsto para fevereiro de 2027, que vai mostrar se o caixa preso no 3º trimestre voltou. Também vou acompanhar a conversão do acordo com a SpaceX em contrato firme, a evolução das margens e a capacidade da fábrica de acompanhar os pedidos."]
]},
{
id:"3m-confirma-a-tese-2026-07", tk:"MMM", nome:"3M Company", data:"2026-07", setor:"Industrial", pilar:"Posição dominante",
titulo:"3M confirma a tese: o 2º trimestre de 2026 valida a leitura estrutural feita em março",
resumo:"Resultado acima do consenso, expansão de margem e guidance revisado para cima reforçam a tese de recuperação estrutural apresentada em março.",
conf:"Moderada a alta", horiz:"Médio prazo",
corpo:[
["p","Em março deste ano, quando o mercado ainda tratava a 3M como uma história de reestruturação incerta, apresentei aqui no The Strategy Club a leitura de que a companhia representava uma oportunidade e que eu estava comprando o papel. A tese se apoiava em três pilares: disciplina operacional em curso, desalavancagem progressiva do passivo de litígios (PFAS e Combat Arms) e um portfólio industrial resiliente, subavaliado frente aos pares do setor de industriais diversificados."],
["p","Os resultados do segundo trimestre de 2026 oferecem a primeira confirmação numérica robusta dessa tese."],
["h","O que os números mostram"],
["p","A 3M reportou lucro por ação ajustado de US$ 2,40, acima do consenso de analistas, que projetava algo entre US$ 2,25 e US$ 2,27. As vendas ajustadas somaram US$ 6,5 bilhões, com crescimento orgânico de 5,4% sobre o mesmo trimestre do ano anterior, um ritmo relevante para uma companhia industrial madura desse porte."],
["p","Mais importante do ponto de vista estrutural: a margem operacional ajustada atingiu aproximadamente 24,9%, uma expansão de 40 pontos-base ano contra ano. Não é um resultado pontual de um trimestre favorável, e sim a continuidade de um processo de disciplina de custos e simplificação de portfólio que eu já vinha monitorando desde o início do ano."],
["h","Revisão de guidance: o sinal mais importante"],
["p","O dado que efetivamente muda a leitura prospectiva da tese foi a revisão da projeção de LPA ajustado para 2026, que passou da faixa de US$ 8,50 a US$ 8,70 para US$ 8,80 a US$ 8,95. Uma companhia não eleva guidance de forma expressiva em um único trimestre sem visibilidade real de sustentação de margem e demanda para os trimestres seguintes."],
["h","Reação do mercado e leitura dos analistas"],
["p","As ações subiram 5,7% no pré-mercado, de um fechamento anterior de US$ 159,11 para perto de US$ 168,12. A reação dos analistas não foi unânime, o que é saudável para uma leitura equilibrada."],
["ul",["A favor: Goldman Sachs retomou cobertura com recomendação de compra; Wolfe Research manteve Outperform; parceria estratégica com a Microsoft voltada à infraestrutura de data centers de IA.","Cautela: Bernstein manteve Underperform, citando investimento em P&D e o passivo de PFAS, que continua sendo o principal risco de cauda da tese."]],
["h","Minha leitura"],
["p","A convergência entre resultado acima do consenso, expansão de margem e guidance revisado para cima é o tipo de confirmação que reforça uma tese de médio prazo, mas não a torna imune a risco. Continuo comprando o papel: confiança moderada a alta na continuidade da melhora operacional, e confiança mais baixa, dependente de desdobramentos jurídicos, quanto ao desconto de valuation ainda embutido por causa do PFAS."]
]},
{
id:"ciena-2026-03", tk:"CIEN", nome:"Ciena Corporation", data:"2026-03-19", setor:"Infraestrutura de redes", pilar:"Fronteira da inovação",
titulo:"Ciena: enquanto o mundo fala de IA, alguém precisa sustentar o tráfego. E essa empresa faz isso.",
resumo:"Todo dado de IA precisa de redes ópticas para ser monetizado, e a Ciena fornece essa infraestrutura independentemente de qual modelo ou chip vença.",
conf:"Moderada", horiz:"12 a 24 meses",
corpo:[
["h","Quem é a Ciena"],
["p","Fundada em 1992 e sediada em Hanover, Maryland, a Ciena é a líder global em redes ópticas de alta velocidade e infraestrutura de conectividade para a era da IA. Em fevereiro de 2026, entrou no S&P 500. O segmento Networking Platforms responde por cerca de 85% da receita, e o Converged Packet Optical cresceu 41% no Q1 FY2026, para US$ 1,02 bilhão."],
["p","A tecnologia WaveLogic 6 nano (800G pluggable) é referência em densidade e eficiência energética, e a plataforma Scale Across foi adotada por três dos quatro maiores hyperscalers do mundo. A aquisição da Nubis Communications amplia a presença dentro dos data centers."],
["h","Minha tese"],
["p","Enquanto o mercado discute quais modelos de IA, chips e plataformas vão vencer, a Ciena é agnóstica a todos esses debates: ela fornece a infraestrutura de transmissão que todos precisam. O ciclo atual é estruturalmente diferente do ciclo de telecom de 2000: os clientes são hyperscalers com balanços sólidos e planos de investimento multianuais publicados."],
["p","No Q1 FY2026, a receita recorde de US$ 1,43 bilhão (+33%) só não foi maior por restrição de oferta, segundo o próprio CEO. O backlog total chegou a cerca de US$ 7 bilhões, com 80% em produtos e software."],
["t",["Métrica","Valor"],[["Receita FY2025","US$ 4,77 bi (+18,8%)"],["Receita Q1 FY2026","US$ 1,43 bi (+33%)"],["EPS ajustado Q1 FY2026","US$ 1,35 (+111%)"],["Margem operacional ajustada Q1","17,9% (+560 bps)"],["Backlog total","~US$ 7 bi"],["Guidance de receita FY2026","US$ 5,9 a 6,3 bi"]]],
["h","Valuation"],
["p","Depois de uma alta de 362% em 52 semanas, o valuation já antecipa um ciclo de crescimento relevante: P/E forward de cerca de 49x e EV/EBITDA de cerca de 79x, contra mediana histórica de 15x. O PEG próximo de 1,0x sugere que o crescimento não está totalmente precificado, mas parte relevante do ciclo já está no preço."],
["h","O que pode dar certo"],
["ul",["Demanda sem precedente comprovada em resultados, com visibilidade de backlog recorde.","Três dos quatro maiores hyperscalers com contrato, escalando em 2027.","Expansão de margem em execução, com receita crescendo muito acima das despesas.","Novo mercado dentro dos data centers com a Nubis."]],
["h","O que pode dar errado"],
["ul",["Valuation plenamente precificado: qualquer decepção pode gerar correção de 20% a 35%.","Concentração: três clientes somam cerca de 47% da receita.","Restrições na cadeia de suprimentos e custo de componentes.","Incerteza tarifária e capex acima do histórico pressionando o caixa livre no curto prazo."]],
["h","Minha decisão"],
["p","Acumular gradualmente, aproveitando fraquezas, em vez de compra imediata no nível atual. A tese de infraestrutura de rede para IA está correta; a questão é quanto já foi precificado. O resultado do Q2 FY2026 é o próximo gatilho para confirmar a sustentabilidade da margem."]
]},
{
id:"ionq-2026-03", tk:"IONQ", nome:"IonQ Inc.", data:"2026-03-19", setor:"Computação quântica", pilar:"Fronteira da inovação",
titulo:"IonQ: transformando teoria quântica em tecnologia real para empresas",
resumo:"Entre os nomes especulativos de computação quântica, a IonQ é a que tem receita real, backlog robusto e caixa para executar a estratégia.",
conf:"Moderada, risco alto", horiz:"24 a 36 meses",
corpo:[
["h","Quem é a IonQ"],
["p","Fundada em 2015 em College Park, Maryland, a IonQ é líder global em computação quântica de íons aprisionados. Em 2025, tornou-se a primeira empresa quântica pública a superar US$ 100 milhões de receita GAAP anual. Sua tecnologia atingiu 99,99% de fidelidade em portas de dois qubits, a mais alta de qualquer plataforma."],
["p","A empresa evoluiu do acesso via nuvem para uma plataforma completa: computação, redes quânticas, sensoriamento, segurança e fornecimento de componentes. Em janeiro de 2026, anunciou a compra da SkyWater Technology por US$ 1,8 bilhão, criando a única empresa quântica verticalmente integrada, do chip ao sistema."],
["h","Minha tese"],
["p","É um investimento especulativo, adequado para parcela limitada da carteira. O que diferencia a IonQ é ser uma empresa de receita real: US$ 130 milhões em 2025 (+202%), mais de 60% vindos de clientes comerciais. A tese se apoia em liderança técnica mensurável, aceleração de receita (guidance 2026 de US$ 225 a 245 milhões e RPO de US$ 370 milhões), integração vertical via SkyWater e um balanço com US$ 3,3 bilhões em caixa e investimentos."],
["t",["Métrica","FY2024","FY2025"],[["Receita","US$ 43,1 mi","US$ 130,0 mi"],["RPO (backlog)","US$ 77 mi","US$ 370 mi"],["EBITDA ajustado","-US$ 125 mi","-US$ 186,8 mi"],["Caixa e investimentos","~US$ 700 mi","US$ 3,3 bi"]]],
["h","Valuation"],
["p","Múltiplos de lucro não se aplicam. O P/S cai de cerca de 93x sobre 2025 para cerca de 52x sobre a receita estimada de 2026, e pode chegar perto de 25x em 2027 se o crescimento continuar."],
["h","O que pode dar certo"],
["ul",["Liderança de receita comprovada no setor.","Fidelidade técnica superior e roteiro para 256 qubits.","Integração vertical com a SkyWater.","Expansão global com governos e instituições de pesquisa.","Caixa suficiente para vários anos de execução."]],
["h","O que pode dar errado"],
["ul",["Prejuízos operacionais crescentes, sem prazo para o equilíbrio.","Risco regulatório no fechamento da SkyWater.","Diluição acelerada (+31,6% de ações em um ano) e short interest elevado.","Concorrência de gigantes com recursos ilimitados.","Volatilidade extrema (beta de 2,73)."]],
["h","Minha decisão"],
["p","Posição limitada, entre 2% e 5% da carteira, com horizonte de 2 a 3 anos. Os gatilhos de curto prazo são o resultado do Q1 2026 e o fechamento da SkyWater."]
]},
{
id:"quantum-computing-2026-03", tk:"QUBT", nome:"Quantum Computing Inc.", data:"2026-03-16", setor:"Computação quântica", pilar:"Fronteira da inovação",
titulo:"Quantum Computing: apostando na próxima grande fronteira da tecnologia",
resumo:"Aposta de alto risco em fotônica de niobato de lítio em temperatura ambiente, com valor de mercado quase igual ao caixa.",
conf:"Baixa, risco muito alto", horiz:"24 a 36 meses",
corpo:[
["h","Quem é a QCi"],
["p","A Quantum Computing Inc., sediada em Hoboken, New Jersey, é uma empresa de óptica quântica e fotônica integrada em transição para a comercialização, com apenas 77 funcionários. Seu diferencial é a plataforma de niobato de lítio em filme fino (TFLN), que permite chips fotônicos de alta performance operando em temperatura ambiente, sem resfriamento criogênico."],
["p","O portfólio inclui a Fab 1, fábrica própria de chips TFLN no Arizona, o computador quântico EQC, a plataforma de otimização DIRAC e soluções de criptografia quântica. Em fevereiro de 2026, concluiu a compra da Luminar Semiconductor por US$ 110 milhões."],
["h","Minha tese, com cautela"],
["p","É uma empresa pré-comercial, com receita de apenas US$ 680 mil em 2025. O investimento é altamente especulativo e o risco de perda total é real. O caso se apoia em tecnologia diferenciada, balanço excepcional para o estágio (US$ 1,52 bilhão em caixa) e posicionamento em mercados de alto crescimento, como cibersegurança quântica e fotônica para IA."],
["p","O dado mais intrigante: o valor de mercado de cerca de US$ 1,63 bilhão está pouco acima do caixa, o que significa que o mercado paga apenas cerca de US$ 110 milhões por toda a tecnologia e o potencial futuro."],
["h","O que pode dar certo"],
["ul",["Chips fotônicos em temperatura ambiente eliminam a principal barreira de custo.","Caixa suficiente até pelo menos 2028.","Fab 1 já gerando receita de serviços de fundição.","Demonstração com a Ciena de comunicação segura com QKD e PQC."]],
["h","O que pode dar errado"],
["ul",["Receita muito distante do valor de mercado (P/S de cerca de 2.400x).","Diluição contínua esperada.","Concorrência de gigantes e startups bem financiadas.","Sem horizonte claro de lucratividade.","Volatilidade extrema (beta de 2,65)."]],
["h","Minha decisão"],
["p","Posição pequena, no máximo 1% a 3% da carteira, com horizonte de 3 a 5 anos. A relação é assimétrica: o caixa dá sustentação ao balanço, e o potencial é relevante se a tecnologia escalar comercialmente."]
]},
{
id:"amazon-2026-03", tk:"AMZN", nome:"Amazon.com", data:"2026-03-16", setor:"Nuvem e e-commerce", pilar:"Posição dominante",
titulo:"Amazon: enquanto o mundo olha para o e-commerce, a AWS constrói a infraestrutura do futuro das empresas",
resumo:"O mercado puniu o capex recorde; eu vejo a infraestrutura da economia digital da próxima década a um múltiplo historicamente baixo.",
conf:"Alta", horiz:"12 a 24 meses",
corpo:[
["h","Quem é a Amazon"],
["p","Maior empresa de e-commerce e computação em nuvem do mundo, opera em três segmentos: América do Norte, Internacional e AWS. A AWS responde por cerca de 18% da receita, mas por mais de 60% do lucro operacional. A Amazon também construiu o terceiro maior negócio de publicidade digital do mundo, com US$ 77 bilhões em 2025."],
["h","Minha tese"],
["p","A Amazon vive um paradoxo: nunca foi tão lucrativa operacionalmente, mas nunca gastou tanto. O guidance de capex de US$ 200 bilhões para 2026 derrubou a ação mais de 10%, e essa reação abriu uma janela de entrada para quem analisa o que o capex está comprando."],
["p","No Q4 2025, a AWS cresceu 24%, a maior taxa em 13 trimestres, com margem operacional de 35% e backlog acima de US$ 200 bilhões. A publicidade cresceu 22% no trimestre, com o Prime Video formando o maior inventário de vídeo premium ligado a dados de compra."],
["t",["Métrica","FY2024","FY2025"],[["Receita","US$ 638,0 bi","US$ 716,9 bi"],["Receita AWS","US$ 107,6 bi","US$ 128,7 bi"],["Lucro operacional","US$ 68,6 bi","US$ 91,6 bi"],["Fluxo de caixa operacional","US$ 115,9 bi","US$ 139,5 bi"],["Capex","US$ 83,0 bi","US$ 131,8 bi"]]],
["h","Valuation"],
["p","P/E forward de cerca de 26,9x e EV/EBITDA de cerca de 15,7x, ambos bem abaixo das médias históricas. O fluxo de caixa livre está comprimido pelo pico de investimento e deve se expandir à medida que os ativos entrarem em operação."],
["h","O que pode dar certo"],
["ul",["AWS em aceleração e monetização crescente de IA (Bedrock e chips Trainium).","Publicidade como segundo motor de crescimento.","Cadeia de IA verticalmente integrada.","Fluxo de caixa livre estruturalmente subavaliado.","Flywheel de e-commerce e Prime."]],
["h","O que pode dar errado"],
["ul",["Retorno incerto sobre o capex de US$ 200 bilhões.","Pressão de margem no curto prazo, com custos do Project Kuiper.","Risco regulatório e antitruste.","Concorrência de Azure e Google Cloud em IA.","Risco de execução do Kuiper."]],
["h","Minha decisão"],
["p","Para o longo prazo, o caso é robusto. O principal indicador a acompanhar é a taxa de crescimento da AWS: acima de 25% confirma que a demanda de IA encontrou a capacidade construída."]
]},
{
id:"3m-2026-03", tk:"MMM", nome:"3M Company", data:"2026-03-16", setor:"Industrial", pilar:"Posição dominante",
titulo:"3M: quando ciência, engenharia e escala criam uma empresa quase impossível de replicar",
resumo:"Depois do ciclo de litígios e reestruturação, margens em expansão e pipeline de inovação reativado abrem espaço para re-rating.",
conf:"Moderada", horiz:"12 a 24 meses",
corpo:[
["h","Quem é a 3M"],
["p","Fundada em 1902, a 3M é um dos conglomerados industriais mais diversificados do mundo, reconhecida pela capacidade de inovação científica. Após o spin-off do segmento de saúde (Solventum) em 2024, opera em Safety and Industrial, Transportation and Electronics e Consumer. Em 2025 lançou 284 novos produtos, 68% a mais que em 2024."],
["h","Minha tese"],
["p","Entre 2021 e 2024, a empresa enfrentou a maior reestruturação de sua história, bilhões em provisões para litígios (PFAS e protetores auriculares militares) e o spin-off da área de saúde. A partir de 2025, a recuperação ficou mensurável: margem operacional ajustada de 23,4% (+200 bps), EPS ajustado de US$ 8,06 (+10%) e US$ 4,8 bilhões devolvidos aos acionistas."],
["t",["Métrica","FY2024","FY2025"],[["Receita ajustada","US$ 23,7 bi","US$ 24,3 bi"],["Margem op. ajustada","21,4%","23,4%"],["EPS ajustado","US$ 7,32","US$ 8,06"],["FCF ajustado","US$ 4,2 bi","US$ 4,4 bi"]]],
["h","Valuation"],
["p","P/E forward de cerca de 17,6x, abaixo da média histórica de cerca de 21x. O re-rating depende de crescimento orgânico acima de 4% e da confirmação de que os litígios estão encerrados."],
["h","O que pode dar certo"],
["ul",["Aceleração da inovação, com meta de 350 lançamentos em 2026.","Expansão contínua de margens.","Encerramento do ciclo de litígios.","Forte geração de caixa.","Mais de 60 anos consecutivos de aumento de dividendos."]],
["h","O que pode dar errado"],
["ul",["Segmento Consumer em queda.","Crescimento orgânico modesto.","Risco de tarifas europeias.","Alavancagem financeira.","Exposição macroeconômica."]],
["h","Minha decisão"],
["p","Para 3 a 5 anos, a tese é robusta: litígios encerrados, inovação reativada e eficiência operacional. O dividendo funciona como piso de suporte para o preço."]
]},
{
id:"sap-2026-03", tk:"SAP", nome:"SAP SE", data:"2026-03-16", setor:"Software", pilar:"Expertise técnica",
titulo:"Por que estou comprando SAP: a gigante alemã que domina o coração das empresas",
resumo:"Migração obrigatória para o S/4HANA Cloud e IA dentro do ERP criam demanda estrutural, com a ação 39% abaixo do topo.",
conf:"Moderada", horiz:"12 a 24 meses",
corpo:[
["h","Quem é a SAP"],
["p","Fundada em 1972 na Alemanha por ex-funcionários da IBM, a SAP é a maior provedora global de software empresarial e líder absoluta em ERP, com mais de 400 mil clientes em 190 países."],
["h","Minha tese"],
["p","A SAP está no centro de uma das maiores migrações tecnológicas corporativas da década: a saída obrigatória do legado ECC para o S/4HANA Cloud, com fim do suporte ao legado em 2027. É demanda estrutural forçada, diferente de um ciclo tecnológico comum."],
["p","Além disso, é a única empresa com IA incorporada ao contexto transacional do ERP: o Joule acessa dados reais de produção, compras, folha e finanças, algo que nenhum modelo externo replica. Componentes de IA estiveram em dois terços dos pedidos de nuvem do Q4 2025."],
["t",["Métrica FY2025","Valor"],[["Receita de nuvem","EUR 21,0 bi (+26% cc)"],["Cloud ERP Suite","EUR 16,3 bi (+32% cc)"],["Backlog de nuvem","EUR 77 bi (+30% cc)"],["Free cash flow","EUR 8,24 bi (+95%)"],["Receita previsível","84%"]]],
["h","Valuation"],
["p","P/E forward de cerca de 23,4x, abaixo da mediana histórica, e programa de recompra de EUR 10 bilhões para 2026 e 2027."],
["h","O que pode dar certo"],
["ul",["Crescimento acelerado de nuvem com mais de 3 anos de visibilidade.","Expansão histórica de margem e caixa.","IA como alavanca de upsell.","Balanço sólido e recompras.","Perfil defensivo de crescimento (beta de 0,71)."]],
["h","O que pode dar errado"],
["ul",["Desaceleração do current cloud backlog.","Guidance de 2026 abaixo das expectativas.","Câmbio EUR/USD.","Complexidade das migrações.","Concorrência em IA."]],
["h","Minha decisão"],
["p","Comprando. Para 3 a 5 anos, o caso é ainda mais forte, porque o ciclo de migração está em estágio inicial e a monetização de IA no ERP é substancial."]
]},
{
id:"mongodb-2025-12", tk:"MDB", nome:"MongoDB, Inc.", data:"2025-12", setor:"Software", pilar:"Expertise técnica",
titulo:"MongoDB: tese recorrente, execução consistente e mais uma operação lucrativa",
resumo:"Bons fundamentos, mas preço esticado pela euforia de IA: realizei o lucro e aguardo uma correção para voltar.",
conf:"Moderada", horiz:"Operação concluída",
corpo:[
["h","Quem é a MongoDB"],
["p","Sediada em Nova York e fundada em 2007, a MongoDB oferece plataformas de banco de dados para aplicações que exigem desempenho, escalabilidade e flexibilidade, incluindo o MongoDB Atlas, disponível em AWS, GCP e Azure. Sua arquitetura de documentos facilita o gerenciamento de dados e é fundamental para projetos de IA. São mais de 59.900 clientes globais."],
["h","Concorrência"],
["p","Compete com Oracle, Microsoft e AWS, mas se diferencia pela proposta centrada no desenvolvedor, pela arquitetura de documentos e pela independência de nuvem, que permite usar múltiplos provedores."],
["h","Métricas comparadas ao setor"],
["ul",["Valuation: P/E de 87, muito acima da mediana do setor (23).","Crescimento: receita futura de 18%, contra 8% do setor.","Rentabilidade: margem bruta de 72%, mas margem líquida negativa.","Momento: alta de 52% em três meses.","Revisões: 37 revisões de lucro para cima em três meses."]],
["h","Pontos positivos"],
["ul",["Componente vital para aplicativos de IA, com receita crescendo 24% no trimestre.","Atlas crescendo 29%.","Novo CFO focado em custos e geração de caixa."]],
["h","Preocupações"],
["ul",["Ainda sem lucro GAAP e com alta remuneração em ações.","Possível desaceleração das métricas.","P/E futuro acima de 80."]],
["h","O que eu fiz com meu dinheiro"],
["p","As ações subiram depois de um terceiro trimestre sólido e guidance acima do consenso. O momento é positivo, mas o preço não: mesmo com bons fundamentos, o papel está esticado pela euforia de IA e com pouca assimetria para novas altas. Por isso realizei meus lucros e espero uma correção para entrar novamente com mais segurança. Gosto da empresa, mas gosto muito mais de realizar lucros."]
]},
{
id:"dividendos-internacionais-2025-12", tk:"DIV", nome:"Dividendos Internacionais", data:"2025-12", setor:"Renda e dividendos", pilar:"Renda e dividendos",
titulo:"Dividendos internacionais: a estratégia silenciosa que utilizo para construir patrimônio no longo prazo",
resumo:"Renda passiva em dólar, reinvestida com disciplina, como base de construção de patrimônio em moeda forte.",
horiz:"Longo prazo",
corpo:[
["p","Em um mundo obcecado por velocidade e ganho rápido, existe uma lógica muito mais poderosa, porém discreta, para construir patrimônio de verdade: os dividendos. Eles não dependem de timing perfeito; surgem de negócios que geram caixa de forma consistente. E em dólar, representam renda passiva em moeda forte, protegida da volatilidade brasileira."],
["h","O que são dividendos"],
["p","São parcelas do lucro distribuídas aos acionistas, mensais, trimestrais ou anuais. O principal indicador é o Dividend Yield (DY). Mas DY alto não significa necessariamente bom ativo; DY sustentável, sim."],
["h","Por que importam no longo prazo"],
["ul",["Renda passiva real: são o salário dos seus ativos.","Mentalidade de sócio, não de apostador.","Crescimento composto pelo reinvestimento.","Menos volatilidade e mais previsibilidade."]],
["h","Dividendos em dólar"],
["p","Receber renda em dólar protege o patrimônio do câmbio e da inflação, dá acesso a setores pouco disponíveis no Brasil, como tecnologia, e muitas vezes paga mensalmente."],
["h","Estratégias"],
["ul",["Base de renda global com ETFs de renda, REITs, ETFs de opções cobertas e empresas resilientes.","Reinvestimento automático (DRIP).","Diversificação verdadeira, como complemento ao Brasil.","Horizonte de décadas, não de meses."]],
["h","Minha carteira internacional de dividendos"],
["t",["Ativo","Papel na carteira","DY estimado"],[["BITO","Diversificação (agressivo)","5% a 10%"],["SDIV","Renda internacional diversificada","7% a 9%"],["JEPI","Previsibilidade","7% a 9%"],["PEPQ","Tecnologia e dividendos","4% a 6%"],["SPYI","Renda mensal forte","8% a 11%"],["QYLD","Fluxo imediato de caixa","10% a 12%"],["O (Realty Income)","Estabilidade","4% a 5%"],["SLG (SL Green)","Oportunidade e renda","7% a 9%"]]],
["p","DY acima de 7% em dólar é raro, porque mercados maduros não costumam pagar retornos tão altos de forma consistente. Por isso não basta olhar o DY: avalio ROE, ROIC, payout, endividamento, fluxo de caixa, crescimento de receita e a consistência histórica dos resultados."],
["h","Riscos e cuidados"],
["ul",["DY muito alto pode indicar risco acima do normal.","Dividendos podem ser reduzidos em crises.","REITs são sensíveis a juros.","Opções cobertas limitam a valorização.","Exposição cambial pode jogar a favor ou contra.","Imposto retido na fonte nos EUA."]],
["h","Conclusão"],
["p","Dividendos, especialmente em dólar, não são uma promessa nem um atalho. São um hábito que constrói patrimônio com o tempo, baseado em negócios reais, fluxo de caixa, disciplina e paciência."]
]}
];
