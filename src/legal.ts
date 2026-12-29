// Textos legais. Conferir com a cliente antes de divulgar: razão social, CNPJ e e-mail de contato
// não foram informados e por isso não aparecem. O canal de contato é o WhatsApp do site.
export const LEGAL_UPDATED = '29 de dezembro de 2026'

export type LegalSection = { title: string; paragraphs?: string[]; items?: string[] }
export type LegalDoc = { slug: string; title: string; intro: string; sections: LegalSection[] }

export const termos: LegalDoc = {
  slug: 'termos-de-uso',
  title: 'Termos de Uso',
  intro:
    'Estes termos explicam as regras para usar este site e para contratar o Método Josy Pereira Detox Corpo e Mente. Ao navegar pelo site, você concorda com eles. Se não concordar, pedimos que não utilize o site.',
  sections: [
    {
      title: '1. Quem somos',
      paragraphs: [
        'Este site é mantido pelo Instituto Josy Pereira, criado por Josy Pereira, massoterapeuta e criadora do Método Josy Pereira Detox Corpo e Mente. Quando usamos "nós", "nosso" ou "Instituto", é a ele que nos referimos. "Você" é a pessoa que acessa o site.',
      ],
    },
    {
      title: '2. O que é este site',
      paragraphs: [
        'O site apresenta o método e o curso para massoterapeutas, com textos, fotos e vídeos. Ele tem caráter informativo e de divulgação. Não há compra automática, cadastro nem pagamento dentro do site.',
      ],
    },
    {
      title: '3. Como contratar',
      paragraphs: [
        'A contratação é combinada diretamente com a nossa equipe pelo WhatsApp, pelos botões do site. As condições de cada contratação, como valores, formas de pagamento e acesso às aulas, são informadas no atendimento, antes de qualquer pagamento. Só considere a contratação concluída depois de receber a confirmação da nossa equipe.',
        'O curso é online, com aulas gravadas, e inclui a possibilidade de participar das turmas presenciais disponibilizadas pelo Instituto, sem custo adicional e conforme disponibilidade de vagas.',
      ],
    },
    {
      title: '4. Garantia de 7 dias',
      paragraphs: [
        'Se você entender que o curso não é para você, basta pedir o cancelamento dentro do prazo de 7 dias para receber o seu investimento de volta, como informado no site. Esse prazo vale também como direito de arrependimento em compras feitas fora do estabelecimento comercial, previsto no art. 49 do Código de Defesa do Consumidor.',
        'Para pedir o cancelamento, fale com a nossa equipe pelo mesmo WhatsApp usado na contratação.',
      ],
    },
    {
      title: '5. Resultados individuais',
      paragraphs: [
        'Os depoimentos e os números mostrados no site são de profissionais que aplicam o método. Os resultados são individuais e variam de acordo com a aplicação do método, a dedicação e a realidade de cada profissional. O site não promete ganho financeiro específico.',
      ],
    },
    {
      title: '6. Propriedade intelectual',
      paragraphs: [
        'A marca Josy, o logotipo, o nome do método, os textos, as fotografias, os vídeos, as aulas e o restante do conteúdo do site pertencem ao Instituto Josy Pereira ou são usados com autorização de quem os produziu. É proibido copiar, reproduzir, distribuir, vender ou criar obras derivadas sem autorização por escrito.',
        'O conteúdo do curso é para uso pessoal de quem o contratou. Compartilhar o acesso ou revender as aulas não é permitido.',
      ],
    },
    {
      title: '7. Uso adequado do site',
      items: [
        'Usar o site apenas para fins lícitos e de acordo com estes termos.',
        'Não tentar acessar áreas restritas, interferir no funcionamento do site ou sobrecarregá-lo.',
        'Não usar o nome, a marca ou a imagem de Josy Pereira para sugerir vínculo, patrocínio ou parceria que não existam.',
      ],
    },
    {
      title: '8. Links para outros serviços',
      paragraphs: [
        'O site tem links para o WhatsApp, o Instagram e o YouTube. Esses serviços são de terceiros e têm termos e políticas próprios. Não controlamos o que acontece neles.',
      ],
    },
    {
      title: '9. Disponibilidade e alterações',
      paragraphs: [
        'Trabalhamos para manter o site no ar e com informações corretas, mas ele pode ficar indisponível por manutenção ou por motivos fora do nosso controle. Podemos atualizar o site e estes termos a qualquer momento. A data da última atualização aparece no fim desta página. Contratações já feitas seguem as condições combinadas no momento da compra.',
      ],
    },
    {
      title: '10. Lei aplicável e foro',
      paragraphs: [
        'Estes termos seguem as leis do Brasil. Para resolver qualquer questão, fica eleito o foro do domicílio do consumidor, como garante o Código de Defesa do Consumidor.',
      ],
    },
    {
      title: '11. Contato',
      paragraphs: ['Dúvidas sobre estes termos podem ser enviadas pelo WhatsApp (11) 93260-8952.'],
    },
  ],
}

