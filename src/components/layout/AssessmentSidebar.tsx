import { Tree } from 'primereact/tree';
import React, { useEffect, useState } from 'react';
import type { Theme } from '../../features/templateSlice';
import type { TreeNode } from 'primereact/treenode';
import { ProgressBar } from 'primereact/progressbar';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
  themes: Theme[];
  answers?: Record<number, boolean | string>;
  visitedQuestions: Set<number>;
  currentThemeIndex: number;
  currentQuestionIndex?: number;
  onNavigate?: (themeIndex: number, questionIndex: number) => void;
}

const AssessmentSidebar: React.FC<SidebarProps> = ({
  themes,
  visitedQuestions,
  currentThemeIndex,
  onNavigate,
}) => {
  const { t } = useTranslation();
  // Maps of group -> categories (theme titles)
  const groups: Record<string, string[]> = {
    [t('assessmentSidebar.preEarthquake')]: [
      t('assessmentSidebar.structuralPreparations'),
      t('assessmentSidebar.nonStructuralPreparations'),
      t('assessmentSidebar.earlyWarningSystem'),
      t('assessmentSidebar.drillsAndTraining'),
    ],
    [t('assessmentSidebar.postEarthquake')]: [
      t('assessmentSidebar.interventionInfrastructure'),
      t('assessmentSidebar.shelterAndAssembly'),
      t('assessmentSidebar.disasterLogistics'),
    ],
  };

  const calcProgress = (themeTitle: string) => {
    const theme = themes.find((t) => t.title === themeTitle);
    if (!theme) return 0;
    const total = theme.questions.length;
    const visited = theme.questions.filter((q) => visitedQuestions.has(q.id)).length;
    return Math.round((visited / total) * 100);
  };

  const calcGroupProgress = (catTitles: string[]) => {
    const percentages = catTitles.map(calcProgress);
    return Math.round(percentages.reduce((a, b) => a + b, 0) / catTitles.length);
  };

  const totalQuestions = themes.reduce((sum, t) => sum + t.questions.length, 0);
  const visitedTotal = themes.reduce(
    (sum, t) => sum + t.questions.filter((q) => visitedQuestions.has(q.id)).length,
    0,
  );
  const overallPct = totalQuestions ? Math.round((visitedTotal / totalQuestions) * 100) : 0;

  const treeNodes = Object.entries(groups).map(([group, cats]) => ({
    key: group,
    label: group,
    selectable: false,
    data: { progress: calcGroupProgress(cats) },
    children: cats.map((c) => ({
      key: c,
      label: c,
      selectable: false,
      data: { progress: calcProgress(c) },
    })),
  }));

  // Determine which groups should be expanded (those with any visited questions OR current category)
  const visitedGroups = Object.entries(groups).reduce<Record<string, boolean>>(
    (acc, [group, cats]) => {
      const anyVisited = cats.some((cat) => calcProgress(cat) > 0);
      // Auto-expand current category
      const isCurrentCategory = cats.some((cat) => {
        const themeIndex = themes.findIndex((theme) => theme.title === cat);
        return themeIndex === currentThemeIndex;
      });
      if (anyVisited || isCurrentCategory) acc[group] = true;
      return acc;
    },
    {},
  );

  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>(visitedGroups);

  // Keep expandedKeys in sync when visited questions change or when moving to new category
  useEffect(() => {
    setExpandedKeys((prev) => ({ ...prev, ...visitedGroups }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visitedQuestions, currentThemeIndex]);

  const circle = (pct: number) => {
    if (pct === 0) return null;
    const radius = 10;
    const stroke = 3;
    const normalizedRadius = radius - stroke;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (pct / 100) * circumference;
    const hue = Math.round((pct / 100) * 120);
    const color = `hsl(${hue} 70% 45%)`;
    return (
      <svg height={radius * 2} width={radius * 2} className='flex-shrink-0'>
        <circle
          stroke='#e5e7eb'
          fill='transparent'
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={color}
          fill='transparent'
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.3s' }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
      </svg>
    );
  };

  const nodeTemplate = (node: TreeNode) => {
    const pct = node.data?.progress ?? 0;

    // If group node (has children), make whole row clickable for expand/collapse
    if (node.children) {
      return (
        <div
          className='flex items-center justify-between w-full pr-2 space-x-2 cursor-pointer hover:bg-gray-50 rounded px-2 py-1'
          onClick={() =>
            setExpandedKeys((prev) => ({
              ...prev,
              [node.key as string]: !prev[node.key as string],
            }))
          }
        >
          <span className='font-medium'>{node.label}</span>
          {circle(pct)}
        </div>
      );
    }

    // Category node (no children) - make clickable for navigation
    const themeIndex = themes.findIndex((theme) => theme.title === node.label);
    const isCurrentTheme = themeIndex === currentThemeIndex;

    return (
      <div
        className={`flex items-center justify-between w-full pr-2 space-x-2 cursor-pointer hover:bg-gray-50 rounded px-2 py-1 transition-colors ${
          isCurrentTheme ? 'bg-blue-50 border-l-2 border-blue-500' : ''
        }`}
        onClick={() => {
          if (onNavigate && themeIndex !== -1) {
            onNavigate(themeIndex, 0); // Navigate to first question of the theme
          }
        }}
      >
        <span className={isCurrentTheme ? 'font-medium text-blue-700' : ''}>{node.label}</span>
        {circle(pct)}
      </div>
    );
  };

  return (
    <aside className='w-64 fixed h-screen bg-white border-r p-1 pt-8 overflow-auto hidden md:block'>
      {/* Overall Progress */}
      <div className='px-2 mb-4'>
        <h4 className='text-xs font-semibold uppercase text-gray-600 mb-1'>
          {t('assessmentSidebar.overallProgress')}
        </h4>
        <ProgressBar value={overallPct} showValue={false} className='h-2' />
        <p className='text-right text-xs text-gray-500 mt-1'>{overallPct}%</p>
      </div>
      <div className='w-[100%]'>
        <Tree
          value={treeNodes}
          expandedKeys={expandedKeys}
          onToggle={(e) => setExpandedKeys(e.value as Record<string, boolean>)}
          className='border-none'
          pt={{ toggler: { className: 'cursor-pointer' } }}
          nodeTemplate={nodeTemplate}
        />
      </div>
    </aside>
  );
};

export default AssessmentSidebar;
