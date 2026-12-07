# Estudo de viabilidade: Google e Facebook Login na TradeSports

## Situação atual

Ambos são tecnicamente possíveis em Next.js + Express + MongoDB. Entretanto, nenhum dos dois está instalado no código atual. **Não exibir botões ativos** antes de configurar provedores e de concluir testes. Este pacote não altera a autenticação.

### Google

- Criar projeto no Google Cloud e OAuth Client ID para Web, configurar `https://www.tradesports.com.br` entre origens autorizadas e os domínios de homologação desejados.
- Usar **Google Identity Services** no frontend; receber uma credencial (ID token) ou authorization code.
- Backend deve **verificar assinatura, emissor, audiência (Client ID), expiração** e e-mail verificado antes de emitir a sessão TradeSports.
- Usar `sub` do Google como ID de identidade externa, nunca somente e-mail.
- Não associar automaticamente um login social a conta existente com o mesmo endereço: exigir uma prova de posse da conta (login anterior ou confirmação segura).
- Persistir identidade externa de forma única (provider+sub), não expor tokens de provedor ao frontend após troca por sessão própria.
- Reutilizar `criarSessaoPersistente()` e respeitar bloqueios de e-mail, aceites jurídicos, limites e demais regras existentes.

Referências oficiais:
https://developers.google.com/identity/gsi/web/guides/verify-google-id-token
https://developers.google.com/identity/siwg/integrate

### Facebook

- Criar aplicativo na Meta for Developers e configurar Facebook Login para Web, domínios válidos, App ID e App Secret (nunca expor o secret).
- Usar login via redirecionamento seguro com `state`, CSRF, callback configurado e validação do token no servidor, incluindo identificação do aplicativo e expiração.
- Associar usuário pelo identificador de provedor Facebook (`id`), não pelo nome ou e-mail. O usuário pode não fornecer um e-mail utilizável; implementar tratamento separado.
- Colocar o aplicativo em modo Live e confirmar as permissões/condições de revisão aplicáveis ao caso de uso.
- Reutilizar o fluxo de sessão da TradeSports somente após o aceite jurídico de novas contas e validação dos dados obrigatórios.

Referências oficiais:
https://developers.facebook.com/docs/facebook-login/overview/
https://developers.facebook.com/docs/apps/review/

### Fluxo de vinculação segura proposto

1. Usuário escolhe o provedor.
2. Provedor autentica o usuário.
3. Backend verifica o token ou código com o provedor.
4. Para conta nova, usuário escolhe nome de jogador e aceita os documentos vigentes.
5. Backend cria usuário único e sessão persistente; e-mail pode ser tratado como verificado apenas quando o provedor fornece afirmação confiável e validada.
6. Para conta existente, exigir autenticação da própria TradeSports para vincular identidade social — jamais mesclar contas só por e-mail recebido do provedor.
7. Registrar eventos de autenticação, limites de tentativa e suporte à revogação/desvinculação.

## Variáveis sugeridas para implantação futura

`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` (se for authorization-code flow), `NEXT_PUBLIC_GOOGLE_CLIENT_ID` (público), `FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET`, `NEXT_PUBLIC_FACEBOOK_APP_ID`, URL de callback exata, URLs autorizadas.

**Não inserir valores falsos** ou habilitar login social sem credenciais reais e homologação completa.