export const privacidade: LegalDoc = {
  slug: 'politica-de-privacidade',
  title: 'Política de Privacidade',
  intro:
    'Esta política explica quais dados pessoais passam por este site, para que usamos cada um e quais são os seus direitos, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).',
  sections: [
    {
      title: '1. Quem é o responsável pelos seus dados',
      paragraphs: [
        'O responsável pelo tratamento dos dados (controlador) é o Instituto Josy Pereira. Para falar sobre seus dados pessoais, use o WhatsApp (11) 93260-8952.',
      ],
    },
    {
      title: '2. Quais dados tratamos',
      paragraphs: ['O site não tem cadastro, login, formulário nem comentários. Por isso, os dados que passam por ele são poucos.'],
      items: [
        'Dados técnicos de navegação: endereço IP, tipo de aparelho e de navegador, páginas acessadas e data e hora. Eles ficam registrados nos servidores da hospedagem do site, como em qualquer página da internet.',
        'Dados da conversa no WhatsApp: quando você clica em um botão de WhatsApp, o site abre o aplicativo com uma mensagem pronta. Só recebemos dados se você enviar a mensagem. Nesse caso, recebemos o seu número de telefone, o nome do seu perfil e tudo o que você escrever ou enviar na conversa.',
      ],
    },
    {
      title: '3. Cookies e ferramentas de medição',
      paragraphs: [
        'Cookies são pequenos arquivos que um site guarda no seu navegador. O Instituto Josy Pereira define quais cookies e ferramentas de medição ou de publicidade usa neste site e, quando eles existirem, informa e pede o seu consentimento por meio do aviso de cookies do site, em que você pode aceitar ou recusar os não essenciais.',
        'Você também pode apagar ou bloquear cookies nas configurações do seu navegador. Isso pode afetar o funcionamento de alguns recursos.',
      ],
    },
    {
      title: '4. Para que usamos os dados e em que base legal',
      items: [
        'Responder suas mensagens, tirar dúvidas e apresentar o curso: procedimentos preliminares relacionados a um contrato a pedido do titular (LGPD, art. 7º, V).',
        'Formalizar a contratação, dar acesso às aulas e atender pedidos de garantia: execução de contrato (art. 7º, V) e cumprimento de obrigação legal ou regulatória (art. 7º, II).',
        'Manter o site seguro, estável e protegido contra abusos, por meio dos registros técnicos: legítimo interesse (art. 7º, IX).',
        'Qualquer outro uso que dependa de consentimento só acontece depois de você consentir, e você pode retirar o consentimento quando quiser.',
      ],
    },
    {
      title: '5. Com quem os dados podem ser compartilhados',
      items: [
        'Serviço de hospedagem do site (Vercel), que processa os dados técnicos de navegação para entregar as páginas.',
        'WhatsApp, serviço da Meta, usado para a conversa. O tratamento nesse aplicativo segue a política de privacidade dele.',
        'Autoridades públicas, quando houver obrigação legal ou ordem judicial.',
        'Não vendemos nem alugamos dados pessoais.',
      ],
    },
    {
      title: '6. Transferência internacional',
      paragraphs: [
        'A hospedagem e o WhatsApp usam servidores que podem estar fora do Brasil. Quando isso acontece, a transferência segue as hipóteses permitidas pelo art. 33 da LGPD.',
      ],
    },
    {
      title: '7. Por quanto tempo guardamos',
      paragraphs: [
        'Guardamos os dados da conversa pelo tempo necessário para atender você, cumprir o contrato e atender obrigações legais, como as fiscais e as de defesa do consumidor. Depois disso, eliminamos ou anonimizamos. Os registros técnicos ficam pelo período definido pela hospedagem.',
      ],
    },
    {
      title: '8. Seus direitos',
      paragraphs: ['Você pode pedir, a qualquer momento e sem custo, pelo WhatsApp indicado nesta página:'],
      items: [
        'confirmação de que tratamos seus dados e acesso a eles;',
        'correção de dados incompletos, inexatos ou desatualizados;',
        'anonimização, bloqueio ou eliminação de dados desnecessários ou tratados fora da lei;',
        'portabilidade dos dados;',
        'eliminação dos dados tratados com o seu consentimento;',
        'informação sobre com quem compartilhamos os dados;',
        'informação sobre a possibilidade de não consentir e suas consequências;',
        'revogação do consentimento.',
        'Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD), em gov.br/anpd.',
      ],
    },
    {
      title: '9. Segurança',
      paragraphs: [
        'O site é entregue por conexão segura (HTTPS) e usamos medidas técnicas e administrativas razoáveis para proteger os dados. Nenhum sistema é totalmente imune a falhas. Se houver um incidente que possa causar risco ou dano relevante, avisaremos os titulares e a ANPD, como manda a lei.',
      ],
    },
    {
      title: '10. Crianças e adolescentes',
      paragraphs: [
        'O site e o curso são voltados a pessoas maiores de 18 anos que atuam ou querem atuar com massoterapia. Não coletamos intencionalmente dados de crianças e adolescentes.',
      ],
    },
    {
      title: '11. Mudanças nesta política',
      paragraphs: ['Podemos atualizar esta política. A data da última atualização aparece no fim da página, e as mudanças valem a partir da publicação.'],
    },
    {
      title: '12. Contato',
      paragraphs: ['Para dúvidas ou pedidos sobre seus dados pessoais, fale pelo WhatsApp (11) 93260-8952.'],
    },
  ],
}

export const LEGAL_PAGES: Record<string, LegalDoc> = {
  [termos.slug]: termos,
  [privacidade.slug]: privacidade,
}
