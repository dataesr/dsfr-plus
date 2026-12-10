import { Navigate, Route, Routes } from 'react-router-dom';

import { Accordions } from './pages/components/Accordions';
import { Alerts } from './pages/components/Alerts';
import { Autocompletes } from './pages/components/Autocomplete';
import { Badges } from './pages/components/Badges';
import { Breadcrumbs } from './pages/components/Breadcrumb';
import { Buttons } from './pages/components/Buttons';
import { Callouts } from './pages/components/Callouts';
import { Cards } from './pages/components/Cards';
import { Checkboxes } from './pages/components/Checkboxes';
import { FileUploads } from './pages/components/FileUploads';
import { Footers } from './pages/components/Footers';
import { Headers } from './pages/components/Headers';
import { Icons } from './pages/components/Icons';
import { Inputs } from './pages/components/Inputs';
import { Layout } from './layout/Layout';
import { Listboxes } from './pages/components/Listboxes';
import { Loaders } from './pages/components/Loaders';
import { Menus } from './pages/components/Menu';
import { Modals } from './pages/components/Modal';
import { Navigations } from './pages/components/Navigations';
import { Notices } from './pages/components/Notices';
import { QuickStart } from './pages/guides/QuickStart';
import { Radios } from './pages/components/Radios';
import { SegmentedControls } from './pages/components/SegmentedControls';
import { Selects } from './pages/components/Select';
import { Side } from './layout/SideMenu';
import { SideMenus } from './pages/components/SideMenus';
import { SkiplinksPage } from './pages/components/Skiplinks';
import { Summaries } from './pages/components/Summaries';
import { Tiles } from './pages/components/Tiles';
import { Steppers } from './pages/components/Stepper';
import { Tables } from './pages/components/Tables';
import { TabsAndTab } from './pages/components/TabsAndTab';
import { TagInputs } from './pages/components/TagInputs';
import { Tags } from './pages/components/Tags';
import { Toasts } from './pages/components/Toasts';
import { Toggles } from './pages/components/Toggles';
import { Translates } from './pages/components/Translates';
import { Typography } from './pages/components/Typography';

export default function Router() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/utilisation/demarrage-rapide" replace />} />
        <Route path="/utilisation" element={<Side />}>
          <Route path="demarrage-rapide" element={<QuickStart />} />
        </Route>
        <Route path="/composants" element={<Side />}>
          <Route path="accordion" element={<Accordions />} />
          <Route path="ajout-de-fichier" element={<FileUploads />} />
          <Route path="alert" element={<Alerts />} />
          <Route path="autocomplete" element={<Autocompletes />} />
          <Route path="badge" element={<Badges />} />
          <Route path="button" element={<Buttons />} />
          <Route path="mise-en-avant" element={<Callouts />} />
          <Route path="carte" element={<Cards />} />
          <Route path="checkbox" element={<Checkboxes />} />
          <Route path="en-tete" element={<Headers />} />
          <Route path="fil-d-ariane" element={<Breadcrumbs />} />
          <Route path="indicateur-d-etape" element={<Steppers />} />
          <Route path="input" element={<Inputs />} />
          <Route path="pied-de-page" element={<Footers />} />
          <Route path="interrupteur" element={<Toggles />} />
          <Route path="listbox" element={<Listboxes />} />
          <Route path="loader" element={<Loaders />} />
          <Route path="menu-button" element={<Menus />} />
          <Route path="liens-d-evitement" element={<SkiplinksPage />} />
          <Route path="menu-lateral" element={<SideMenus />} />
          <Route path="modal" element={<Modals />} />
          <Route path="navigation-principale" element={<Navigations />} />
          <Route path="notice" element={<Notices />} />
          <Route path="radio" element={<Radios />} />
          <Route path="select" element={<Selects />} />
          <Route path="tab" element={<TabsAndTab />} />
          <Route path="tableau" element={<Tables />} />
          <Route path="tag-input" element={<TagInputs />} />
          <Route path="tag" element={<Tags />} />
          <Route path="tuile" element={<Tiles />} />
          <Route path="selecteur-de-langues" element={<Translates />} />
          <Route path="sommaire" element={<Summaries />} />
          <Route path="toast" element={<Toasts />} />
          <Route path="segmentedControl" element={<SegmentedControls />} />
          <Route path="typography" element={<Typography />} />
          <Route path="icons" element={<Icons />} />
        </Route>
      </Route>
    </Routes>
  );
}