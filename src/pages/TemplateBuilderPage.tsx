import { useState } from 'react';
import {
  GripVertical,
  Star,
  ToggleLeft,
  CheckSquare,
  Type,
  PencilLine,
  Trash2,
  ChevronUp,
  ChevronDown,
  Plus,
  CheckCircle,
} from 'lucide-react';

import TemplateSidebar from '../components/layout/TemplateSidebar';
import { useDispatch, useSelector } from 'react-redux';
import { publishTemplate } from '../features/templateSlice';
import type { RootState } from '../app/store';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/buttons/Button';
import { useTranslation } from 'react-i18next';

interface Question {
  id: number;
  text: string;
  type: 'yesno' | 'rating' | 'checkbox' | 'text';
  required: boolean;
}

interface Theme {
  id: number;
  title: string;
  expanded: boolean;
  questions: Question[];
}

const TemplateBuilderPage: React.FC = () => {
  const [themes, setThemes] = useState<Theme[]>([
    {
      id: 1,
      title: 'Structural Preparations',
      expanded: true,
      questions: [
        {
          id: 1,
          text: 'Has a geotechnical (soil) survey been conducted for the area where the business is located, and are the results available?',
          type: 'yesno',
          required: true,
        },
        {
          id: 2,
          text: 'What is the soil type? (Check if a report is available)',
          type: 'text',
          required: true,
        },
        {
          id: 3,
          text: 'Has a liquefaction analysis been performed as part of the geotechnical survey?',
          type: 'yesno',
          required: true,
        },
        {
          id: 4,
          text: 'Have any local geological risks been identified?',
          type: 'checkbox',
          required: true,
        },
        {
          id: 5,
          text: 'Has a seismic risk analysis been conducted in the past?',
          type: 'yesno',
          required: true,
        },
        {
          id: 6,
          text: 'Are there any seismic performance test reports (earthquake resistance reports) for the buildings?',
          type: 'yesno',
          required: true,
        },
        {
          id: 7,
          text: 'Are there any visible cracks, crushing, concrete spalling, or deformation in the columns or beams of the buildings?',
          type: 'checkbox',
          required: true,
        },
        {
          id: 8,
          text: 'Are there any issues such as moisture, dampness, or water leakage observed in the basement floors of the building?',
          type: 'yesno',
          required: true,
        },
        {
          id: 9,
          text: 'Are there seismic isolators in the buildings?',
          type: 'yesno',
          required: true,
        },
        {
          id: 10,
          text: 'Is there a seismic sensor system in the buildings that can detect and record earthquake movements?',
          type: 'yesno',
          required: true,
        },
      ],
    },
    {
      id: 2,
      title: 'Non-Structural Preparations',
      expanded: true,
      questions: [
        {
          id: 11,
          text: 'Is there a locking or barrier system to secure wheeled or tracked movable equipment that poses a risk of toppling or colliding during an earthquake?',
          type: 'yesno',
          required: true,
        },
        {
          id: 12,
          text: 'Have large and heavy materials been placed on the lower levels of shelving systems to reduce the risk of toppling and falling during an earthquake?',
          type: 'yesno',
          required: true,
        },
        {
          id: 13,
          text: 'Has an inventory been created and assessed for critical business processes, production lines, or machines that are at high risk of being directly affected by earthquake shaking?',
          type: 'checkbox',
          required: true,
        },
        {
          id: 14,
          text: 'Are there predefined procedures for stopping or slowing down critical machines and business processes that are at risk of damage during an earthquake?',
          type: 'yesno',
          required: true,
        },
      ],
    },
    {
      id: 3,
      title: 'Early Warning System and Plans',
      expanded: true,
      questions: [
        {
          id: 15,
          text: 'Has an early warning system (EWS) been installed and is it actively operating to detect a potential earthquake before the main tremor and alert systems?',
          type: 'yesno',
          required: true,
        },
        {
          id: 16,
          text: 'Does the business have a written and approved Earthquake Response Plan that outlines intervention steps to be taken during and after an earthquake?',
          type: 'yesno',
          required: true,
        },
        {
          id: 17,
          text: 'Have scenario-based action plans been prepared for earthquakes occurring at different times (e.g., working hours, night, travel, public holidays, etc.)?',
          type: 'yesno',
          required: true,
        },
      ],
    },
    {
      id: 4,
      title: 'Drills and Training',
      expanded: true,
      questions: [
        {
          id: 18,
          text: 'When was the last earthquake drill conducted at the business?',
          type: 'text',
          required: true,
        },
        {
          id: 19,
          text: 'During the most recent earthquake drill or emergency evacuation, were there any delays, malfunctions, or safety issues, and were these recorded?',
          type: 'yesno',
          required: false,
        },
        {
          id: 20,
          text: 'For employees requiring special policies during disasters and emergencies (e.g., pregnant, disabled, elderly, or with chronic illnesses), have accompanying persons been preassigned, designated, and informed?',
          type: 'checkbox',
          required: true,
        },
        {
          id: 21,
          text: 'Have all employees received training to develop individual awareness and safe behavior skills related to earthquakes and other disaster types?',
          type: 'rating',
          required: true,
        },
        {
          id: 22,
          text: 'In accordance with Occupational Health and Safety Law No. 6331, is there a sufficient number of certified first aiders according to the number of employees?',
          type: 'yesno',
          required: true,
        },
      ],
    },
  ]);

  const [editing, setEditing] = useState<{ themeId: number; question?: Question } | null>(null);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [newCategoryTitle, setNewCategoryTitle] = useState('');
  const [formState, setFormState] = useState<Omit<Question, 'id'> & { id?: number }>({
    text: '',
    type: 'text',
    required: false,
  });

  const dispatch = useDispatch();
  const templates = useSelector((state: RootState) => state.template.templates);
  const navigate = useNavigate();

  const [draggingId, setDraggingId] = useState<number | null>(null);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [publishedId, setPublishedId] = useState<number | null>(null);

  const { t } = useTranslation();

  const getTypeIcon = (type: Question['type']) => {
    const common = 'w-4 h-4';
    switch (type) {
      case 'yesno':
        return <ToggleLeft className={common} />;
      case 'rating':
        return <Star className={common} />;
      case 'checkbox':
        return <CheckSquare className={common} />;
      default:
        return <Type className={common} />;
    }
  };

  const openAdd = (themeId: number) => {
    setEditing({ themeId });
    setFormState({ text: '', type: 'text', required: false });
  };

  const openEdit = (themeId: number, question: Question) => {
    setEditing({ themeId, question });
    setFormState(question);
  };

  const deleteTheme = (themeId: number) => {
    setThemes((prev) => prev.filter((t) => t.id !== themeId));
  };

  const closeModal = () => setEditing(null);

  const handleSaveQuestion = () => {
    if (!editing) return;
    setThemes((prev) =>
      prev.map((t) => {
        if (t.id !== editing.themeId) return t;
        if (editing.question) {
          // edit existing
          return {
            ...t,
            questions: t.questions.map((q) =>
              q.id === editing.question!.id
                ? { ...(editing.question as Question), ...formState }
                : q,
            ),
          };
        }
        // add new
        const newId = Math.max(0, ...prev.flatMap((th) => th.questions.map((q) => q.id))) + 1;
        return {
          ...t,
          questions: [
            ...t.questions,
            {
              id: newId,
              text: formState.text,
              type: formState.type,
              required: formState.required,
            },
          ],
        };
      }),
    );
    closeModal();
  };

  const deleteQuestion = (themeId: number, qid: number) => {
    setThemes((prev) =>
      prev.map((t) =>
        t.id === themeId ? { ...t, questions: t.questions.filter((q) => q.id !== qid) } : t,
      ),
    );
  };

  const toggleTheme = (id: number) => {
    setThemes((prev) => prev.map((t) => (t.id === id ? { ...t, expanded: !t.expanded } : t)));
  };

  const openCategoryModal = () => {
    setCategoryModalOpen(true);
    setNewCategoryTitle('');
  };

  const saveCategory = () => {
    const title = newCategoryTitle.trim();
    if (!title) return;
    const newId = Math.max(0, ...themes.map((t) => t.id)) + 1;
    setThemes([...themes, { id: newId, title, expanded: false, questions: [] }]);
    setCategoryModalOpen(false);
  };

  /** Renders preview UI based on current formState.type */
  const renderPreview = () => {
    const previewText = formState.text || 'Question text...';

    switch (formState.type) {
      case 'text':
        return (
          <div className='space-y-2'>
            <p>{previewText}</p>
            <input
              type='text'
              disabled
              placeholder='Short text answer'
              className='w-full border rounded-md px-3 py-2 text-sm bg-gray-100 text-gray-500'
            />
          </div>
        );
      case 'rating':
        return (
          <div className='space-y-2'>
            <p>{previewText}</p>
            <div className='flex space-x-1'>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type='button'
                  disabled
                  className='w-8 h-8 text-xs border rounded bg-gray-100 text-gray-600'
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        );
      case 'yesno':
        return (
          <div className='space-y-2'>
            <p>{previewText}</p>
            <div className='flex items-center space-x-4 text-sm'>
              <label className='inline-flex items-center space-x-1'>
                <input type='radio' disabled className='form-radio' />
                <span>Yes</span>
              </label>
              <label className='inline-flex items-center space-x-1'>
                <input type='radio' disabled className='form-radio' />
                <span>No</span>
              </label>
            </div>
          </div>
        );
      case 'checkbox':
        return (
          <div className='space-y-2'>
            <p>{previewText}</p>
            <div className='flex items-center space-x-4 text-sm flex-wrap'>
              {[1, 2, 3].map((idx) => (
                <label key={idx} className='inline-flex items-center space-x-1'>
                  <input type='checkbox' disabled className='form-checkbox' />
                  <span>{`Option ${idx}`}</span>
                </label>
              ))}
            </div>
          </div>
        );
      default:
        return previewText;
    }
  };

  const moveTheme = (sourceId: number, targetId: number) => {
    setThemes((prev) => {
      const srcIdx = prev.findIndex((t) => t.id === sourceId);
      const tgtIdx = prev.findIndex((t) => t.id === targetId);
      if (srcIdx === -1 || tgtIdx === -1) return prev;
      const copy = [...prev];
      const [removed] = copy.splice(srcIdx, 1);
      copy.splice(tgtIdx, 0, removed);
      return copy;
    });
  };

  if (publishSuccess) {
    // Redirect after 3 seconds to chatbot using new template
    if (publishedId !== null) {
      setTimeout(() => navigate('/chatbot', { state: { templateId: publishedId } }), 3000);
    }

    return (
      <div className='w-full max-w-screen-lg mx-auto px-4 py-6'>
        <div className='flex flex-col items-center justify-center min-h-[60vh] px-4 text-center space-y-4'>
          <CheckCircle className='w-14 h-14 text-primary-blue' />
          <h2 className='text-2xl font-bold text-gray-900'>
            {t('templateBuilder.publishSuccessTitle')}
          </h2>
          <p className='text-gray-600 max-w-md'>{t('templateBuilder.publishSuccessDesc')}</p>
          <Button
            variant='primary'
            onClick={() => navigate('/chatbot', { state: { templateId: publishedId } })}
          >
            {t('templateBuilder.goToChatbot')}
          </Button>
          <p className='text-xs text-gray-400'>{t('templateBuilder.redirectNote')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className='w-full  flex h-full'>
      {/* Sidebar */}
      <TemplateSidebar />

      {/* Builder Content */}
      <section className='flex-1 ml-64 self-start overflow-auto p-6'>
        <div className='max-w-4xl mx-auto'>
          {/* Header buttons */}
          <div className='flex items-center justify-between mb-4 flex-wrap gap-3'>
            <h2 className='text-xl font-semibold'>{t('templateBuilder.header')}</h2>
            <div className='flex space-x-2'>
              <Button variant='outline' size='sm'>
                {t('templateBuilder.saveDraft')}
              </Button>
              <Button variant='secondary' size='sm'>
                {t('templateBuilder.preview')}
              </Button>
              <Button
                variant='primary'
                size='sm'
                onClick={() => {
                  dispatch(
                    publishTemplate({
                      title: t('templateBuilder.header'),
                      themes: themes.map(({ id, title, questions }) => ({ id, title, questions })),
                    }),
                  );
                  const newId = templates.length ? Math.max(...templates.map((t) => t.id)) + 1 : 1;
                  setPublishedId(newId);
                  setPublishSuccess(true);
                }}
              >
                {t('templateBuilder.publishTemplate')}
              </Button>
            </div>
          </div>

          {/* Themes */}
          <div className='space-y-4'>
            {themes.map((theme) => (
              <div
                key={theme.id}
                className='bg-white border rounded-md'
                draggable
                onDragStart={() => setDraggingId(theme.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggingId !== null && draggingId !== theme.id) {
                    moveTheme(draggingId, theme.id);
                  }
                }}
              >
                {/* Theme header */}
                <div
                  className='flex items-center justify-between px-4 py-3 border-b cursor-pointer'
                  onClick={() => toggleTheme(theme.id)}
                >
                  <div className='flex items-center space-x-2'>
                    <span className='font-medium text-gray-800'>{theme.title}</span>
                    <span className='text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md'>
                      {theme.questions.length} questions
                    </span>
                  </div>
                  <div className='flex items-center space-x-1'>
                    <button
                      className='p-1 text-gray-500 hover:text-status-error'
                      onClick={() => deleteTheme(theme.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                    {theme.expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </div>

                {/* Questions list */}
                {theme.expanded && (
                  <div className=' w-[95%] m-4 rounded-md mx-auto'>
                    {theme.questions.map((q) => (
                      <div
                        key={q.id}
                        className='flex items-center mb-2 px-4 py-3 border-[1px] rounded-md border-gray-200 bg-gray-100 hover:bg-gray-200'
                      >
                        <GripVertical className='mr-3 text-gray-400 flex-shrink-0' size={16} />
                        <div className='flex flex-col flex-1'>
                          <div className='flex items-center space-x-2 text-xs uppercase mb-1 text-gray-500'>
                            {getTypeIcon(q.type)}
                            <span>{q.type}</span>
                            {q.required && <span className='text-status-error'>*Required</span>}
                          </div>
                          <p className='text-sm text-gray-800'>{q.text}</p>
                        </div>
                        <button
                          className='p-1 text-gray-500 hover:text-primary-blue'
                          onClick={() => openEdit(theme.id, q)}
                        >
                          <PencilLine size={16} />
                        </button>
                        <button
                          className='p-1 text-gray-500 hover:text-status-error'
                          onClick={() => deleteQuestion(theme.id, q.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                    {/* Add question */}
                    <button
                      className='w-full flex items-center px-4 py-3 text-sm text-primary-blue hover:bg-gray-50'
                      onClick={() => openAdd(theme.id)}
                    >
                      <Plus size={16} className='mr-2' /> Add Question
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Add Category button */}
          <div className='flex justify-center mt-6'>
            <Button variant='primary' size='sm' onClick={openCategoryModal}>
              <Plus size={16} className='mr-1' /> {t('templateBuilder.addCategory')}
            </Button>
          </div>
        </div>
      </section>

      {/* Modal */}
      {editing && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='bg-white w-full max-w-lg rounded-md shadow-lg animate-slide-up'>
            <div className='flex items-center justify-between px-6 py-4 border-b'>
              <h3 className='font-medium text-gray-800'>
                {editing.question
                  ? t('templateBuilder.editQuestion')
                  : t('templateBuilder.addQuestion')}
              </h3>
              <button className='text-gray-500 hover:text-gray-700' onClick={closeModal}>
                ✕
              </button>
            </div>
            <div className='p-6 space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  {t('templateBuilder.questionTextLabel')}
                </label>
                <input
                  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm'
                  value={formState.text}
                  onChange={(e) => setFormState({ ...formState, text: e.target.value })}
                />
              </div>

              {/* Question Type */}
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  {t('templateBuilder.questionTypeLabel')}
                </label>
                <div className='grid grid-cols-2 gap-2'>
                  {(
                    [
                      {
                        label: t('templateBuilder.shortText'),
                        value: 'text',
                        icon: <Type size={16} />,
                      },
                      {
                        label: t('templateBuilder.ratingScale'),
                        value: 'rating',
                        icon: <Star size={16} />,
                      },
                      {
                        label: t('templateBuilder.yesNo'),
                        value: 'yesno',
                        icon: <ToggleLeft size={16} />,
                      },
                      {
                        label: t('templateBuilder.checkboxList'),
                        value: 'checkbox',
                        icon: <CheckSquare size={16} />,
                      },
                    ] as { label: string; value: Question['type']; icon: JSX.Element }[]
                  ).map((opt) => (
                    <button
                      key={opt.value}
                      type='button'
                      className={`border rounded-md px-3 py-2 flex items-center space-x-2 text-sm justify-center ${
                        formState.type === opt.value
                          ? 'border-primary-blue bg-primary-blue/10'
                          : 'border-gray-200'
                      }`}
                      onClick={() => setFormState({ ...formState, type: opt.value })}
                    >
                      {opt.icon}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Required */}
              <label className='inline-flex items-center text-sm space-x-2 cursor-pointer'>
                <input
                  type='checkbox'
                  className='form-checkbox rounded text-primary-blue'
                  checked={formState.required}
                  onChange={(e) => setFormState({ ...formState, required: e.target.checked })}
                />
                <span>{t('templateBuilder.requiredQuestion')}</span>
              </label>

              {/* Preview */}
              <div>
                <h4 className='text-xs font-semibold uppercase text-gray-600 mb-2'>
                  {t('templateBuilder.questionPreview')}
                </h4>
                <div className='border rounded-md p-4 text-sm text-gray-700 bg-gray-50'>
                  {renderPreview()}
                </div>
              </div>
            </div>
            {/* Actions */}
            <div className='flex justify-end gap-2 px-6 py-4 border-t bg-gray-50'>
              <Button variant='outline' size='sm' onClick={closeModal}>
                {t('templateBuilder.cancel')}
              </Button>
              <Button variant='primary' size='sm' onClick={handleSaveQuestion}>
                {t('templateBuilder.saveQuestion')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Add Category Modal */}
      {categoryModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='bg-white w-full max-w-sm rounded-lg shadow-lg animate-slide-up'>
            {/* Header */}
            <div className='flex items-center justify-between px-6 py-4 border-b'>
              <h3 className='text-base font-semibold text-gray-900'>
                {t('templateBuilder.addCategoryTitle')}
              </h3>
              <button
                className='text-gray-500 hover:text-gray-700'
                onClick={() => setCategoryModalOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className='p-6 space-y-3'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  {t('templateBuilder.themeTitleLabel')}{' '}
                  <span className='text-status-error'>*</span>
                </label>
                <input
                  className='w-full rounded-md border-[1px] border-gray-300 px-3 py-2 text-sm focus:border-primary-blue focus:ring-primary-blue'
                  placeholder='e.g., Emergency Response, Financial Impact'
                  value={newCategoryTitle}
                  onChange={(e) => setNewCategoryTitle(e.target.value)}
                />
                <p className='text-xs text-gray-500 mt-2'>{t('templateBuilder.categoryHelp')}</p>
              </div>
            </div>

            {/* Footer */}
            <div className='flex justify-end gap-2 px-6 py-4 border-t bg-gray-50'>
              <Button variant='outline' size='sm' onClick={() => setCategoryModalOpen(false)}>
                {t('templateBuilder.cancel')}
              </Button>
              <Button variant='primary' size='sm' onClick={saveCategory}>
                {t('templateBuilder.addCategory')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateBuilderPage;
