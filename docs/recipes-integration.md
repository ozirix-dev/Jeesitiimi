# Reseptisisällön lähde

Reseptien kanoninen sisältö on [ozirix-dev/Reseptit](https://github.com/ozirix-dev/Reseptit). Sivusto lukee vain `status: published` -reseptit lähderepon lukitusta commit-versiosta.

## Lähdeversion päivittäminen

1. Tee ja julkaise sisältömuutokset Reseptit-repossa.
2. Päivitä `content/recipes-source.json`-tiedoston `commit` vastaamaan haluttua lähdecommitia.
3. Aja `npm run content:sync` ja tarkista muodostettu `src/generated/content.generated.ts`.
4. Aja `npm run test:recipes` ja `npm run build`.

Build tallentaa ladatun version sivustorepon ignoroituun `tmp/recipe-source/<commit>/`-hakemistoon. `RECIPE_SOURCE_DIR`-ympäristömuuttujalla voi osoittaa paikalliseen Reseptit-työkopioon. Sisältölähdettä ei kopioida tai siirretä varsinaisista reseptikansioistaan.

## Julkaisu- ja kielisäännöt

- Vain julkaistu, rakenteiset ainesosat ja valmistusohjeet sisältävä tiedosto muodostaa reseptisivun.
- Luonnoksia, arkistoa ja mallipohjia ei julkaista.
- Sivun kielivalinta, canonical- ja hreflang-tiedot sisältävät vain julkaistut saman reseptin kieliversiot. `x-default` osoittaa suomenkieliseen versioon, jos se on julkaistu.
- Tällä snapshotilla julkaistuna on vain suomenkielinen kermainen lohipata. Englannin ja thain luonnokset eivät tuota kielilinkkejä tai sivuja.
- Ravintoarvot tulevat reseptin metatiedoista. Niitä ei kopioida sivun Markdown-runkoon.

## Reitit

| Kieli | Hakemisto | Reseptisivu |
| --- | --- | --- |
| Suomi | `/reseptit/` | `/reseptit/<url_slug>/` |
| English | `/en/recipes/` | `/en/recipes/<url_slug>/` |
| Svenska | `/sv/recept/` | `/sv/recept/<url_slug>/` |
| ไทย | `/th/recipes/` | `/th/recipes/<url_slug>/` |
