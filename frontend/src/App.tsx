import React, { useEffect, useState, useCallback } from 'react';
import { useDnaStore } from './store/dnaStore';
import { AppHeader } from './components/layout/AppHeader';
import { TopToolbar } from './components/layout/TopToolbar';
import { LeftSidebar } from './components/layout/LeftSidebar';
import { RightPropertiesPanel } from './components/layout/RightPropertiesPanel';
import { BottomAnalysisPanel, BottomTab } from './components/layout/BottomAnalysisPanel';
import { CircularMap } from './components/map/CircularMap';
import { LinearMap } from './components/map/LinearMap';
import { SequenceEditor } from './components/editor/SequenceEditor';
import { FindReplaceModal } from './components/editor/FindReplaceModal';
import { LandingPage, StudioLaunchTarget } from './components/landing/LandingPage';

export function App() {
  const { init, activeView, setActiveView, totalPlasmidsInDb } = useDnaStore();

  const [showLanding, setShowLanding] = useState(() => {
    if (typeof window === 'undefined') return true;
    const params = new URLSearchParams(window.location.search);
    if (params.get('app') === '1' || window.location.hash === '#studio') return false;
    return true;
  });
  const [requestedTab, setRequestedTab] = useState<{ tab: BottomTab; nonce: number } | null>(null);

  // Preload workspace immediately in background so entering the Studio is instant
  useEffect(() => {
    init();
  }, [init]);

  // Keep browser Back/Forward synced with #studio hash
  useEffect(() => {
    const onHashChange = () => {
      setShowLanding(window.location.hash !== '#studio');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleLaunchStudio = useCallback(
    (target?: StudioLaunchTarget) => {
      if (target?.view) {
        setActiveView(target.view);
      }
      if (target?.tab) {
        setRequestedTab({ tab: target.tab, nonce: Date.now() });
      }
      if (window.location.hash !== '#studio') {
        window.history.pushState(null, '', '#studio');
      }
      setShowLanding(false);
    },
    [setActiveView]
  );

  const handleReturnHome = useCallback(() => {
    if (window.location.hash === '#studio') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setShowLanding(true);
  }, []);

  if (showLanding) {
    return (
      <LandingPage
        onLaunchStudio={handleLaunchStudio}
        plasmidCount={totalPlasmidsInDb}
      />
    );
  }

  return (
    <div className="sd-studio-enter flex h-screen w-screen flex-col overflow-hidden bg-white text-slate-900">
      {/* Top Application Bar */}
      <AppHeader onGoHome={handleReturnHome} />

      {/* Primary Toolbar */}
      <TopToolbar />

      {/* Main Workspace Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Documents & Layers Sidebar */}
        <LeftSidebar />

        {/* Central Visualization & Sequence Editor Workspace */}
        <main className="relative flex flex-1 overflow-hidden bg-white">
          {activeView === 'circular' && <CircularMap className="h-full w-full" />}
          {activeView === 'linear' && <LinearMap className="h-full w-full" />}
          {activeView === 'sequence' && <SequenceEditor className="h-full w-full" />}
          {activeView === 'split' && (
            <div className="grid h-full w-full grid-cols-2 divide-x divide-blue-100">
              <CircularMap className="h-full w-full" />
              <SequenceEditor className="h-full w-full" />
            </div>
          )}

          {/* Floating Find / Replace Modal */}
          <FindReplaceModal />
        </main>

        {/* Right Properties & Annotations Inspector */}
        <RightPropertiesPanel />
      </div>

      {/* Bottom Collapsible Analysis Drawer */}
      <BottomAnalysisPanel requestedTab={requestedTab} />
    </div>
  );
}

export default App;
