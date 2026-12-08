import { Badge, Breadcrumb, Col, Container, Link, Row, Table, Text, Title } from '@dataesr/dsfr-plus';

import { Code } from '../../components/Code';
import Playground from '../../components/Playground';

const scope = { Badge, Link, Table };

const usage = `import { Table } from '@dataesr/dsfr-plus';

<Table
  caption="Titre du tableau"
  headers={['Colonne 1', 'Colonne 2', 'Colonne 3']}
  rows={[
    ['Cellule', 'Cellule', 'Cellule'],
    ['Cellule', 'Cellule', 'Cellule'],
  ]}
/>`;

const basic = `
<Table
  caption="Composants du DSFR"
  headers={['Composant', 'Catégorie', 'Page de la documentation']}
  rows={[
    ['Bouton', 'Action', 'bouton'],
    ['Carte', 'Navigation', 'carte'],
    ['Sommaire', 'Navigation', 'sommaire'],
    ['Tableau', 'Données', 'tableau'],
  ]}
/>
`;

const hasRowHeader = `
<Table
  hasRowHeader
  isBordered
  caption="Effectifs étudiants par académie"
  headers={['Académie', 'Effectif', 'Évolution (%)']}
  rows={[
    ['Lyon', 165200, 2.1],
    ['Aix-Marseille', 112450, 1.2],
    ['Montpellier', 98700, -0.4],
    ['Bordeaux', 108300, 0.8],
  ]}
/>
`;

const sizes = `
<>
  <Table
    size="sm"
    caption="Densité SM"
    headers={['Composant', 'Catégorie', 'Page de la documentation']}
    rows={[
      ['Bouton', 'Action', 'bouton'],
      ['Carte', 'Navigation', 'carte'],
      ['Sommaire', 'Navigation', 'sommaire'],
      ['Tableau', 'Données', 'tableau'],
    ]}
  />
  <Table
    size="lg"
    caption="Densité LG"
    headers={['Composant', 'Catégorie', 'Page de la documentation']}
    rows={[
      ['Bouton', 'Action', 'bouton'],
      ['Carte', 'Navigation', 'carte'],
      ['Sommaire', 'Navigation', 'sommaire'],
      ['Tableau', 'Données', 'tableau'],
    ]}
  />
</>
`;

const isBordered = `
<Table
  isBordered
  caption="Tableau avec bordures verticales"
  headers={['Composant', 'Catégorie', 'Page de la documentation']}
  rows={[
    ['Bouton', 'Action', 'bouton'],
    ['Carte', 'Navigation', 'carte'],
    ['Sommaire', 'Navigation', 'sommaire'],
    ['Tableau', 'Données', 'tableau'],
  ]}
/>
`;

const caption = `
<>
  <Table
    captionPosition="bottom"
    caption="Titre en bas"
    headers={['Composant', 'Catégorie', 'Page de la documentation']}
    rows={[
      ['Bouton', 'Action', 'bouton'],
      ['Carte', 'Navigation', 'carte'],
      ['Sommaire', 'Navigation', 'sommaire'],
      ['Tableau', 'Données', 'tableau'],
    ]}
  />
  <Table
    captionPosition="hidden"
    caption="Titre masqué à l'écran, lu par les lecteurs d'écran"
    headers={['Composant', 'Catégorie', 'Page de la documentation']}
    rows={[
      ['Bouton', 'Action', 'bouton'],
      ['Carte', 'Navigation', 'carte'],
      ['Sommaire', 'Navigation', 'sommaire'],
      ['Tableau', 'Données', 'tableau'],
    ]}
  />
</>
`;

const isMultiline = `
<>
  <Table
    caption="Par défaut : une seule ligne par cellule, le tableau défile"
    headers={['Colonne 1', 'Colonne 2', 'Colonne 3']}
    rows={[
      ['Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne'],
      ['Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne'],
    ]}
  />
  <Table
    isMultiline
    caption="Avec isMultiline : le texte passe à la ligne"
    headers={['Colonne 1', 'Colonne 2', 'Colonne 3']}
    rows={[
      ['Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne'],
      ['Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne', 'Un texte assez long pour dépasser la largeur de la colonne'],
    ]}
  />
  <Table
    hasNoScroll
    caption="Avec hasNoScroll : le tableau ne défile pas"
    headers={['Colonne 1', 'Colonne 2', 'Colonne 3']}
    rows={[
      ['Cellule', 'Cellule', 'Cellule'],
      ['Cellule', 'Cellule', 'Cellule'],
    ]}
  />
</>
`;

const isSortable = `
<Table
  isSortable={[0, 1, 2]}
  caption="Effectifs étudiants par académie"
  headers={['Académie', 'Effectif', 'Évolution (%)', 'Détail']}
  rows={[
    ['Lyon', 165200, 2.1, <Link href="#">Voir l'académie</Link>],
    ['Aix-Marseille', 112450, 1.2, <Link href="#">Voir l'académie</Link>],
    ['Montpellier', 98700, -0.4, <Link href="#">Voir l'académie</Link>],
    ['Bordeaux', 108300, 0.8, <Link href="#">Voir l'académie</Link>],
  ]}
/>
`;

