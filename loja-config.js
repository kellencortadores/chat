// Configurações da loja: edite aqui (não precisa mexer no resto).
// Endereço do catálogo no GitHub Pages (com / no final)
export const CATALOGO_URL = "https://kellencortadores.github.io/catalogo/";

// Respostas rápidas do painel: [nome do botão, texto]. Ao tocar, o texto vai para a caixa e você ainda pode editar antes de enviar.
export const RESPOSTAS = [
  ["Já te respondo", "Oi! Já te respondo, só um instante 😊"],
  ["Pix", "Segue a chave Pix: 21825781885"],
  ["Prazo", "O prazo de produção é de (X) dias úteis após a confirmação do pagamento."],
  ["Retirada", "Retirada na R. Haiti, 331, Apto 83B, Jardim América, próximo ao Shopping Jardim Oriente. Google Maps: https://maps.app.goo.gl/PZDV84XhJwnnshGd9"],
  ["Horários retirada", `📦 Horários Disponíveis para Retirada
━━━━━━━━━━━━━━━━━━━━━━━
🗓 Segunda a Sexta
━━━━━━━━━━━━━━━━━━━━━━━
🕘 Antes das 09:00
🕧 12:40 às 13:30 (horário de almoço)
🌆 Após as 18:00
━━━━━━━━━━━━━━━━━━━━━━━
📞 Fale comigo para combinar o melhor horário
━━━━━━━━━━━━━━━━━━━━━━━`],
  ["Nome completo", `🌟📁 Organização de Pedidos 📁🌟
👋 Oi, eu sou Leandro!
✨ Para organizar melhor os pedidos e evitar confusão entre clientes com o mesmo nome, estou criando uma pasta com nome e sobrenome de cada pessoa.
📝 Você poderia me enviar o seu completo? Assim seu pedido fica certinho e fácil de localizar! 😊💼`],
  ["Envio", `Caso queira confirmar a compra precisarei das seguintes informações:
👉 Nome completo
👉 Endereço completo com CEP (Para calcular seu frete)
👉 CPF (para cadastrar no sistema de envio que uso)`],
  ["Salvar chat", `📲 Para ficar como um app no celular:

🍎 iPhone (Safari): toque no botão de compartilhar (o quadradinho com seta, embaixo) e escolha "Adicionar à Tela de Início". Depois toque em "Adicionar".

🤖 Android (Chrome): toque nos 3 pontinhos (no canto de cima) e escolha "Adicionar à tela inicial". Depois toque em "Adicionar".

⚠️ Faça isso antes de começar a conversar, para não perder o histórico.

Depois é só abrir o ícone "Kellen" e me mandar mensagem ou foto! 💜`],
  ["Avisos", `🔔 Quer ser avisada das novidades?

Toque no sininho "🔔 Avisos" aqui no chat (na linha de botões, ao lado de "Ver catálogo") e escolha "Permitir". Assim você recebe um aviso no celular quando eu tiver novidades! 💜

📱 iPhone: abra o chat pelo ícone "Kellen" na tela inicial. No Safari comum o sininho não aparece.`],
  ["Convite avisos", `🔔 Quer saber das novidades primeiro? 💜

Ative os avisos em 3 toques:
1️⃣ Abra o chat: https://kellencortadores.github.io/chat/cliente.html
2️⃣ Toque em 🔔 Avisos
3️⃣ Toque em Permitir

📱 iPhone: abra pelo ícone "Kellen" na Tela de Início.`]
];

// Situação de cada conversa (menu no painel)
export const SITUACOES = ["Novo", "Orçamento", "Aguardando Pix", "Em produção", "Enviado"];

// Botões de atalho no topo do chat da cliente: [nome, link ou texto]
// Se começar com http abre o link; senão coloca o texto na caixa de mensagem.
export const ATALHOS = [
  ["Ver catálogo", CATALOGO_URL + "index-main.html"]
];

// Menu "Orçamento" do chat da cliente: [nome da opção, tabela que aparece para ela]
// Use **texto** para negrito e *texto* para itálico. Para mudar um preço, é só editar aqui.
export const ORCAMENTO = [
  ["Logomarca", `✨ **Logomarcas Personalizadas — Cortador + Carimbo** ✨

📏 **Tamanhos disponíveis**

💛 **4 cm — R$ 25**
*(Cortador + Carimbo)*

Ideal para símbolos e logomarcas mais simples.

Por ser um tamanho reduzido, **não produzimos modelos com textos ou frases**, pois o espaço pode comprometer a qualidade do corte e a definição dos detalhes.

💛 **5 cm — R$ 30**
*(Cortador + Carimbo)*

Indicado para logomarcas com símbolo gráfico. Caso deseje incluir texto, poderá ser necessário realizar pequenas adaptações no desenho para garantir um resultado bonito e funcional.

💛 **6 cm — R$ 40**
*(Cortador + Carimbo)*

A melhor opção para logomarcas com mais detalhes, proporcionando maior fidelidade ao desenho e um acabamento mais preciso.

🖋️ **Sobre fontes e detalhes delicados**

Fontes cursivas, românticas, muito finas ou com serifa, além de detalhes muito pequenos, podem precisar de ajustes durante a preparação da arte. Essas adaptações são feitas para garantir que o cortador e o carimbo sejam resistentes, funcionais e reproduzam a logomarca da melhor forma possível.

⏳ **Prazo de criação**

Cada logomarca é preparada individualmente, por isso o prazo pode variar conforme a demanda da semana.

💛 **Na maior parte do tempo, os pedidos são produzidos em poucos dias.**

Apenas em períodos de maior movimento, como datas comemorativas ou semanas com muitos pedidos, o prazo de produção **pode chegar a até 10 dias**.

Antes de confirmar seu pedido, informaremos o prazo previsto para a produção.

💬 **Pedidos e pagamento**

Os pedidos são realizados aqui pelo chat.

✨ **Formato do cortador**

O cortador pode ser produzido no formato que melhor se adapta à sua logomarca, respeitando os limites técnicos necessários para garantir um excelente resultado.

💛 Obrigado pelo carinho e pela confiança! Será um prazer transformar sua logomarca em um cortador exclusivo.`],

  ["Apenas cortador", `🌟 **Cortadores sem carimbos**

Com 5cm: R$9
Com 6cm: R$10
Com 7cm: R$11
Com 8cm: R$12

Com 9cm: R$14
Com 10cm: R$15
Com 11cm: R$16
Com 12cm: R$17`],

  ["Cortador + carimbo", `🌟 **Cortadores com carimbos**

Com 5cm: R$18
Com 6cm: R$20
Com 7cm: R$22
Com 8cm: R$24

Com 9cm: R$28
Com 10cm: R$30
Com 11cm: R$32
Com 12cm: R$34`]
];

// ---- Notificações push (FCM) ----
// Chave pública VAPID: Firebase Console > Configurações do projeto > Cloud Messaging >
// Configuração da Web > "Gerar par de chaves". Cole aqui a chave que aparece (começa com B...).
export const VAPID_KEY = "BNl3t0sPUSz4jnxQWPxrxHK7MoIxGCVD3GtdJ3-MyRzOmBBZxWauu4OWxwc3Z7xA9CGCTUlwHxXcw6-ER0ABQ3M";

// Onde o painel dispara o envio (workflow gratuito do GitHub Actions).
// repo = "usuario/repositorio" do GitHub onde ficam painel.html e cliente.html.
export const PUSH_GITHUB = { repo: "kellencortadores/chat", workflow: "enviar-push.yml", ref: "main" };
