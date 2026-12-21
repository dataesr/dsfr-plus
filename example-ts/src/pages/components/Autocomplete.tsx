import { Autocomplete, Breadcrumb, Col, Container, Link, Row, Text, Title } from '@dataesr/dsfr-plus';
import { useRef, useState } from 'react';

import { Code } from '../../components/Code';
import Playground from '../../components/Playground';

const scope = { Autocomplete, useRef, useState };

const usage = `import { Autocomplete } from '@dataesr/dsfr-plus';

<Autocomplete
  label="Établissement"
  items={[
    { label: 'Université de Lille', value: '0593559Y' },
    { label: 'Université Lyon 1', value: '0691774D' },
  ]}
  onSelect={(item) => setEtablissement(item)}
/>`;

const basic = `
<Autocomplete
  label="Région"
  items={[
    { label: 'Auvergne-Rhône-Alpes', value: '84' },
    { label: 'Bourgogne-Franche-Comté', value: '27' },
    { label: 'Bretagne', value: '53' },
    { label: 'Centre-Val de Loire', value: '24' },
    { label: 'Corse', value: '94' },
    { label: 'Grand Est', value: '44' },
    { label: 'Hauts-de-France', value: '32' },
    { label: 'Île-de-France', value: '11' },
    { label: 'Normandie', value: '28' },
    { label: 'Nouvelle-Aquitaine', value: '75' },
    { label: 'Occitanie', value: '76' },
    { label: 'Pays de la Loire', value: '52' },
    { label: "Provence-Alpes-Côte d'Azur", value: '93' },
  ]}
  onSelect={(item) => item && alert(item.label + ' (' + item.value + ')')}
/>
`;

const server = `
() => {
  const [items, setItems] = useState([]);
  const lastSearch = useRef('');

  const search = async (text) => {
    lastSearch.current = text;
    if (text.length < 2) return setItems([]);
    const response = await fetch('https://geo.api.gouv.fr/communes?limit=10&nom=' + encodeURIComponent(text));
    const communes = await response.json();
    if (text !== lastSearch.current) return;
    setItems(communes.map((commune) => ({ label: commune.nom + ' (' + commune.codeDepartement + ')', value: commune.code })));
  };

  return (
    <Autocomplete
      label="Commune"
      items={items}
      onSearch={search}
      onSelect={(item) => item && alert(item.label)}
    />
  );
}
`;

export function Autocompletes() {
  return (
    <Container fluid className="fr-mb-5w">
      <Row>
        <Breadcrumb>
          <Link href="/">Accueil</Link>
          <Link href="/composants">Composants</Link>
          <Link>Autocomplete - Liste déroulante riche</Link>
        </Breadcrumb>
      </Row>
      <Row gutters>
        <Col xs={12}>
          <Title as="h1">Autocomplete - Liste déroulante riche</Title>
          <Text>
            Un champ de recherche avec une liste de résultats qui se met à jour pendant la frappe.
            L'usager choisit un résultat dans la liste. Le composant reprend la liste déroulante riche du DSFR,
            encore en bêta, réduite à un libellé, un champ de recherche et la liste des résultats.
          </Text>
          <Code code={usage} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Deux façons de l'utiliser</Title>
          <ul>
            <li>
              <strong>Petite liste</strong> (régions, académies…) : donnez tous les choix dans <code>items</code>.
              Le composant les filtre tout seul pendant la frappe.
            </li>
            <li>
              <strong>Grosse liste ou liste sur un serveur</strong> (communes, établissements…) : ajoutez{' '}
              <code>onSearch</code>. Le composant vous donne le texte tapé, vous cherchez les résultats et vous les
              mettez dans <code>items</code>. Le composant les affiche tels quels.
            </li>
          </ul>
          <Text>
            Dans les deux cas, <code>onSelect</code> vous dit ce que l'usager a choisi.
          </Text>
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Par défaut</Title>
          <Text>
            <code>label</code> est obligatoire. <code>items</code> contient les choix possibles, chacun avec un{' '}
            <code>label</code> affiché et une <code>value</code>. Le composant les filtre pendant la frappe, sans tenir
            compte des accents ni des majuscules : « ile » trouve « Île-de-France ». <code>onSelect</code> reçoit le
            choix de l'usager, ou <code>null</code> s'il efface le champ.
          </Text>
          <Playground code={basic} scope={scope} defaultShowCode />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Recherche sur un serveur</Title>
          <Text>
            Avec <code>onSearch</code>, le composant n'applique plus son propre filtre. Ici, les communes de l'API Géo :
          </Text>
          <ol>
            <li>l'usager tape « mont » : le composant appelle <code>onSearch('mont')</code> ;</li>
            <li>vous interrogez le serveur et vous mettez les résultats dans <code>items</code> ;</li>
            <li>le composant affiche <code>items</code>.</li>
          </ol>
          <Text>
            Cherchez à partir de 2 lettres et limitez le nombre de résultats. Ignorez aussi les réponses arrivées trop
            tard : la réponse à « mon » peut arriver après celle à « mont ».
          </Text>
          <Playground code={server} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Aucun résultat</Title>
          <Text>
            Quand rien ne correspond, la liste affiche « Aucun résultat ». Changez ce texte avec{' '}
            <code>noResultsLabel</code>, par exemple sur une page dans une autre langue.
          </Text>
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Bonnes pratiques</Title>
          <ul>
            <li>Donnez un libellé qui dit quoi chercher : « Commune », pas « Rechercher ».</li>
            <li>
              Chaque <code>value</code> doit être unique : utilisez un identifiant, comme le code INSEE ou le numéro UAI.
            </li>
            <li>
              Rendez chaque <code>label</code> reconnaissable : « Saint-Denis (93) » et « Saint-Denis (974) » plutôt que
              deux fois « Saint-Denis ».
            </li>
            <li>
              <code>onSelect</code> reçoit <code>null</code> quand l'usager efface le champ : oubliez alors son ancien
              choix.
            </li>
            <li>Pour quelques choix seulement, préférez des boutons radio ou une liste déroulante simple.</li>
          </ul>
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Accessibilité</Title>
          <ul>
            <li>Le champ suit le modèle « combobox » du W3C : il est relié à son libellé et à la liste des résultats.</li>
            <li>Flèches haut et bas pour parcourir les résultats, Entrée pour choisir, Échap pour fermer la liste.</li>
            <li>Les lecteurs d'écran annoncent le résultat en cours, et « Aucun résultat » quand rien ne correspond.</li>
          </ul>
          <Text>
            <Link
              href="https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/liste-deroulante-riche"
              isSimple
              rel="noreferrer noopener"
              target="_blank"
            >
              Voir la documentation officielle du DSFR
            </Link>
          </Text>
        </Col>
      </Row>
    </Container>
  );
}