const content = `
<Table
  caption="Avec d'autres composants dans les cellules"
  headers={['Composant', 'Statut', 'Documentation']}
  rows={[
    ['Bouton', <Badge variant="success" size="sm">Disponible</Badge>, <Link href="/composants/button">Voir la page</Link>],
    ['Carte', <Badge variant="success" size="sm">Disponible</Badge>, <Link href="/composants/carte">Voir la page</Link>],
    ['Sommaire', <Badge variant="success" size="sm">Disponible</Badge>, <Link href="/composants/sommaire">Voir la page</Link>],
    ['Tableau', <Badge variant="new" size="sm">Nouveau</Badge>, <Link href="/composants/tableau">Voir la page</Link>],
  ]}
/>
`;

export function Tables() {
  return (
    <Container fluid className="fr-mb-5w">
      <Row>
        <Breadcrumb>
          <Link href="/">Accueil</Link>
          <Link href="/composants">Composants</Link>
          <Link>Table - Tableau</Link>
        </Breadcrumb>
      </Row>
      <Row gutters>
        <Col xs={12}>
          <Title as="h1">Table - Tableau</Title>
          <Text>
            Le tableau présente des données en lignes et en colonnes, pour les lire et les comparer.
            Il sert aussi d'alternative à un graphique, pour lire les valeurs exactes.
          </Text>
          <Code code={usage} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Par défaut</Title>
          <Text>
            <code>caption</code> est le titre du tableau, il est obligatoire. <code>headers</code> contient les titres
            des colonnes, <code>rows</code> les lignes : chaque ligne est une liste de cellules, dans l'ordre des colonnes.
          </Text>
          <Playground code={basic} scope={scope} defaultShowCode />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Titres de lignes</Title>
          <Text>
            Si la première colonne sert de titre à chaque ligne (ici, le nom de l'académie), ajoutez{' '}
            <code>hasRowHeader</code> : ses cellules deviennent des en-têtes de ligne (<code>th scope="row"</code>).
            Les lecteurs d'écran annoncent alors la ligne avec chaque valeur : « Lyon, Effectif, 165 200 ».
            Ne l'ajoutez pas si la première colonne est une donnée comme les autres, une date par exemple.
          </Text>
          <Playground code={hasRowHeader} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Densité</Title>
          <Text><code>size="sm"</code> resserre les cellules, <code>size="lg"</code> les espace. Par défaut, la densité est MD.</Text>
          <Playground code={sizes} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Bordures verticales</Title>
          <Text><code>isBordered</code> ajoute des bordures entre les colonnes. Elles sont obligatoires sur un tableau complexe.</Text>
          <Playground code={isBordered} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Position du titre</Title>
          <Text>
            Le titre est en haut par défaut. <code>captionPosition="bottom"</code> le place en bas,{' '}
            <code>captionPosition="hidden"</code> le masque à l'écran : il reste lu par les lecteurs d'écran.
          </Text>
          <Playground code={caption} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Cellules longues</Title>
          <Text>
            Par défaut, chaque cellule tient sur une ligne et le tableau défile horizontalement s'il est trop large.{' '}
            <code>isMultiline</code> autorise le retour à la ligne dans les cellules. <code>hasNoScroll</code> empêche le défilement.
          </Text>
          <Playground code={isMultiline} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Tri</Title>
          <Text>
            <code>isSortable</code> ajoute un bouton de tri sur toutes les colonnes, <code>isSortable={'{[0, 1]}'}</code>{' '}
            seulement sur les colonnes indiquées, en comptant à partir de 0 : <code>0</code> est la première colonne.
            Ne rendez triables que les colonnes de texte ou de nombres : une colonne de liens ou de boutons ne peut pas
            être triée. Un premier clic trie
            la colonne par ordre croissant, un second par ordre décroissant. Le texte est trié par ordre
            alphabétique, les nombres par valeur : passez-les en <code>number</code>, pas en texte déjà formaté.
            Le libellé du bouton, « Trier » par défaut, se change avec <code>sortLabel</code>, par exemple sur une page dans une autre langue.
            Le tri s'effectue automatiquement dans la langue actuelle de l'application (exemple : en suédois, ä arrive après z...)
          </Text>
          <Playground code={isSortable} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Contenu des cellules</Title>
          <Text>
            Une cellule peut contenir du texte, un nombre ou un composant : badge, tag, lien, bouton…
          </Text>
          <Playground code={content} scope={scope} />
        </Col>
        <Col xs={12}>
          <Title as="h2" look="h4">Accessibilité et bonnes pratiques</Title>
          <ul>
            <li>Le titre (<code>caption</code>) est obligatoire et doit décrire le contenu du tableau.</li>
            <li>Les titres de colonnes sont des <code>th</code> avec <code>scope="col"</code> : le composant s'en charge.</li>
            <li>Si la première colonne sert de titre aux lignes, ajoutez <code>hashasRowHeader</code> pour en faire des <code>th scope="row"</code>.</li>
            <li>Des titres de colonnes courts, avec une majuscule au début et sans ponctuation à la fin.</li>
            <li>Indiquez l'unité dans le titre de la colonne plutôt que dans chaque cellule.</li>
            <li>Écrivez « N/A » dans une cellule vide.</li>
            <li>Avec moins de 4 lignes ou 3 colonnes, envisagez une autre présentation.</li>
            <li>Un tableau sert à présenter des données, jamais à faire de la mise en page.</li>
            <li>La colonne triée porte <code>aria-sort</code> : les lecteurs d'écran annoncent qu'elle est triée, et dans quel ordre.</li>
          </ul>
          <Text>
            <Link
              href="https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tableau"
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
