export const tagColors = [
  { bg: 'bg-primary-blue/10', text: 'text-primary-blue' },
  { bg: 'bg-green-100', text: 'text-green-600' },
  { bg: 'bg-yellow-100', text: 'text-yellow-700' },
  { bg: 'bg-red-100', text: 'text-red-600' },
  { bg: 'bg-purple-100', text: 'text-purple-600' },
];

export const getTagColor = (index: number) => tagColors[index % tagColors.length];
