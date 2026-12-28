# RISE Learning Agility Intelligence Platform 2.0

Starter inicial da aplicação web da Rise Executive.

## Estado desta entrega
- Interface inicial em Next.js.
- Protótipo navegável do Diagnostic Center com cadastro local de participantes, filtro por status e indicadores demonstrativos.
- Identidade visual RISE (azul executivo e mostarda premium).
- Estrutura de projeto pronta para evolução.
- Ainda **não** contém autenticação, persistência, cadastro de participantes, campanhas, questionário definitivo ou cálculo diagnóstico validado.
- Os rótulos das oito dimensões na tela são provisórios e devem ser validados contra a matriz metodológica aprovada antes de uso com clientes.

## Requisitos
- Node.js 20 ou 22
- npm

## Executar localmente
```bash
npm install
npm run dev
```
Acesse http://localhost:3000

## Validar build
```bash
npm run build
npm run start
```

## Próximas entregas técnicas
1. Confirmar instrumento: 32 afirmações, dimensões, escala, itens reversos e regras de pontuação.
2. Persistir organizações, campanhas e participantes no PostgreSQL; implementar convites por e-mail e status transacionais.
3. Implementar Calculation Engine somente após validar a matriz de cálculo.
4. Adicionar banco PostgreSQL, autenticação, perfis e trilha de auditoria.
5. Criar relatórios e dashboard comparativo.
6. Configurar variáveis e publicar na Hostinger.

## Segurança
Nunca coloque senhas, tokens, chaves de API ou credenciais no Git. Use `.env.example` apenas com nomes de variáveis e cadastre os valores reais no painel de ambiente da hospedagem.

## Limitações do protótipo Diagnostic Center
O formulário usa estado local do navegador/da sessão React. Não persiste dados, não envia e-mails, não autentica usuários e não deve receber dados reais de clientes. Essas funções dependem do backend, banco e controles de segurança.
