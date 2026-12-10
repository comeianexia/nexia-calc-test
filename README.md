# nexia-calc-test

Calculadora de teste para validar o review obrigatório do Nexia nos PRs. Sem o Core, o review roda pelo GitHub Actions, num runner self-hosted.

```bash
npm test
```

Todo PR para `develop` ou `main` passa pelo check **nexia-review**, que só fica verde com nota ≥ 8 e nenhum item crítico.
