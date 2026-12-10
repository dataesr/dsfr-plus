import { Breadcrumb, Col, Container, Link, Loader, Row, Text, Title } from '@dataesr/dsfr-plus';

import { Code } from '../../components/Code';
import Playground from '../../components/Playground';

const scope = { Loader };

const usage = `import { Loader } from '@dataesr/dsfr-plus';

{isLoading ? <Loader /> : <MesDonnees />}`;

const basic = `
<Loader />
`;

const color = `
<div style={{ color: 'var(--text-action-high-blue-france)' }}>
  <Loader />
</div>
`;

const centered = `
<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '10rem' }}>
  <Loader />
</div>
`;

const label = `
<Loader label="Chargement des effectifs" />
`;

export function Loaders() {
  return (
    <Container fluid className="fr-mb-5w">
      <Row>
        <Breadcrumb>
          <Link href="/">Accueil</Link>
          <Link href="/composants">Composants</Link>
          <Link>Loader - Chargement</Link>
        </Breadcrumb>
      </Row>
      <Row gutters>
        <Col xs={12}>
          <Title as="h1">Loader - Chargement</Title>
          <Text>
            Le loader indique qu'un contenu est en train de se charger. Affichez-le à la place du contenu,
            le temps du chargement.
          </Text>
          <Code code={usage} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Par défaut</Title>
          <Playground code={basic} scope={scope} defaultShowCode />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Couleur</Title>
          <Text>Les points prennent la couleur du texte autour d'eux : il suit le thème clair et le thème sombre.</Text>
          <Playground code={color} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Centré dans une zone</Title>
          <Text>Le loader ne se place pas tout seul : centrez-le dans la zone qui va recevoir le contenu.</Text>
          <Playground code={centered} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Libellé</Title>
          <Text>
            Le libellé, « Chargement en cours » par défaut, n'est pas visible : il est lu par les lecteurs d'écran.
            Changez-le avec <code>label</code> pour préciser ce qui charge, ou sur une page dans une autre langue.
          </Text>
          <Playground code={label} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Accessibilité</Title>
          <ul>
            <li>Le loader a le rôle <code>status</code> : les lecteurs d'écran annoncent son libellé sans déplacer le focus.</li>
            <li>Les points animés sont masqués aux lecteurs d'écran.</li>
            <li>Si l'utilisateur a demandé moins d'animations dans son système, les points bougent plus lentement.</li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}
