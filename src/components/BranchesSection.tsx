import { KeyboardEvent, useRef, useState } from 'react';
import {
  BranchInfo,
  PUDUCHERRY_BRANCH,
  TAMIL_NADU_BRANCHES,
} from '../data/simplySmartData';

type BranchTabId = 'all' | 'tn' | 'py';

const BRANCH_TABS: { id: BranchTabId; label: string; tabId: string; panelId: string }[] = [
  { id: 'all', label: 'All Locations (10)', tabId: 'tab-all-branches', panelId: 'panel-all-branches' },
  { id: 'tn', label: 'Tamil Nadu (9)', tabId: 'tab-tn-branches', panelId: 'panel-tn-branches' },
  { id: 'py', label: 'Puducherry (1)', tabId: 'tab-py-branches', panelId: 'panel-py-branches' },
];

interface BranchesSectionProps {
  onPartnerWithBranch: (branchName: string) => void;
}

export function BranchesSection({ onPartnerWithBranch }: BranchesSectionProps) {
  const [activeTab, setActiveTab] = useState<BranchTabId>('all');
  const [selectedBranch, setSelectedBranch] = useState<BranchInfo | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % BRANCH_TABS.length;
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + BRANCH_TABS.length) % BRANCH_TABS.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = BRANCH_TABS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTab(BRANCH_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const renderBranchTile = (branch: BranchInfo) => {
    const isSelected = selectedBranch?.id === branch.id;
    return (
      <button
        key={branch.id}
        type="button"
        onClick={() => setSelectedBranch((prev) => (prev?.id === branch.id ? null : branch))}
        aria-pressed={isSelected}
        className={`flex items-center gap-gutter-sm p-3 rounded text-left transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
          isSelected
            ? 'bg-light-surface-container border border-light-primary'
            : 'bg-light-surface-container-low border border-transparent hover:bg-light-surface-container'
        }`}
      >
        <span
          className="inline-block w-2.5 h-2.5 rounded-full bg-light-secondary-container shrink-0"
          aria-hidden="true"
        />
        <span className="font-title text-title-md text-light-on-surface">{branch.name}</span>
      </button>
    );
  };

  return (
    <section
      id="branches"
      className="py-section bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-surface-container text-light-primary font-label text-label-sm self-start"
            >
              <span>Operational Network</span>
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Our Presence Across Tamil Nadu &amp; Puducherry
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Our expanding branch network enables better geographical coverage, faster customer
              support, and efficient field operations—with ongoing expansion into additional
              districts.
            </p>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span
              role="status"
              className="inline-flex items-center justify-center min-w-[24px] h-6 px-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums"
            >
              10
            </span>
            <span className="font-label text-label-lg text-light-on-surface">
              Active Service Locations
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label="Operational regions"
            className="inline-flex flex-wrap gap-gutter-sm p-gutter-xs rounded bg-light-surface-container-lowest border border-light-outline-variant self-start"
          >
            {BRANCH_TABS.map((tab, index) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={tab.tabId}
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={tab.panelId}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`px-gutter-md py-gutter-sm rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Panel: All Locations */}
          <div
            role="tabpanel"
            id="panel-all-branches"
            aria-labelledby="tab-all-branches"
            tabIndex={0}
            hidden={activeTab !== 'all'}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              <div className="lg:col-span-9 p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                  <h3 className="font-title text-title-lg text-light-on-surface">Tamil Nadu</h3>
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    9 Branches
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
                  {TAMIL_NADU_BRANCHES.map(renderBranchTile)}
                </div>
              </div>

              <div className="lg:col-span-3 p-gutter-lg rounded-md bg-light-primary text-light-on-primary flex flex-col justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between border-b border-light-on-primary/20 pb-gutter-sm">
                    <h3 className="font-title text-title-lg text-light-on-primary">Puducherry</h3>
                    <span className="font-label text-label-sm text-light-inverse-primary tabular-nums">
                      1 Branch
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedBranch((prev) =>
                        prev?.id === PUDUCHERRY_BRANCH.id ? null : PUDUCHERRY_BRANCH
                      )
                    }
                    aria-pressed={selectedBranch?.id === PUDUCHERRY_BRANCH.id}
                    className={`flex items-center gap-gutter-sm p-3 rounded text-left transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary ${
                      selectedBranch?.id === PUDUCHERRY_BRANCH.id
                        ? 'bg-light-primary-container ring-1 ring-light-on-primary'
                        : 'bg-light-primary-container hover:bg-light-primary-container/80'
                    }`}
                  >
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full bg-light-secondary-container shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-title text-title-md text-light-on-primary">
                      Puducherry
                    </span>
                  </button>
                </div>
                <p className="font-body text-body-md text-light-on-primary-container text-balance">
                  Continuously expanding into additional districts across South India.
                </p>
              </div>
            </div>
          </div>

          {/* Panel: Tamil Nadu Only */}
          <div
            role="tabpanel"
            id="panel-tn-branches"
            aria-labelledby="tab-tn-branches"
            tabIndex={0}
            hidden={activeTab !== 'tn'}
          >
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              {TAMIL_NADU_BRANCHES.map(renderBranchTile)}
            </div>
          </div>

          {/* Panel: Puducherry Only */}
          <div
            role="tabpanel"
            id="panel-py-branches"
            aria-labelledby="tab-py-branches"
            tabIndex={0}
            hidden={activeTab !== 'py'}
          >
            <div className="p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="inline-block w-2.5 h-2.5 rounded-full bg-light-secondary-container shrink-0"
                  aria-hidden="true"
                />
                <span className="font-title text-title-md text-light-on-surface">
                  Puducherry Regional Branch
                </span>
              </div>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Full LPG safety inspection &amp; agency support coverage
              </span>
            </div>
          </div>

          {/* Interactive Branch Detail Bar when a user selects a district */}
          {selectedBranch && (
            <div className="p-gutter-md sm:p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-xs font-label text-light-primary">
                  <span>{selectedBranch.name}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedBranch.region}</span>
                </div>
                <p className="font-body text-body-md text-light-on-surface">
                  {selectedBranch.coverageFocus}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onPartnerWithBranch(selectedBranch.name)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg whitespace-nowrap shrink-0 hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span>Request {selectedBranch.name} Team</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
