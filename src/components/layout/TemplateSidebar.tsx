import { useState } from 'react';
import { X } from 'lucide-react';
import Button from '../ui/buttons/Button';
import { getTagColor } from '../../utils/tagColors';
import { useTranslation } from 'react-i18next';

export interface Tag {
  id: number;
  title: string;
}

const TemplateSidebar: React.FC = () => {
  const { t } = useTranslation();
  // Local state for tag management (can be lifted up later if needed)
  const [tags, setTags] = useState<Tag[]>([
    { id: 1, title: t('templateSidebar.defaultTags.0') },
    { id: 2, title: t('templateSidebar.defaultTags.1') },
  ]);
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const [newTagTitle, setNewTagTitle] = useState('');

  const deleteTag = (id: number) => setTags((prev) => prev.filter((t) => t.id !== id));

  const TagBadge: React.FC<{ tag: Tag; index: number }> = ({ tag, index }) => {
    const color = getTagColor(index);
    return (
      <span
        className={`inline-flex shadow-sm hover:shadow-md items-center space-x-1 pl-2 pr-1 py-0.5 rounded-md text-xs ${color.bg} ${color.text} group`}
      >
        <span>{tag.title}</span>
        <button
          aria-label={t('templateSidebar.removeTagAria', { tag: tag.title })}
          onClick={() => deleteTag(tag.id)}
          className='opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity'
        >
          <X size={12} />
        </button>
      </span>
    );
  };

  const saveTag = () => {
    const title = newTagTitle.trim();
    if (!title) return;
    const newId = Math.max(0, ...tags.map((t) => t.id)) + 1;
    setTags([...tags, { id: newId, title }]);
    setTagModalOpen(false);
  };

  return (
    <>
      {/* Sidebar */}
      <aside className='w-64 fixed h-[100vh] bg-white border-r p-4 overflow-auto'>
        {/* Scenario */}
        <div className='mb-6'>
          <h3 className='text-xs font-semibold uppercase text-gray-600 mb-2'>
            {t('templateSidebar.scenario')}
          </h3>
          <select className='w-full rounded-md p-1 border-[1px] border-gray-300 text-sm'>
            <option>{t('templateSidebar.scenarioOptions.earthquake')}</option>
            <option>{t('templateSidebar.scenarioOptions.flood')}</option>
            <option>{t('templateSidebar.scenarioOptions.fire')}</option>
          </select>
        </div>

        {/* Template Details */}
        <div className='mb-4'>
          <h3 className='text-xs font-semibold uppercase text-gray-600 mb-2'>
            {t('templateSidebar.templateDetails')}
          </h3>
          <label className='block text-xs mb-1'>{t('templateSidebar.titleLabel')}</label>
          <input
            className='w-full mb-3 p-1 rounded-md border-[1px] border-gray-300 text-sm'
            defaultValue={t('templateSidebar.defaultTitle')}
          />

          <label className='block text-xs mb-1'>{t('templateSidebar.descriptionLabel')}</label>
          <textarea
            className='w-full h-20 p-1 rounded-md border-[1px] border-gray-300 text-sm'
            placeholder={t('templateSidebar.descriptionPlaceholder')}
          />
        </div>
        {/* Categories */}
        <div className='mb-4'>
          <label className='block text-xs mb-1'>{t('templateSidebar.categoryGroupLabel')}</label>
          <select className='w-full mb-3 rounded-md p-1 border-[1px] border-gray-300 text-sm'>
            <option>{t('templateSidebar.categoryOptions.preEarthquake')}</option>
            <option>{t('templateSidebar.categoryOptions.postEarthquake')}</option>
          </select>
        </div>
        {/* Tags */}
        <div>
          <h3 className='text-xs font-semibold uppercase text-gray-600 mb-2'>
            {t('templateSidebar.tags')}
          </h3>
          <div className='flex flex-wrap gap-1 items-center'>
            {tags.map((tag, idx) => (
              <TagBadge key={tag.id} tag={tag} index={idx} />
            ))}
            <Button
              variant='text'
              size='sm'
              className='text-xs px-1'
              onClick={() => setTagModalOpen(true)}
            >
              {t('templateSidebar.addTagButton')}
            </Button>
          </div>
        </div>
      </aside>

      {/* Add Tag Modal */}
      {tagModalOpen && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40'>
          <div className='bg-white w-full max-w-sm rounded-lg shadow-lg animate-slide-up'>
            <div className='flex items-center justify-between px-6 py-4 border-b'>
              <h3 className='text-base font-semibold text-gray-900'>
                {t('templateSidebar.addTagModalTitle')}
              </h3>
              <button
                className='text-gray-500 hover:text-gray-700'
                onClick={() => setTagModalOpen(false)}
                aria-label={t('templateSidebar.closeModalAria')}
              >
                ✕
              </button>
            </div>
            <div className='p-6 space-y-4'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-1'>
                  {t('templateSidebar.tagTitleLabel')}
                </label>
                <input
                  className='w-full rounded-md border border-gray-300 px-3 py-2 text-sm'
                  value={newTagTitle}
                  onChange={(e) => setNewTagTitle(e.target.value)}
                  placeholder={t('templateSidebar.tagTitlePlaceholder')}
                />
              </div>
            </div>
            <div className='flex justify-end gap-2 px-6 py-4 border-t bg-gray-50'>
              <Button variant='outline' size='sm' onClick={() => setTagModalOpen(false)}>
                {t('templateSidebar.cancelButton')}
              </Button>
              <Button variant='primary' size='sm' onClick={saveTag}>
                {t('templateSidebar.addTagButton')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TemplateSidebar;
